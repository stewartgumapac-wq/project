// 1. Mobile Menu Toggle
const mobileMenu = document.getElementById('mobileMenu');
const navLinks = document.getElementById('navLinks');

mobileMenu.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// 2. Dark / Light Theme Toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
  if (document.body.classList.contains('dark-theme')) {
    themeToggle.textContent = '☀️ Light Mode';
  } else {
    themeToggle.textContent = '🌙 Dark Mode';
  }
});

// 3. Pop-up Welcome Modal ("Say Hello!" Button)
const greetBtn = document.getElementById('greetBtn');
const welcomeModal = document.getElementById('welcomeModal');
const closeModal = document.getElementById('closeModal');
const modalOkBtn = document.getElementById('modalOkBtn');

greetBtn.addEventListener('click', () => {
  welcomeModal.style.display = 'flex';
});

closeModal.addEventListener('click', () => {
  welcomeModal.style.display = 'none';
});

modalOkBtn.addEventListener('click', () => {
  welcomeModal.style.display = 'none';
});

window.addEventListener('click', (event) => {
  if (event.target === welcomeModal) {
    welcomeModal.style.display = 'none';
  }
});

// 4. Motivation Quote Generator (Dreams Section)
const motivationBtn = document.getElementById('motivationBtn');
const motivationDisplay = document.getElementById('motivationDisplay');

const quotes = [
  '"Success is the sum of small efforts, repeated day in and day out."',
  '"Dream big, work hard, stay focused, and surround yourself with good people."',
  '"Every accomplishment starts with the decision to try."',
  '"Hard work beats talent when talent doesn’t work hard."'
];

motivationBtn.addEventListener('click', () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  motivationDisplay.textContent = quotes[randomIndex];
});

// 5. Interactive Game Category Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const gameCards = document.querySelectorAll('.game-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button style
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filterValue = btn.getAttribute('data-filter');

    gameCards.forEach(card => {
      if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});
// 6. Cinematic 3D Racing Pursuit Game (Three.js)
(function initRacingPursuit() {
  const container = document.getElementById('raceGameContainer');
  const canvas = document.getElementById('raceCanvas');
  const overlay = document.getElementById('raceOverlay');
  const startBtn = document.getElementById('startRaceBtn');
  const statusTitle = document.getElementById('raceStatusTitle');
  const statusMsg = document.getElementById('raceStatusMsg');
  const scoreEl = document.getElementById('raceScore');
  const speedEl = document.getElementById('raceSpeed');
  const leftBtn = document.getElementById('steerLeftBtn');
  const rightBtn = document.getElementById('steerRightBtn');

  if (!canvas || typeof THREE === 'undefined') return;

  // Scene, Camera, Renderer
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x070b14);
  scene.fog = new THREE.FogExp2(0x070b14, 0.022);

  const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 150);
  camera.position.set(0, 3.6, 7.5);
  camera.lookAt(0, 1, -10);

  const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0x38bdf8, 1.1);
  dirLight.position.set(5, 12, 8);
  scene.add(dirLight);

  // Highway Road
  const roadGeo = new THREE.PlaneGeometry(10, 200);
  const roadMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.8 });
  const road = new THREE.Mesh(roadGeo, roadMat);
  road.rotation.x = -Math.PI / 2;
  road.position.z = -80;
  scene.add(road);

  // Neon Side Rails
  const railGeo = new THREE.BoxGeometry(0.25, 0.4, 200);
  const railMat = new THREE.MeshBasicMaterial({ color: 0x2563eb });
  const leftRail = new THREE.Mesh(railGeo, railMat);
  leftRail.position.set(-5.1, 0.2, -80);
  const rightRail = new THREE.Mesh(railGeo, railMat);
  rightRail.position.set(5.1, 0.2, -80);
  scene.add(leftRail, rightRail);

  // Moving Road Stripes
  const stripes = [];
  const stripeGeo = new THREE.PlaneGeometry(0.2, 3);
  const stripeMat = new THREE.MeshBasicMaterial({ color: 0x94a3b8 });
  for (let z = 10; z > -160; z -= 10) {
    [-1.7, 1.7].forEach(x => {
      const stripe = new THREE.Mesh(stripeGeo, stripeMat);
      stripe.rotation.x = -Math.PI / 2;
      stripe.position.set(x, 0.02, z);
      scene.add(stripe);
      stripes.push(stripe);
    });
  }

  // Player Sports Car
  const playerCar = new THREE.Group();
  const bodyMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.55, 3),
    new THREE.MeshStandardMaterial({ color: 0x3b82f6, metalness: 0.6, roughness: 0.2 })
  );
  bodyMesh.position.y = 0.45;
  const cabinMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 0.45, 1.5),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.8, roughness: 0.1 })
  );
  cabinMesh.position.set(0, 0.9, -0.1);
  const tailLight = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 0.15, 0.1),
    new THREE.MeshBasicMaterial({ color: 0xff2a55 })
  );
  tailLight.position.set(0, 0.5, 1.51);
  playerCar.add(bodyMesh, cabinMesh, tailLight);
  scene.add(playerCar);

  // Pursuit Siren Glow Behind Camera
  const sirenLight = new THREE.PointLight(0xff0044, 2, 18);
  sirenLight.position.set(0, 2, 6);
  scene.add(sirenLight);

  // Obstacles (Traffic Cars)
  const lanes = [-3.2, 0, 3.2];
  let enemies = [];
  let isPlaying = false;
  let score = 0;
  let speed = 0.55;
  let targetX = 0;
  let sirenTimer = 0;

  function spawnEnemy() {
    const enemy = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.85, 2.8),
      new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4 })
    );
    const lane = lanes[Math.floor(Math.random() * lanes.length)];
    enemy.position.set(lane, 0.45, -110 - Math.random() * 40);
    scene.add(enemy);
    enemies.push(enemy);
  }

  function resetGame() {
    enemies.forEach(e => scene.remove(e));
    enemies = [];
    score = 0;
    speed = 0.55;
    targetX = 0;
    playerCar.position.x = 0;
    scoreEl.textContent = '0';
    speedEl.textContent = '120';
    for (let i = 0; i < 4; i++) {
      spawnEnemy();
      enemies[i].position.z = -45 - i * 32;
    }
    isPlaying = true;
    overlay.style.display = 'none';
  }

  function gameOver() {
    isPlaying = false;
    statusTitle.textContent = 'Busted! 💥';
    statusMsg.textContent = `Final Pursuit Score: ${Math.floor(score)}`;
    startBtn.textContent = 'Race Again 🔄';
    overlay.style.display = 'flex';
  }

  // Controls
  function moveLeft() {
    if (!isPlaying) return;
    targetX = Math.max(-3.2, targetX - 3.2);
  }
  function moveRight() {
    if (!isPlaying) return;
    targetX = Math.min(3.2, targetX + 3.2);
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') moveLeft();
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') moveRight();
  });

  leftBtn.addEventListener('click', moveLeft);
  rightBtn.addEventListener('click', moveRight);
  startBtn.addEventListener('click', resetGame);

  // Resize Handler
  window.addEventListener('resize', () => {
    if (!container.clientWidth) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });

  // Animation Loop
  function animate() {
    requestAnimationFrame(animate);

    // Police pursuit siren flash
    sirenTimer += 0.12;
    sirenLight.color.setHex(Math.sin(sirenTimer) > 0 ? 0xff0044 : 0x0088ff);

    if (isPlaying) {
      score += 0.25;
      speed = Math.min(1.25, 0.55 + score * 0.0006);
      scoreEl.textContent = Math.floor(score);
      speedEl.textContent = Math.floor(speed * 220);

      // Smooth steering & tilt
      playerCar.position.x += (targetX - playerCar.position.x) * 0.16;
      playerCar.rotation.z = (playerCar.position.x - targetX) * 0.15;

      // Move road stripes
      stripes.forEach(s => {
        s.position.z += speed;
        if (s.position.z > 12) s.position.z = -158;
      });

      // Move traffic & check collision
      enemies.forEach(enemy => {
        enemy.position.z += speed * 0.85;
        if (enemy.position.z > 12) {
          enemy.position.z = -120 - Math.random() * 30;
          enemy.position.x = lanes[Math.floor(Math.random() * lanes.length)];
        }

        const dx = Math.abs(playerCar.position.x - enemy.position.x);
        const dz = Math.abs(playerCar.position.z - enemy.position.z);
        if (dx < 1.25 && dz < 2.5) {
          gameOver();
        }
      });
    }

    renderer.render(scene, camera);
  }

  animate();
})();
// 7. Educational Mini-Games (Word Scramble & Quick Quiz)
(function initEducationalGames() {
  const words = [
    { scrambled: 'T S C R I P J A V A', answer: 'JAVASCRIPT' },
    { scrambled: 'S T Y L E S H E T E', answer: 'STYLESHEET' },
    { scrambled: 'R E S P O N S I V E', answer: 'RESPONSIVE' }
  ];
  let wordIndex = 0;

  const scrambledEl = document.getElementById('scrambledWord');
  const guessInput = document.getElementById('wordGuessInput');
  const checkBtn = document.getElementById('checkWordBtn');
  const wordFeedback = document.getElementById('wordFeedback');

  if (checkBtn && guessInput && scrambledEl) {
    checkBtn.addEventListener('click', () => {
      const userGuess = guessInput.value.trim().toUpperCase();
      if (!userGuess) {
        wordFeedback.textContent = 'Type your answer first!';
        return;
      }
      if (userGuess === words[wordIndex].answer) {
        wordFeedback.textContent = 'Correct! Nice thinking!';
        wordIndex = (wordIndex + 1) % words.length;
        scrambledEl.textContent = words[wordIndex].scrambled;
        guessInput.value = '';
      } else {
        wordFeedback.textContent = 'Not quite—try again!';
      }
    });
  }

  const quizBtns = document.querySelectorAll('.quiz-btn');
  const quizFeedback = document.getElementById('quizFeedback');

  quizBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (!quizFeedback) return;
      if (btn.getAttribute('data-answer') === 'correct') {
        quizFeedback.textContent = 'Correct! JavaScript adds interactivity.';
      } else {
        quizFeedback.textContent = 'Try another choice!';
      }
    });
  });
})();