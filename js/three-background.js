
// ============================================
// SUDIP PRADHAN - THREE.JS BACKGROUND
// OPTIMIZED 3D ANIMATION
// ============================================

import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";


// ============================================
// 1. SELECT CANVAS & SETTINGS
// ============================================

const canvas = document.querySelector("#three-bg");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const isMobile = window.matchMedia(
    "(max-width: 768px)"
).matches;

if (!canvas) {
    console.warn("Three.js canvas not found.");
} else {

    let scene;
    let camera;
    let renderer;

    let outerSphere;
    let innerSphere;

    let animationFrame = null;
    let isPageVisible = !document.hidden;
    let isCanvasVisible = true;

    let mouseX = 0;
    let mouseY = 0;

    let targetRotationX = 0;
    let targetRotationY = 0;

    const clock = new THREE.Clock();

    // ========================================
    // 2. INITIALIZE THREE.JS
    // ========================================

    function initializeScene() {

        try {

            scene = new THREE.Scene();

            camera = new THREE.PerspectiveCamera(
                60,
                window.innerWidth / window.innerHeight,
                0.1,
                100
            );

            camera.position.z = 7;


            // --------------------------------
            // RENDERER
            // --------------------------------

            renderer = new THREE.WebGLRenderer({
                canvas: canvas,
                alpha: true,
                antialias: !isMobile,
                powerPreference: "low-power"
            });

            renderer.setPixelRatio(
                Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
            );

            renderer.setSize(
                window.innerWidth,
                window.innerHeight
            );

            renderer.setClearColor(0x000000, 0);


            // --------------------------------
            // SPHERE GEOMETRY
            // --------------------------------

            const geometry = new THREE.IcosahedronGeometry(
                1.6,
                isMobile ? 1 : 2
            );

            const innerGeometry = new THREE.IcosahedronGeometry(
                0.9,
                isMobile ? 1 : 2
            );


            // --------------------------------
            // OUTER SPHERE
            // --------------------------------

            const outerMaterial = new THREE.MeshBasicMaterial({
                color: 0x00e5ff,
                wireframe: true,
                transparent: true,
                opacity: 0.35
            });

            outerSphere = new THREE.Mesh(
                geometry,
                outerMaterial
            );


            // --------------------------------
            // INNER SPHERE
            // --------------------------------

            const innerMaterial = new THREE.MeshBasicMaterial({
                color: 0x8b5cf6,
                wireframe: true,
                transparent: true,
                opacity: 0.2
            });

            innerSphere = new THREE.Mesh(
                innerGeometry,
                innerMaterial
            );


            // --------------------------------
            // POSITION OBJECTS
            // --------------------------------

            updateObjectPosition();

            scene.add(outerSphere);
            scene.add(innerSphere);

            renderScene();

            console.log("Three.js background initialized.");

        } catch (error) {

            console.error(
                "Three.js initialization failed:",
                error
            );

            cleanup();

        }
    }


    // ========================================
    // 3. RESPONSIVE OBJECT POSITION
    // ========================================

    function updateObjectPosition() {

        if (!outerSphere || !innerSphere) return;

        const mobile = window.innerWidth <= 768;

        if (mobile) {

            outerSphere.position.set(0, -1.5, -1);
            innerSphere.position.set(0, -1.5, -1);

            outerSphere.scale.setScalar(0.7);
            innerSphere.scale.setScalar(0.7);

        } else {

            outerSphere.position.set(2.2, 0, 0);
            innerSphere.position.set(2.2, 0, 0);

            outerSphere.scale.setScalar(1);
            innerSphere.scale.setScalar(1);

        }
    }


    // ========================================
    // 4. RENDER SCENE
    // ========================================

    function renderScene() {

        if (!renderer || !scene || !camera) return;

        renderer.render(scene, camera);

    }


    // ========================================
    // 5. ANIMATION LOOP
    // ========================================

    function animate() {

        if (
            !renderer ||
            !scene ||
            !camera ||
            !isPageVisible ||
            !isCanvasVisible ||
            reduceMotion
        ) {
            animationFrame = null;
            return;
        }

        animationFrame = requestAnimationFrame(animate);

        const elapsedTime = clock.getElapsedTime();

        if (outerSphere && innerSphere) {

            // Continuous rotation

            outerSphere.rotation.x += 0.0015;
            outerSphere.rotation.y += 0.002;

            innerSphere.rotation.x -= 0.001;
            innerSphere.rotation.y -= 0.0015;


            // Smooth mouse interaction

            outerSphere.rotation.x +=
                (targetRotationX - outerSphere.rotation.x) * 0.002;

            outerSphere.rotation.y +=
                (targetRotationY - outerSphere.rotation.y) * 0.002;


            // Subtle floating movement

            outerSphere.position.y +=
                Math.sin(elapsedTime * 0.5) * 0.0008;

        }

        renderScene();

    }


    // ========================================
    // 6. START & STOP ANIMATION
    // ========================================

    function startAnimation() {

        if (
            reduceMotion ||
            !isPageVisible ||
            !isCanvasVisible ||
            animationFrame !== null ||
            !renderer
        ) {
            return;
        }

        clock.start();
        animate();

    }


    function stopAnimation() {

        if (animationFrame !== null) {

            cancelAnimationFrame(animationFrame);
            animationFrame = null;

        }

    }


    // ========================================
    // 7. MOUSE INTERACTION
    // ========================================

    if (!isMobile && !reduceMotion) {

        window.addEventListener("mousemove", (event) => {

            mouseX = (event.clientX / window.innerWidth) * 2 - 1;
            mouseY = (event.clientY / window.innerHeight) * 2 - 1;

            targetRotationY = mouseX * 0.15;
            targetRotationX = mouseY * 0.15;

        }, { passive: true });

    }


    // ========================================
    // 8. WINDOW RESIZE
    // ========================================

    function handleResize() {

        if (!camera || !renderer) return;

        camera.aspect =
            window.innerWidth / window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setPixelRatio(
            Math.min(
                window.devicePixelRatio || 1,
                window.innerWidth <= 768 ? 1.5 : 2
            )
        );

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

        updateObjectPosition();

        renderScene();

    }

    window.addEventListener(
        "resize",
        handleResize,
        { passive: true }
    );


    // ========================================
    // 9. TAB VISIBILITY
    // ========================================

    document.addEventListener("visibilitychange", () => {

        isPageVisible = !document.hidden;

        if (isPageVisible) {

            if (!reduceMotion) {
                startAnimation();
            } else {
                renderScene();
            }

        } else {

            stopAnimation();

        }

    });


    // ========================================
    // 10. VIEWPORT VISIBILITY
    // ========================================

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                isCanvasVisible = entry.isIntersecting;

                if (isCanvasVisible) {

                    if (!reduceMotion) {
                        startAnimation();
                    }

                } else {

                    stopAnimation();

                }

            });

        });

        observer.observe(canvas);

    }


    // ========================================
    // 11. CLEANUP
    // ========================================

    function cleanup() {

        stopAnimation();

        if (renderer) {

            renderer.dispose();
            renderer = null;

        }

        if (outerSphere) {

            outerSphere.geometry.dispose();
            outerSphere.material.dispose();

        }

        if (innerSphere) {

            innerSphere.geometry.dispose();
            innerSphere.material.dispose();

        }

    }


    // ========================================
    // 12. INITIALIZE
    // ========================================

    initializeScene();

    if (reduceMotion) {

        renderScene();

    } else {

        startAnimation();

    }

}
