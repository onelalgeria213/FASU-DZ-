// 3D Scene setup using Three.js
const container = document.getElementById('canvas-container');

const scene = new THREE.Scene();

// Camera setup
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 20;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(10, 20, 10);
scene.add(dirLight);

const pointLight1 = new THREE.PointLight(0x3ED97A, 2, 50); // Primary green
pointLight1.position.set(-10, 10, -5);
scene.add(pointLight1);

const pointLight2 = new THREE.PointLight(0xD21034, 1.5, 50); // Secondary red
pointLight2.position.set(10, -10, -5);
scene.add(pointLight2);

// Objects container to easily animate them
const floatingGroup = new THREE.Group();
scene.add(floatingGroup);

// Create Floating Objects (Sporty & Geometric)
const materialGreen = new THREE.MeshPhysicalMaterial({
  color: 0x3ED97A,
  metalness: 0.1,
  roughness: 0.2,
  transmission: 0.8,
  thickness: 0.5,
});

const materialWhite = new THREE.MeshPhysicalMaterial({
  color: 0xffffff,
  metalness: 0.2,
  roughness: 0.1,
  transmission: 0.9,
  thickness: 0.5,
});

const materialRed = new THREE.MeshPhysicalMaterial({
  color: 0xD21034,
  metalness: 0.3,
  roughness: 0.4,
});

// Helper to add random objects
function addShape(geometry, material) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(
    (Math.random() - 0.5) * 40,
    (Math.random() - 0.5) * 40,
    (Math.random() - 0.5) * 20 - 10
  );
  mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
  
  // Custom properties for animation
  mesh.userData = {
    rx: (Math.random() - 0.5) * 0.02,
    ry: (Math.random() - 0.5) * 0.02,
    yOffset: Math.random() * Math.PI * 2,
    speed: 0.001 + Math.random() * 0.002
  };
  
  floatingGroup.add(mesh);
}

// Add spheres (balls)
for(let i=0; i<8; i++) {
  addShape(new THREE.SphereGeometry(Math.random() * 1.5 + 0.5, 32, 32), materialWhite);
}

// Add Torus / rings
for(let i=0; i<5; i++) {
  addShape(new THREE.TorusGeometry(Math.random() * 2 + 1, 0.4, 16, 100), materialGreen);
}

// Add standard cubes/diamonds
for(let i=0; i<6; i++) {
  addShape(new THREE.OctahedronGeometry(Math.random() * 1.5 + 0.5, 0), materialRed);
}

// Add subtle particles
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 200;
const posArray = new Float32Array(particlesCount * 3);

for(let i = 0; i < particlesCount * 3; i++) {
  posArray[i] = (Math.random() - 0.5) * 60;
}
particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
const particlesMaterial = new THREE.PointsMaterial({
  size: 0.1,
  color: 0x3ED97A,
  transparent: true,
  opacity: 0.6
});
const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);


// Mouse / Parallax tracking
let mouseX = 0;
let mouseY = 0;
let scrollY = 0;

document.addEventListener('mousemove', (event) => {
  mouseX = (event.clientX / window.innerWidth) - 0.5;
  mouseY = (event.clientY / window.innerHeight) - 0.5;
});

window.addEventListener('scroll', () => {
  scrollY = window.scrollY;
});

// Resize handler
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

// Animation Loop
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const elapsedTime = clock.getElapsedTime();

  // Floating object continuous rotation and bobbing
  floatingGroup.children.forEach(mesh => {
    mesh.rotation.x += mesh.userData.rx;
    mesh.rotation.y += mesh.userData.ry;
    mesh.position.y += Math.sin(elapsedTime * 2 + mesh.userData.yOffset) * mesh.userData.speed;
  });

  // Rotate particles slowly
  particlesMesh.rotation.y = elapsedTime * 0.05;

  // Parallax Effect (Mouse + Scroll)
  const targetX = mouseX * 5;
  const targetY = mouseY * 5 - (scrollY * 0.01);
  
  floatingGroup.position.x += (targetX - floatingGroup.position.x) * 0.05;
  floatingGroup.position.y += (-targetY - floatingGroup.position.y) * 0.05;
  
  camera.lookAt(scene.position);

  renderer.render(scene, camera);
}

animate();
