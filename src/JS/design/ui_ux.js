import { state, LANG_ALIASES, fetchDroneModel } from './model.js';
const $ = id => document.getElementById(id);

let modalCloseTimer = null;
let droneMoveInterval = null;
let droneAnimFrame = null;
let renderGeneration = 0;
let loadMoreTimer = null;
let toolsObserver = null;

const escapeHtml = (str) => String(str)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

const waitFrame = () => new Promise(resolve => requestAnimationFrame(resolve));

const resizeTextureSafe = async (img, maxTexSize = 256) => {
  const ratio = Math.min(maxTexSize / img.width, maxTexSize / img.height);
  const targetW = Math.max(1, Math.round(img.width * ratio));
  const targetH = Math.max(1, Math.round(img.height * ratio));

  if (typeof createImageBitmap === 'function') {
    try {
      return await createImageBitmap(img, {
        resizeWidth: targetW,
        resizeHeight: targetH,
        resizeQuality: 'medium'
      });
    } catch (_) {}
  }

  const c = document.createElement('canvas');
  c.width = targetW;
  c.height = targetH;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.drawImage(img, 0, 0, targetW, targetH);
    return c;
  }
  return img;
};

const processMessageText = (text) => {
  const parts = String(text).split(/(```[\s\S]*?```)/g);
  let html = '';
  parts.forEach(part => {
    if (part.startsWith('```') && part.endsWith('```') && part.length >= 6) {
      const inner = part.slice(3, -3);
      const match = inner.match(/^([^\n\r]*)\r?\n([\s\S]*)$/);
      let rawLang = 'plaintext';
      let code = inner;
      if (match) {
        rawLang = (match[1] || '').trim().toLowerCase() || 'plaintext';
        code = match[2];
      }
      const hlLang = LANG_ALIASES[rawLang] || rawLang.replace(/[^a-z0-9_-]/g, '') || 'plaintext';
      const rawCode = code.replace(/^\r?\n|\r?\n$/g, '');
      const escapedCode = escapeHtml(rawCode);
      const escapedLang = escapeHtml(rawLang);
      const dataCode = encodeURIComponent(rawCode);

      html += `
        <div class="code-block-wrapper">
          <div class="code-header">
            <span>${escapedLang}</span>
            <button class="copy-btn" type="button" data-code="${dataCode}">Copy</button>
          </div>
          <pre><code class="language-${hlLang}">${escapedCode}</code></pre>
        </div>
      `;
    } else {
      html += escapeHtml(part).replace(/\n/g, '<br>');
    }
  });
  return html;
};

export const addChatBubble = (text, isUser) => {
  const container = $('chatMessages');
  if (!container) return;
  const b = document.createElement('div');
  b.className = 'chat-bubble ' + (isUser ? 'user' : 'ai');
  if (isUser) {
    b.textContent = text;
  } else {
    b.innerHTML = processMessageText(text);
    b.querySelectorAll('pre code').forEach((block) => {
      if (window.hljs) {
        try { hljs.highlightElement(block); } catch (_) {}
      }
    });
  }
  container.appendChild(b);
  const scroll = $('chatScroll');
  if (scroll) scroll.scrollTop = scroll.scrollHeight;
};

export const addLoaderBubble = (id) => {
  const container = $('chatMessages');
  if (!container || document.getElementById(id)) return;
  const b = document.createElement('div');
  b.id = id;
  b.className = 'chat-loader';
  b.innerHTML = '<span></span><span></span><span></span>';
  container.appendChild(b);
  const scroll = $('chatScroll');
  if (scroll) scroll.scrollTop = scroll.scrollHeight;
};

export const removeBubble = (id) => {
  const b = document.getElementById(id);
  if (b) b.remove();
};

export const renderChatUI = () => {
  const container = $('chatMessages');
  if (!container) return;
  container.innerHTML = '';
  if (state.chatHistory.length > 0) {
    state.chatHistory.forEach((m) => addChatBubble(m.text, m.isUser));
  }
  if (state.chatSending) {
    addLoaderBubble('cl_active');
  }
};

export const showConfirm = (title, message, onConfirm) => {
  const overlay = $('customModal');
  if (!overlay) return;
  clearTimeout(modalCloseTimer);

  $('modalTitle').textContent = title;
  $('modalMessage').textContent = message;

  const confirmBtn = $('modalConfirm');
  const cancelBtn = $('modalCancel');

  overlay.style.display = 'flex';
  requestAnimationFrame(() => {
    overlay.style.opacity = '1';
  });

  const close = () => {
    overlay.style.opacity = '0';
    clearTimeout(modalCloseTimer);
    modalCloseTimer = setTimeout(() => {
      overlay.style.display = 'none';
    }, 200);
  };

  confirmBtn.onclick = () => {
    close();
    if (typeof onConfirm === 'function') onConfirm();
  };
  cancelBtn.onclick = () => close();
};

export const setToolLoading = (show) => {
  const loader = $('toolLoader');
  if (loader) loader.style.display = show ? 'flex' : 'none';
};

export const initShader = () => {
  const canvas = $('shader-canvas');
  if (!canvas) return;
  const gl = canvas.getContext('webgl2');
  if (!gl) return;

  const vsSrc = `#version 300 es
  in vec2 position; void main() { gl_Position = vec4(position, 0.0, 1.0); }`;
  const fsSrc = `#version 300 es
  precision mediump float; uniform float u_time; uniform vec2 u_resolution; uniform float u_speed; uniform vec3 u_radii; uniform vec2 u_smoothK; out vec4 fragColor;
  float sdCircle(vec2 p, float r) { return length(p) - r; }
  float opSmoothUnion(float d1, float d2, float k) { float h = clamp(0.5 + 0.5 * (d2 - d1) / k, 0.0, 1.0); return mix(d2, d1, h) - k * h * (1.0 - h); }
  float mapScene(vec2 uv) { float t = u_time * u_speed; vec2 p1 = vec2(cos(t * 0.5), sin(t * 0.5)) * 0.3; vec2 p2 = vec2(cos(t * 0.7 + 2.1), sin(t * 0.6 + 2.1)) * 0.4; vec2 p3 = vec2(cos(t * 0.4 + 4.2), sin(t * 0.8 + 4.2)) * 0.35; float b1 = sdCircle(uv - p1, u_radii.x); float b2 = sdCircle(uv - p2, u_radii.y); float b3 = sdCircle(uv - p3, u_radii.z); float u12 = opSmoothUnion(b1, b2, u_smoothK.x); return opSmoothUnion(u12, b3, u_smoothK.y); }
  void main() { vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / u_resolution.y; float d = mapScene(uv); vec3 base = vec3(0.01 / abs(d)); vec3 pha = 0.5 + 0.5 * cos(u_time * 0.5 + uv.xyx + vec3(0,1,2)); vec3 col = clamp(base * pha, 0.0, 1.0); fragColor = vec4(col * 0.6, 1.0); }`;

  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vs = compile(gl.VERTEX_SHADER, vsSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, 1, -1, -1, 1, 1, 1, -1]), gl.STATIC_DRAW);
  const posLoc = gl.getAttribLocation(prog, 'position');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'u_resolution');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uSpeed = gl.getUniformLocation(prog, 'u_speed');
  const uRadii = gl.getUniformLocation(prog, 'u_radii');
  const uK = gl.getUniformLocation(prog, 'u_smoothK');

  const resize = () => {
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  if (window.ResizeObserver && canvas.parentElement) {
    new ResizeObserver(resize).observe(canvas.parentElement);
  } else {
    window.addEventListener('resize', resize);
  }
  resize();
  setTimeout(resize, 100);

  const animate = (t) => {
    requestAnimationFrame(animate);
    if (document.hidden) return;

    const main = $('mainContent');
    const toolView = $('toolView');
    const chatView = $('chatView');
    if (
      (main && main.style.display === 'none') ||
      (toolView && toolView.style.display === 'flex') ||
      (chatView && chatView.style.display === 'flex')
    ) {
      return;
    }

    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, t * 0.001);
    gl.uniform1f(uSpeed, 0.6);
    gl.uniform3fv(uRadii, [0.25, 0.18, 0.3]);
    gl.uniform2fv(uK, [0.2, 0.3]);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  requestAnimationFrame(animate);
};

export const init3DChatModel = (onNavigate) => {
  const container = $('chat-3d-container');
  if (!container) return;

  if (droneMoveInterval) {
    clearInterval(droneMoveInterval);
    droneMoveInterval = null;
  }
  if (droneAnimFrame) {
    cancelAnimationFrame(droneAnimFrame);
    droneAnimFrame = null;
  }

  container.innerHTML = '';
  container.style.pointerEvents = 'none';
  container.onclick = () => {
    if (window.location.pathname !== '/chat') onNavigate('/chat');
  };

  if (typeof THREE === 'undefined' || !THREE.GLTFLoader) return;

  (async () => {
    try {
      const droneData = await fetchDroneModel();
      if (!droneData) return;

      await waitFrame();

      const loader = new THREE.GLTFLoader();
      const gltf = await new Promise((resolve, reject) => {
        loader.parse(droneData.buffer, droneData.basePath, resolve, reject);
      });

      await waitFrame();

      const SIZE = 80;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
      camera.position.z = 3.5;

      scene.add(new THREE.AmbientLight(0xffffff, 1.2));
      const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
      dirLight.position.set(5, 5, 5);
      scene.add(dirLight);

      const loadedModel = gltf.scene;
      loadedModel.updateMatrixWorld(true);

      const meshes = [];
      loadedModel.traverse((obj) => {
        if (obj.isMesh) meshes.push(obj);
      });

      const box = new THREE.Box3();
      const meshBox = new THREE.Box3();
      let sliceStart = performance.now();

      for (const mesh of meshes) {
        if (mesh.geometry) {
          if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
          if (mesh.geometry.boundingBox) {
            meshBox.copy(mesh.geometry.boundingBox).applyMatrix4(mesh.matrixWorld);
            box.union(meshBox);
          }
        }
        if (performance.now() - sliceStart > 5) {
          await waitFrame();
          sliceStart = performance.now();
        }
      }

      if (box.isEmpty()) {
        box.setFromObject(loadedModel);
      }

      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      loadedModel.position.x += (loadedModel.position.x - center.x);
      loadedModel.position.y += (loadedModel.position.y - center.y);
      loadedModel.position.z += (loadedModel.position.z - center.z);
      const baseY = loadedModel.position.y;

      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const scale = 2.5 / maxDim;
      loadedModel.scale.set(scale, scale, scale);

      let mixer = null;
      if (gltf.animations && gltf.animations.length > 0) {
        mixer = new THREE.AnimationMixer(loadedModel);
        gltf.animations.forEach(clip => mixer.clipAction(clip).play());
      }

      const seenTextures = new Set();
      const textures = [];
      for (const mesh of meshes) {
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        for (const mat of mats) {
          if (!mat) continue;
          for (const key of Object.keys(mat)) {
            const val = mat[key];
            if (val && val.isTexture && !seenTextures.has(val)) {
              seenTextures.add(val);
              textures.push(val);
            }
          }
        }
      }

      for (const tex of textures) {
        const img = tex.image;
        if (img && img.width && img.height) {
          if (img.width > 256 || img.height > 256) {
            tex.image = await resizeTextureSafe(img, 256);
          }
          tex.generateMipmaps = false;
          tex.minFilter = THREE.LinearFilter;
          tex.needsUpdate = true;
        }
        await waitFrame();
      }

      for (const mesh of meshes) {
        mesh.visible = false;
      }
      scene.add(loadedModel);

      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        precision: 'mediump',
        powerPreference: 'default'
      });
      renderer.setSize(SIZE, SIZE);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));

      sliceStart = performance.now();
      for (const mesh of meshes) {
        mesh.visible = true;
        renderer.render(scene, camera);
        if (performance.now() - sliceStart > 5) {
          await waitFrame();
          sliceStart = performance.now();
        }
      }

      await waitFrame();

      let droneX = Math.max(0, document.documentElement.clientWidth - SIZE - 20);
      let droneY = Math.max(0, window.innerHeight - SIZE - 20);
      let targetX = droneX;
      let targetY = droneY;
      container.style.transform = `translate(${droneX}px, ${droneY}px)`;

      const updateBounds = () => ({
        maxW: Math.max(0, document.documentElement.clientWidth - SIZE),
        maxH: Math.max(0, window.innerHeight - SIZE)
      });
      const pickTarget = () => {
        const { maxW, maxH } = updateBounds();
        targetX = Math.random() * maxW;
        targetY = Math.random() * maxH;
      };
      droneMoveInterval = setInterval(pickTarget, 4000);
      pickTarget();

      container.innerHTML = '';
      container.appendChild(renderer.domElement);
      container.style.pointerEvents = 'auto';

      const clock = new THREE.Clock();
      let lastFrameTime = 0;

      const animate = (now) => {
        droneAnimFrame = requestAnimationFrame(animate);
        if (document.hidden || container.style.display === 'none') return;

        if (now - lastFrameTime < 32) return;
        lastFrameTime = now;

        const dx = targetX - droneX;
        const dy = targetY - droneY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 2) {
          droneX += (dx / dist) * 2.0;
          droneY += (dy / dist) * 2.0;
          container.style.transform = `translate(${droneX}px, ${droneY}px)`;
        }

        const delta = clock.getDelta();
        const elapsedTime = clock.getElapsedTime();
        if (mixer) mixer.update(delta);
        loadedModel.position.y = baseY + Math.sin(elapsedTime * 2) * 0.1;
        loadedModel.rotation.z = Math.sin(elapsedTime * 1.5) * 0.05;
        renderer.render(scene, camera);
      };
      droneAnimFrame = requestAnimationFrame(animate);
    } catch (err) {
      console.error('3D model failed:', err);
    }
  })();
};

const getFilteredTools = (arr) => {
  const searchInput = $('search-input');
  const term = searchInput ? searchInput.value.trim().toLowerCase() : '';
  return arr.filter(t =>
    (state.currentCategory === 'All Tools' || (t.category || 'Uncategorized') === state.currentCategory) &&
    (!term || (t.title || '').toLowerCase().includes(term))
  );
};

const createToolCard = (t, i, isSoon, animate) => {
  const card = document.createElement('div');
  card.className = 'tool-card';
  if (animate) {
    card.classList.add('animate-enter');
    card.style.animationDelay = (Math.min(i, 12) * 0.04) + 's';
  }
  if (isSoon) {
    card.style.opacity = '0.5';
    card.style.cursor = 'not-allowed';
    card.setAttribute('aria-disabled', 'true');
  }
  const wrap = document.createElement('div');
  wrap.className = 'flex-grow';
  const title = document.createElement('h3');
  title.className = 'tool-title';
  title.textContent = t.title || 'Untitled';
  wrap.appendChild(title);
  const tag = document.createElement('div');
  tag.className = 'card-category-tag';
  tag.textContent = t.category || 'Uncategorized';
  card.appendChild(wrap);
  card.appendChild(tag);

  if (!isSoon) {
    card.onclick = () => window.dispatchEvent(new CustomEvent('open-tool', { detail: t }));
  }
  return card;
};

const checkSentinelAndLoad = () => {
  const sentinel = $('all-tools-sentinel');
  const homeView = $('homeView');
  if (!sentinel || !homeView) return;
  const viewRect = homeView.getBoundingClientRect();
  const sentRect = sentinel.getBoundingClientRect();
  if (sentRect.top <= viewRect.bottom + 120) {
    loadMoreTools();
  }
};

export const loadMoreTools = () => {
  if (!state.toolsLoaded || state.isLoadingMore) return;
  const filteredAll = getFilteredTools(state.tools);
  if (state.visibleCount >= filteredAll.length) return;

  const container = $('all-tools');
  if (!container) return;

  state.isLoadingMore = true;
  const currentGen = renderGeneration;

  const skeletonCount = Math.min(4, filteredAll.length - state.visibleCount);
  for (let s = 0; s < skeletonCount; s++) {
    const sk = document.createElement('div');
    sk.className = 'skeleton-card';
    sk.setAttribute('data-temp-skeleton', '1');
    container.appendChild(sk);
  }

  clearTimeout(loadMoreTimer);
  loadMoreTimer = setTimeout(() => {
    if (currentGen !== renderGeneration) {
      state.isLoadingMore = false;
      return;
    }

    container.querySelectorAll('[data-temp-skeleton="1"]').forEach(el => el.remove());

    const prevCount = state.visibleCount;
    state.visibleCount += state.batchSize;
    const nextBatch = filteredAll.slice(prevCount, state.visibleCount);

    nextBatch.forEach((t, idx) => {
      container.appendChild(createToolCard(t, idx, false, true));
    });

    state.isLoadingMore = false;

    requestAnimationFrame(() => {
      if (currentGen === renderGeneration) checkSentinelAndLoad();
    });
  }, 260);
};

export const initInfiniteScroll = () => {
  const homeView = $('homeView');
  const sentinel = $('all-tools-sentinel');
  if (!homeView || !sentinel) return;

  if (toolsObserver) toolsObserver.disconnect();

  if ('IntersectionObserver' in window) {
    toolsObserver = new IntersectionObserver((entries) => {
      if (entries.some(entry => entry.isIntersecting)) {
        loadMoreTools();
      }
    }, {
      root: homeView,
      rootMargin: '120px'
    });
    toolsObserver.observe(sentinel);
  }

  homeView.addEventListener('scroll', () => {
    if (homeView.scrollTop + homeView.clientHeight >= homeView.scrollHeight - 160) {
      loadMoreTools();
    }
  }, { passive: true });
};

export const renderAll = () => {
  if (!state.toolsLoaded) return;

  renderGeneration++;
  clearTimeout(loadMoreTimer);
  state.isLoadingMore = false;
  state.visibleCount = state.batchSize;

  const drawFull = (list, containerId, isSoon) => {
    const container = $(containerId);
    if (!container) return;
    container.innerHTML = '';
    if (!list.length) {
      container.innerHTML = '<div class="text-sm text-gray-400 col-span-full text-center py-8">No tools found</div>';
      return;
    }
    list.forEach((t, i) => {
      container.appendChild(createToolCard(t, i, isSoon, !state.hasRenderedOnce));
    });
  };

  drawFull(getFilteredTools(state.tools.filter(t => t.isNew)), 'new-tools', false);

  const allFiltered = getFilteredTools(state.tools);
  const initialBatch = allFiltered.slice(0, state.visibleCount);
  drawFull(initialBatch, 'all-tools', false);

  drawFull(getFilteredTools(state.soonItems), 'coming-soon-tools', true);
  state.hasRenderedOnce = true;

  requestAnimationFrame(() => checkSentinelAndLoad());
};

export const buildCategoryTabs = () => {
  const container = $('category-tabs');
  if (!container) return;
  container.innerHTML = '';
  const counts = { 'All Tools': state.tools.length + state.soonItems.length };
  [...state.tools, ...state.soonItems].forEach(t => {
    const c = t.category || 'Uncategorized';
    counts[c] = (counts[c] || 0) + 1;
  });

  const rawCats = state.categories.map(c => c.name).filter(n => counts[n] > 0 && n !== 'All Tools');
  const uniqueCats = [...new Set(rawCats)];
  const list = ['All Tools', ...uniqueCats];

  if (!list.includes(state.currentCategory)) state.currentCategory = 'All Tools';

  list.forEach(c => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'category-tab' + (c === state.currentCategory ? ' active' : '');
    btn.textContent = c;
    btn.onclick = () => {
      state.currentCategory = c;
      container.querySelectorAll('.category-tab').forEach(x => x.classList.toggle('active', x.textContent === c));
      renderAll();
    };
    container.appendChild(btn);
  });
};

const attachTabDragEvents = (el, container) => {
  let isDragging = false;
  let didDrag = false;
  let startX = 0;
  let startY = 0;
  let holdTimer = null;

  const reorderAtClientX = (clientX) => {
    const tabs = Array.from(container.querySelectorAll('.tab-item'));
    for (const sibling of tabs) {
      if (sibling === el) continue;
      const rect = sibling.getBoundingClientRect();
      const midX = rect.left + rect.width / 2;
      const isAfter = Boolean(el.compareDocumentPosition(sibling) & Node.DOCUMENT_POSITION_FOLLOWING);

      if (isAfter && clientX > midX) {
        container.insertBefore(sibling, el);
        break;
      } else if (!isAfter && clientX < midX) {
        container.insertBefore(el, sibling);
        break;
      }
    }

    const orderedIds = Array.from(container.querySelectorAll('.tab-item')).map(n => n.dataset.tabId);
    state.openTabs = orderedIds
      .map(id => state.openTabs.find(t => t.id === id))
      .filter(Boolean);
  };

  el.addEventListener('mousedown', (e) => {
    if (e.button !== 0 || e.target.closest('.tab-close')) return;
    startX = e.clientX;
    isDragging = false;
    didDrag = false;

    const onMouseMove = (me) => {
      if (!isDragging && Math.abs(me.clientX - startX) > 6) {
        isDragging = true;
        didDrag = true;
        el.classList.add('dragging');
      }
      if (!isDragging) return;
      me.preventDefault();
      reorderAtClientX(me.clientX);
    };

    const onMouseUp = () => {
      el.classList.remove('dragging');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      if (didDrag) {
        el.dataset.justDragged = '1';
        setTimeout(() => { delete el.dataset.justDragged; }, 60);
      }
      isDragging = false;
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  });

  el.addEventListener('touchstart', (e) => {
    if (e.target.closest('.tab-close') || e.touches.length !== 1) return;
    const touch = e.touches[0];
    startX = touch.clientX;
    startY = touch.clientY;
    isDragging = false;
    didDrag = false;

    clearTimeout(holdTimer);
    holdTimer = setTimeout(() => {
      isDragging = true;
      didDrag = true;
      el.classList.add('dragging');
      if (navigator.vibrate) {
        try { navigator.vibrate(15); } catch (_) {}
      }
    }, 180);

    const onTouchMove = (te) => {
      if (!te.touches.length) return;
      const t = te.touches[0];
      if (!isDragging) {
        if (Math.abs(t.clientX - startX) > 8 || Math.abs(t.clientY - startY) > 8) {
          cleanupTouch();
        }
        return;
      }
      if (te.cancelable) te.preventDefault();
      reorderAtClientX(t.clientX);
    };

    const cleanupTouch = () => {
      clearTimeout(holdTimer);
      el.classList.remove('dragging');
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
    };

    const onTouchEnd = () => {
      cleanupTouch();
      if (didDrag) {
        el.dataset.justDragged = '1';
        setTimeout(() => { delete el.dataset.justDragged; }, 80);
      }
      isDragging = false;
    };

    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd);
    window.addEventListener('touchcancel', onTouchEnd);
  }, { passive: true });
};

export const renderTabs = () => {
  const container = $('tabBarList');
  const toolView = $('toolView');
  if (!container) return;
  container.innerHTML = '';

  if (state.openTabs.length === 0) {
    if (toolView) toolView.style.display = 'none';
    return;
  }

  if (toolView) toolView.style.display = 'flex';

  state.openTabs.forEach(tab => {
    const el = document.createElement('div');
    el.className = 'tab-item' + (tab.id === state.activeTabId ? ' active' : '');
    el.dataset.tabId = tab.id;

    const titleSpan = document.createElement('span');
    titleSpan.className = 'tab-title';
    titleSpan.textContent = tab.title || 'Untitled';

    const closeSpan = document.createElement('span');
    closeSpan.className = 'tab-close';
    closeSpan.textContent = '✘';

    el.appendChild(titleSpan);
    el.appendChild(closeSpan);

    attachTabDragEvents(el, container);

    el.onclick = (e) => {
      if (el.dataset.justDragged === '1') return;
      if (e.target.closest('.tab-close')) {
        window.dispatchEvent(new CustomEvent('close-tab', { detail: tab.id }));
      } else {
        window.dispatchEvent(new CustomEvent('switch-tab', { detail: tab.id }));
      }
    };
    container.appendChild(el);
  });
};

export const renderDrawer = (searchTerm = '') => {
  const container = $('drawerResults');
  if (!container) return;
  container.innerHTML = '';
  const term = String(searchTerm).toLowerCase();

  const recentRank = new Map();
  state.recentTools.forEach((id, idx) => recentRank.set(id, idx));

  const openTabIds = new Set(state.openTabs.map(tab => tab.id));

  const filtered = state.tools
    .filter(t => (t.title || '').toLowerCase().includes(term))
    .sort((a, b) => {
      const aHas = recentRank.has(a.id);
      const bHas = recentRank.has(b.id);
      if (aHas && bHas) return recentRank.get(a.id) - recentRank.get(b.id);
      if (aHas) return -1;
      if (bHas) return 1;
      return 0;
    });

  if (filtered.length === 0) {
    container.innerHTML = '<div style="text-align:center;color:#9ca3af;padding:1rem;">No tools found</div>';
    return;
  }

  filtered.forEach(t => {
    const isOpen = openTabIds.has(t.id);
    const el = document.createElement('div');
    el.className = 'drawer-item';

    const left = document.createElement('div');
    left.className = 'drawer-item-left';

    const titleSpan = document.createElement('span');
    titleSpan.className = 'drawer-item-title';
    titleSpan.textContent = t.title || 'Untitled';
    left.appendChild(titleSpan);

    const actionBtn = document.createElement('button');
    actionBtn.type = 'button';
    if (isOpen) {
      actionBtn.className = 'drawer-open-btn';
      actionBtn.title = 'Go to open tab';
      actionBtn.innerHTML = '<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 18l6-6-6-6"/></svg>';
    } else {
      actionBtn.className = 'drawer-add-btn';
      actionBtn.title = 'Open tool';
      actionBtn.textContent = '+';
    }

    el.appendChild(left);
    el.appendChild(actionBtn);

    el.onclick = () => {
      if (isOpen) {
        window.dispatchEvent(new CustomEvent('switch-tab', { detail: t.id }));
      } else {
        window.dispatchEvent(new CustomEvent('open-tool', { detail: t }));
      }
      window.dispatchEvent(new CustomEvent('close-drawer'));
    };
    container.appendChild(el);
  });
};

export const toggleDrawer = (show) => {
  const overlay = $('drawerOverlay');
  const drawer = $('drawer');
  const input = $('drawerSearchInput');
  if (!overlay || !drawer) return;

  if (show) {
    overlay.classList.add('active');
    drawer.classList.add('active');
    renderDrawer();
    if (input) {
      input.value = '';
      setTimeout(() => input.focus(), 100);
    }
  } else {
    overlay.classList.remove('active');
    drawer.classList.remove('active');
  }
};