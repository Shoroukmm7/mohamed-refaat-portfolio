import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector('#bg'), antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
camera.position.set(0, 5, 20);

// 1. Building Grid
const gridHelper = new THREE.GridHelper(100, 40, 0x0078d4, 0x111111);
scene.add(gridHelper);

// 2. Structural Wireframe Object
const geometry = new THREE.BoxGeometry(10, 15, 10);
const wireframe = new THREE.EdgesGeometry(geometry);
const lineMat = new THREE.LineBasicMaterial({ color: 0x00a2ff });
const structure = new THREE.LineSegments(wireframe, lineMat);
structure.position.y = 7.5;
scene.add(structure);

// 3. Mouse Move Effect
let mouseX = 0;
let mouseY = 0;
window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX - window.innerWidth / 2) / 300;
    mouseY = (e.clientY - window.innerHeight / 2) / 300;
});

function animate() {
    requestAnimationFrame(animate);

    structure.rotation.y += 0.003;
    
    // Smooth camera motion
    camera.position.x += (mouseX - camera.position.x) * 0.05;
    camera.position.y += (-mouseY + 5 - camera.position.y) * 0.05;
    camera.lookAt(0, 5, 0);

    renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();