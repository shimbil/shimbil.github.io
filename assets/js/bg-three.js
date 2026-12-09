(function initThreeBackground() {
    if (typeof THREE === 'undefined') return;
    const canvas = document.getElementById('bgCanvas');
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 18);

    // Isometric Floating Tech Cubes
    const cubeGroup = new THREE.Group();
    scene.add(cubeGroup);

    const fillMat = new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0.015,
        depthWrite: false
    });

    const edgeMat = new THREE.LineBasicMaterial({
        transparent: true,
        opacity: 0.08
    });

    const cols = 4;
    const rows = 3;
    const spreadW = 28;
    const spreadH = 16;
    const cubes = [];
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    const edgesGeo = new THREE.EdgesGeometry(boxGeo);

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const holder = new THREE.Group();
            const baseScale = 0.75 + Math.random() * 1.45;
            holder.scale.setScalar(baseScale);

            const fillMesh = new THREE.Mesh(boxGeo, fillMat);
            const edgeMesh = new THREE.LineSegments(edgesGeo, edgeMat);
            holder.add(fillMesh, edgeMesh);

            const cellW = spreadW / cols;
            const cellH = spreadH / rows;
            const x = (c + 0.5 - cols / 2) * cellW + (Math.random() - 0.5) * cellW * 0.55;
            const y = (r + 0.5 - rows / 2) * cellH + (Math.random() - 0.5) * cellH * 0.55;
            const z = (Math.random() - 0.5) * 8 - 2;
            holder.position.set(x, y, z);
            holder.rotation.set(
                Math.random() * Math.PI,
                Math.random() * Math.PI,
                Math.random() * Math.PI
            );

            cubes.push({
                holder,
                baseX: x,
                baseY: y,
                baseScale,
                rotSpeed: {
                    x: (Math.random() - 0.5) * 0.004,
                    y: (Math.random() - 0.5) * 0.005
                },
                floatPhase: Math.random() * Math.PI * 2,
                floatAmp: 0.25 + Math.random() * 0.3
            });
            cubeGroup.add(holder);
        }
    }

    function syncThemeColors() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const colorHex = isDark ? 0x818cf8 : 0x4f46e5;
        fillMat.color.setHex(colorHex);
        fillMat.opacity = isDark ? 0.014 : 0.008;
        edgeMat.color.setHex(colorHex);
        edgeMat.opacity = isDark ? 0.065 : 0.045;
    }
    syncThemeColors();

    new MutationObserver(syncThemeColors).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme']
    });

    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;

    window.addEventListener('mousemove', (e) => {
        targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    if (prefersReduced) {
        renderer.render(scene, camera);
        return;
    }

    let time = 0;
    function animate() {
        requestAnimationFrame(animate);
        time += 0.01;

        mouseX += (targetMouseX - mouseX) * 0.06;
        mouseY += (targetMouseY - mouseY) * 0.06;

        camera.position.x = mouseX * 1.1;
        camera.position.y = -mouseY * 0.8 - (window.scrollY || 0) * 0.002;
        camera.lookAt(0, 0, 0);

        const cursorWorldX = mouseX * 12;
        const cursorWorldY = -mouseY * 7;

        cubes.forEach((c) => {
            const dx = c.baseX - cursorWorldX;
            const dy = c.baseY - cursorWorldY;
            const dist = Math.sqrt(dx * dx + dy * dy) || 1;
            const influence = Math.max(0, 1 - dist / 6.5);

            c.holder.rotation.x += c.rotSpeed.x * (1 + influence * 3.5);
            c.holder.rotation.y += c.rotSpeed.y * (1 + influence * 3.5);

            const targetX = c.baseX + (dx / dist) * influence * 1.2;
            const targetY = c.baseY + Math.sin(time + c.floatPhase) * c.floatAmp + (dy / dist) * influence * 1.2;
            c.holder.position.x += (targetX - c.holder.position.x) * 0.08;
            c.holder.position.y += (targetY - c.holder.position.y) * 0.08;

            const targetScale = c.baseScale * (1 + influence * 0.25);
            c.holder.scale.x += (targetScale - c.holder.scale.x) * 0.08;
            c.holder.scale.y += (targetScale - c.holder.scale.y) * 0.08;
            c.holder.scale.z += (targetScale - c.holder.scale.z) * 0.08;
        });

        renderer.render(scene, camera);
    }

    animate();
})();
