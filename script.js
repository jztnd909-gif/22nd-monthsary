/* ============================================================
   22nd MONTHSARY — Main JavaScript
   Handles: loading, stars, music, planets, gallery, surprise
   ============================================================ */

/* ---------- Data: Memory Planets ---------- */
const MEMORIES = [
  {
    title: "Pintasssss❤️",
    date: "Our beginning",
    message: "The day I met you, the stars aligned. Little did I know you would become my entire universe.",
    image: "assets/images/planets/planet1.jpeg",
    fallback: "linear-gradient(135deg, #4a1040, #7c3aed)"
},
{
    title: "Pintasssss❤️",
    date: "Every day with you",
    message: "Every laugh, every adventure, every quiet moment — they all belong to us. My favorite chapters are the ones we write together.",
    image: "assets/images/planets/planet2.jpeg",
    fallback: "linear-gradient(135deg, #2a1050, #ec4899)"
},
{
    title: "Pintasssss❤️",
    date: "Today & always",
    message: "22 months in, and I still fall for you every single day. Here's to forever, my love.",
    image: "assets/images/planets/planet3.jpeg",
    fallback: "linear-gradient(135deg, #1a1040, #f472b6)"
 }
];

/* ---------- Data: Photo Gallery ---------- */
const PHOTOS = [
  {
    src: "assets/images/gallery/photo1.jpg",
    caption: "The smile that stole my heart",
    fallback: "linear-gradient(135deg, #3b0764, #be185d)"
  },
  {
    src: "assets/images/gallery/photo2.jpg",
    caption: "Our favorite adventure",
    fallback: "linear-gradient(135deg, #1e1b4b, #7c3aed)"
  },
  {
    src: "assets/images/gallery/photo3.jpg",
    caption: "A moment I'll never forget",
    fallback: "linear-gradient(135deg, #4a044e, #db2777)"
  },
  {
    src: "assets/images/gallery/photo4.jpg",
    caption: "Us against the world",
    fallback: "linear-gradient(135deg, #312e81, #c026d3)"
  },
  {
    src: "assets/images/gallery/photo5.jpg",
    caption: "My favorite person",
    fallback: "linear-gradient(135deg, #581c87, #e879f9)"
  },
  {
    src: "assets/images/gallery/photo6.jpg",
    caption: "22 months of us",
    fallback: "linear-gradient(135deg, #4c1d95, #f472b6)"
  },
  {
    src: "assets/images/gallery/photo7.jpg",
    caption: "Every moment with you becomes my favorite memory. ❤️",
    fallback: "linear-gradient(135deg, #5b21b6, #ec4899)"
},
{
    src: "assets/images/gallery/photo8.jpg",
    caption: "No matter where we go, my home will always be beside you.",
    fallback: "linear-gradient(135deg, #7e22ce, #f472b6)"
},
{
    src: "assets/images/gallery/photo9.jpg",
    caption: "Thank you for making ordinary days feel magical.",
    fallback: "linear-gradient(135deg, #4c1d95, #fb7185)"
},
{
    src: "assets/images/gallery/photo10.jpg",
    caption: "22 months down, forever to go. I love you, Bakeet koo. ❤️",
    fallback: "linear-gradient(135deg, #6d28d9, #f9a8d4)"
}
];

/* ---------- DOM References ---------- */
const loader = document.getElementById("loader");
const loaderBarFill = document.getElementById("loader-bar-fill");
const app = document.getElementById("app");
const starCanvas = document.getElementById("star-canvas");
const musicBtn = document.getElementById("music-btn");
const bgMusic = document.getElementById("bg-music");
const enterBtn = document.getElementById("enter-btn");
const floatingHeartsContainer = document.getElementById("floating-hearts");
const memoryModal = document.getElementById("memory-modal");
const photoGrid = document.getElementById("photo-grid");
const photoLightbox = document.getElementById("photo-lightbox");
const openHeartBtn = document.getElementById("open-heart-btn");
const surpriseOverlay = document.getElementById("surprise-overlay");
const closeSurpriseBtn = document.getElementById("close-surprise");
const confettiCanvas = document.getElementById("confetti-canvas");

/* ============================================================
   1. LOADING SCREEN
   Smooth progress bar then fade into main site
   ============================================================ */
function initLoader() {
  let progress = 0;
  const duration = 3200; // total load time in ms
  const interval = 40;
  const step = 100 / (duration / interval);

  const timer = setInterval(() => {
    progress = Math.min(progress + step, 100);
    loaderBarFill.style.width = progress + "%";

    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(() => {
        loader.classList.add("fade-out");
        app.classList.remove("hidden");
        app.style.display = "block";
        document.querySelectorAll("#hero .fade-up").forEach((el) => el.classList.add("visible"));
        initScrollAnimations();
        spawnFloatingHeart();
      }, 400);
    }
  }, interval);
}

/* ============================================================
   2. STAR CANVAS — moving stars + shooting stars
   ============================================================ */
function initStarCanvas() {
  const ctx = starCanvas.getContext("2d");
  let stars = [];
  let shootingStars = [];
  let w, h;

  function resize() {
    w = starCanvas.width = window.innerWidth;
    h = starCanvas.height = window.innerHeight;
  }

  function createStars(count) {
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        radius: Math.random() * 1.5 + 0.3,
        opacity: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2,
        drift: (Math.random() - 0.5) * 0.15
      });
    }
  }

  function spawnShootingStar() {
    if (Math.random() > 0.992) {
      shootingStars.push({
        x: Math.random() * w,
        y: Math.random() * h * 0.4,
        length: Math.random() * 80 + 40,
        speed: Math.random() * 6 + 4,
        opacity: 1,
        angle: Math.PI / 4
      });
    }
  }

  function drawStars(time) {
    ctx.clearRect(0, 0, w, h);

    stars.forEach((s) => {
      const twinkle = Math.sin(time * s.twinkleSpeed + s.twinkleOffset) * 0.3 + 0.7;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${s.opacity * twinkle})`;
      ctx.fill();
      s.x += s.drift;
      if (s.x < 0) s.x = w;
      if (s.x > w) s.x = 0;
    });

    shootingStars = shootingStars.filter((ss) => {
      ss.x += Math.cos(ss.angle) * ss.speed;
      ss.y += Math.sin(ss.angle) * ss.speed;
      ss.opacity -= 0.015;

      if (ss.opacity <= 0) return false;

      const grad = ctx.createLinearGradient(ss.x, ss.y, ss.x - ss.length, ss.y - ss.length);
      grad.addColorStop(0, `rgba(255, 200, 220, ${ss.opacity})`);
      grad.addColorStop(1, "rgba(255, 200, 220, 0)");
      ctx.beginPath();
      ctx.moveTo(ss.x, ss.y);
      ctx.lineTo(ss.x - ss.length * Math.cos(ss.angle), ss.y - ss.length * Math.sin(ss.angle));
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.stroke();
      return true;
    });

    spawnShootingStar();
    requestAnimationFrame(drawStars);
  }

  resize();
  createStars(Math.floor((w * h) / 4000));
  window.addEventListener("resize", () => {
    resize();
    createStars(Math.floor((w * h) / 4000));
  });
  requestAnimationFrame(drawStars);
}

/* ============================================================
   3. SCROLL ANIMATIONS — fade-up on scroll
   ============================================================ */
let scrollObserver = null;

function initScrollAnimations() {
  if (!scrollObserver) {
    scrollObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => entry.target.classList.add("visible"), delay * 150);
            scrollObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
  }

  document.querySelectorAll(".fade-up:not(.visible)").forEach((el) => {
    scrollObserver.observe(el);
  });
}

/* ============================================================
   4. HERO — Enter Our Universe button
   ============================================================ */
function initHero() {
  enterBtn.addEventListener("click", () => {
    document.getElementById("timeline").scrollIntoView({ behavior: "smooth" });
  });
}

/* ============================================================
   5. MUSIC — play/pause with fade in
   ============================================================ */
function initMusic() {
  let fadeInterval = null;

  musicBtn.addEventListener("click", () => {
    if (bgMusic.paused) {
      bgMusic.volume = 0;
      bgMusic.play().catch(() => {
        /* Autoplay blocked — user must click again */
      });
      musicBtn.classList.add("playing");

      clearInterval(fadeInterval);
      fadeInterval = setInterval(() => {
        if (bgMusic.volume < 0.6) {
          bgMusic.volume = Math.min(bgMusic.volume + 0.05, 0.6);
        } else {
          clearInterval(fadeInterval);
        }
      }, 100);
    } else {
      musicBtn.classList.remove("playing");
      clearInterval(fadeInterval);
      fadeInterval = setInterval(() => {
        if (bgMusic.volume > 0) {
          bgMusic.volume = Math.max(bgMusic.volume - 0.05, 0);
        } else {
          bgMusic.pause();
          clearInterval(fadeInterval);
        }
      }, 100);
    }
  });
}

/* ============================================================
   6. INTERACTIVE GALAXY — planet memory cards
   ============================================================ */
function initPlanets() {
  const planets = document.querySelectorAll(".planet");
  const memoryImage = document.getElementById("memory-image");
  const memoryDate = document.getElementById("memory-date");
  const memoryTitle = document.getElementById("memory-title");
  const memoryMessage = document.getElementById("memory-message");

  planets.forEach((planet) => {
    planet.addEventListener("click", () => {
      const index = parseInt(planet.dataset.planet, 10);
      const memory = MEMORIES[index];
      if (!memory) return;

      memoryTitle.textContent = memory.title;
      memoryDate.textContent = memory.date;
      memoryMessage.textContent = memory.message;

      memoryImage.onerror = () => {
        memoryImage.style.display = "none";
        memoryImage.parentElement.style.background = memory.fallback;
      };
      memoryImage.onload = () => {
        memoryImage.style.display = "block";
        memoryImage.parentElement.style.background = "none";
      };
      memoryImage.src = memory.image;

      openModal(memoryModal);
    });
  });
}

/* ============================================================
   7. PHOTO GALLERY — star-style grid + lightbox
   ============================================================ */
function initGallery() {
  PHOTOS.forEach((photo, i) => {
    const item = document.createElement("button");
    item.className = "photo-star fade-up";
    item.dataset.delay = i % 4;
    item.setAttribute("aria-label", photo.caption);

    const img = document.createElement("img");
    img.alt = photo.caption;
    img.src = photo.src;
    img.onerror = () => {
      item.style.background = photo.fallback;
      img.style.display = "none";
    };

    const caption = document.createElement("span");
    caption.className = "photo-caption";
    caption.textContent = photo.caption;

    item.appendChild(img);
    item.appendChild(caption);

    item.addEventListener("click", () => {
      const lightboxImg = document.getElementById("lightbox-image");
      const lightboxCaption = document.getElementById("lightbox-caption");

      lightboxImg.onerror = () => {
        lightboxImg.style.display = "none";
      };
      lightboxImg.onload = () => {
        lightboxImg.style.display = "block";
      };
      lightboxImg.src = photo.src;
      lightboxCaption.textContent = photo.caption;

      openModal(photoLightbox);
    });

    photoGrid.appendChild(item);
  });

  /* Re-observe new gallery items for scroll animation */
  initScrollAnimations();
}

/* ============================================================
   8. MODAL HELPERS
   ============================================================ */
function openModal(modal) {
  modal.hidden = false;
  document.body.style.overflow = "hidden";

  const closeBtn = modal.querySelector(".modal-close");
  const backdrop = modal.querySelector(".modal-backdrop");

  function close() {
    modal.hidden = true;
    document.body.style.overflow = "";
    closeBtn.removeEventListener("click", close);
    backdrop.removeEventListener("click", close);
  }

  closeBtn.addEventListener("click", close);
  backdrop.addEventListener("click", close);
}

/* ============================================================
   9. SURPRISE — confetti + message
   ============================================================ */
function initSurprise() {
  openHeartBtn.addEventListener("click", () => {
    surpriseOverlay.classList.remove("hidden");
    surpriseOverlay.setAttribute("aria-hidden", "false");
    initGalaxy();
    startConfetti();
    const loveLetter = document.getElementById("loveLetter");

setTimeout(() => {

    loveLetter.classList.remove("hidden");

    requestAnimationFrame(() => {
        loveLetter.classList.add("show");
        typeLetter();
    });

}, 6000);

setTimeout(() => {

    document.querySelector(".galaxy-content h1").style.opacity = "0";

    document.querySelector(".galaxy-content p").style.opacity = "0";

}, 15000);

setTimeout(() => {

    loveLetter.style.opacity = "0";

    loveLetter.style.transform = "translateY(-40px)";

}, 30000);

setTimeout(() => {

    loveLetter.style.display = "none";

}, 30500);
  });

  closeSurpriseBtn.addEventListener("click", () => {
    surpriseOverlay.classList.add("hidden");
    surpriseOverlay.setAttribute("aria-hidden", "true");
    stopConfetti();
  });
}

function typeLetter() {

    const text =
`My Dearest Bakeet koo,
Happy 22nd Monthsary ❤️
Salamat bakeet koo nga ada ka ti abay ko through every smile,
        every challenge, and every little moment nga kadwak sika.
       Jay inaldaw nga kadwak sika ket maysa nga favorite memories ko.
       Uray ayan na pangipapanan ti biyag kanya ta, my heart will always find
       its way back to youu bakeet koo.
I love you the moostt Bakeet koo. ❤️`;

    const element = document.getElementById("typedLetter");

    let i = 0;

    function type() {

        if (i < text.length) {

            element.textContent += text.charAt(i);

            i++;

            setTimeout(type, 35);

        }

    }

    type();

}

let confettiAnimId = null;
let confettiParticles = [];

function startConfetti() {
  const ctx = confettiCanvas.getContext("2d");
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;

  const colors = ["#ec4899", "#a78bfa", "#f9a8d4", "#ffffff", "#7c3aed", "#ff6eb4"];

  confettiParticles = Array.from({ length: 150 }, () => ({
    x: Math.random() * confettiCanvas.width,
    y: Math.random() * confettiCanvas.height - confettiCanvas.height,
    w: Math.random() * 10 + 5,
    h: Math.random() * 6 + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 10,
    speedY: Math.random() * 3 + 2,
    speedX: (Math.random() - 0.5) * 2,
    shape: Math.random() > 0.5 ? "rect" : "circle"
  }));

  function draw() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    confettiParticles.forEach((p) => {
      p.y += p.speedY;
      p.x += p.speedX;
      p.rotation += p.rotationSpeed;

      if (p.y > confettiCanvas.height) {
        p.y = -20;
        p.x = Math.random() * confettiCanvas.width;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;

      if (p.shape === "rect") {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    confettiAnimId = requestAnimationFrame(draw);
  }

  draw();
}

function stopConfetti() {
  if (confettiAnimId) {
    cancelAnimationFrame(confettiAnimId);
    confettiAnimId = null;
  }
  const ctx = confettiCanvas.getContext("2d");
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
}

/* ============================================================
   10. FLOATING HEARTS — ambient romance effect
   ============================================================ */
function spawnFloatingHeart() {
  setInterval(() => {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = ["♡", "❤", "♥"][Math.floor(Math.random() * 3)];
    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDuration = Math.random() * 6 + 8 + "s";
    heart.style.fontSize = Math.random() * 0.8 + 0.6 + "rem";
    floatingHeartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 14000);
  }, 2500);
}

/* ============================================================
   INIT — run everything on DOM ready
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initStarCanvas();
  initHero();
  initMusic();
  initPlanets();
  initGallery();
  initSurprise();
});

/* ============================================================
   GALAXY STAR ENGINE
============================================================ */

let galaxyAnimation = null;

function initGalaxy() {

    const canvas = document.getElementById("galaxyCanvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let width;
    let height;

    let stars = [];
    let backgroundStars = [];
    let galaxyMist = [];
    let dust = [];
    let nebulas = [];
    let shootingStars = [];
    let comets = [];
    let energyParticles = [];
    let heartParticles = [];
    
    let zoom = 1;
    let targetZoom = 1;
    setTimeout(() => {
    targetZoom = 1.25;
    }, 1500);

    let rotation = 0;
    let dragRotation = 0;
    let rotationVelocity = 0;

    let isDragging = false;

    let lastMouseX = 0;

    let cameraScale = 0.3;
    let targetScale = 1;

    let tiltX = 0;
    let tiltY = 0;

    let targetTiltX = 0;
    let targetTiltY = 0;
    let pulse = 0;

    let heartMorph = 0;
    let titleOpacity = 0;

    let heartGlow = 0;
    let targetHeartGlow = 0; 

    let cameraX = 0;
    let cameraY = 0;

    let targetX = 0;
    let targetY = 0;

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        createBackgroundStars();
        createGalaxyMist();
        createStars();
        createDust();
        createNebulas();
        createHeart();
    }

   function createStars() {

    stars = [];

    const amount = Math.floor((width * height) / 900);

    const colors = [
        "#FFFFFF",
        "#E8F4FF",
        "#D6E8FF",
        "#FFF8E7",
        "#FFD6FA"
    ];

    for (let i = 0; i < amount; i++) {

       const angle = Math.random() * Math.PI * 2;

        const distance = Math.pow(Math.random(), 0.55) * width * 0.36;

       stars.push({

         angle,

         distance,

         radius:
        distance < width * 0.08
            ? Math.random() * 2.8 + 0.8
            : Math.random() * 1.6 + 0.2,

        alpha: Math.random() * 0.8 + 0.2,

        twinkle: Math.random() * 0.015 + 0.003,

        orbit: Math.random() * 0.0008 + 0.0002,

        depth: Math.random() * 0.8 + 0.2,

        color: colors[Math.floor(Math.random() * colors.length)],

         // Current rendered position
         currentX: 0,
         currentY: 0,

         // Heart destination
         heartX: 0,
         heartY: 0,

        // Animation progress
         morph: 0

});

     const star = stars[stars.length - 1];

     const t = Math.random() * Math.PI * 2;

     const scale = Math.min(width, height) * 0.012;

star.heartX =
    16 * Math.pow(Math.sin(t), 3) * scale;

star.heartY =
    -(
        13 * Math.cos(t)
        - 5 * Math.cos(2 * t)
        - 2 * Math.cos(3 * t)
        - Math.cos(4 * t)
    ) * scale;

    }

}

   function createGalaxyMist() {

    galaxyMist = [];

    for (let i = 0; i < 12; i++) {

        galaxyMist.push({

            angle: Math.random() * Math.PI * 2,

            distance: Math.random() * width * 0.35,

            size: Math.random() * 350 + 250,

            alpha: Math.random() * 0.12 + 0.05,

            speed: Math.random() * 0.0004 + 0.00015,

            color: Math.random() > 0.5
                ? "#ff8fd8"
                : "#b388ff"

        });

    }

}

    function createBackgroundStars() {

    backgroundStars = [];

    const amount = 1200;

    for (let i = 0; i < amount; i++) {

        backgroundStars.push({

            x: Math.random() * width,

            y: Math.random() * height,

            radius: Math.random() * 1.2,

            alpha: Math.random(),

            speed: Math.random() * 0.003 + 0.0005

        });

    }

}
    function createDust() {

    dust = [];

    const amount = Math.floor((width * height) / 6000);

    for (let i = 0; i < amount; i++) {

        dust.push({

            x: Math.random() * width,

            y: Math.random() * height,

            size: Math.random() * 2 + 0.5,

            alpha: Math.random() * 0.4,

            speed: Math.random() * 0.2 + 0.05

        });

    }

}
    function createNebulas() {

    nebulas = [];

    const colors = [
        "180,120,255",
        "255,120,220",
        "120,170,255",
        "170,90,255"
    ];

    for (let i = 0; i < 12; i++) {

        nebulas.push({

            x: Math.random() * width,
            y: Math.random() * height,

            radius: Math.random() * 250 + 180,

            color: colors[Math.floor(Math.random() * colors.length)],

            alpha: Math.random() * 0.12 + 0.05,

            speedX: (Math.random() - 0.5) * 0.15,

            speedY: (Math.random() - 0.5) * 0.15

        });

    }

}
    
    function createShootingStar() {

    shootingStars.push({

        x: Math.random() * width,

        y: Math.random() * height * 0.4,

        length: Math.random() * 120 + 80,

        speed: Math.random() * 12 + 10,

        alpha: 1

     });

    }

    function createComet() {

    comets.push({

        x: -300,

        y: Math.random() * height * 0.6,

        length: Math.random() * 250 + 220,

        speed: Math.random() * 4 + 6,

        alpha: 1,

        size: Math.random() * 3 + 2

    });

}
    function createEnergyParticle() {

    const angle = Math.random() * Math.PI * 2;
    const distance = width * 0.45 + Math.random() * width * 0.15;

    energyParticles.push({

        angle,
        distance,

        speed: Math.random() * 0.8 + 0.4,

        size: Math.random() * 2 + 1,

        alpha: Math.random() * 0.6 + 0.4,

        color: Math.random() > 0.5
            ? "#ff8fd8"
            : "#d7b3ff"

    });

}

   

    function createHeart() {

    heartParticles = [];

    const scale = Math.min(width, height) * 0.012;

    for (let t = 0; t < Math.PI * 2; t += 0.025) {

        const hx =
            16 * Math.pow(Math.sin(t), 3);

        const hy =
            -(13 * Math.cos(t)
            - 5 * Math.cos(2 * t)
            - 2 * Math.cos(3 * t)
            - Math.cos(4 * t));

        heartParticles.push({

            // current position starts randomly
            x: (Math.random() - 0.5) * width,

            y: (Math.random() - 0.5) * height,

            // destination (heart shape)
            targetX: hx * scale,

            targetY: hy * scale,

            radius: Math.random() * 2 + 0.8,

            alpha: Math.random() * 0.5 + 0.5,

            speed: Math.random() * 0.04 + 0.015

        });

    }

}

    function drawDust() {

    dust.forEach(particle => {

        particle.y += particle.speed;

        if (particle.y > height) {

            particle.y = 0;
            particle.x = Math.random() * width;

        }

        ctx.beginPath();

        ctx.fillStyle =
            `rgba(255,255,255,${particle.alpha})`;

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

    });

}

function drawGalaxyCore(cx, cy) {

    const beat = 1 + Math.sin(pulse * 2) * 0.03;

    const gradient = ctx.createRadialGradient(

        cx,
        cy,
        0,

        cx,
        cy,

        width * 0.42 * beat

    );

    gradient.addColorStop(0, "rgba(255,255,255,.95)");
    gradient.addColorStop(0.05, "rgba(255,210,245,.90)");
    gradient.addColorStop(0.12, "rgba(255,120,210,.55)");
    gradient.addColorStop(0.22, "rgba(210,90,255,.28)");
    gradient.addColorStop(0.45, "rgba(120,70,255,.10)");
    gradient.addColorStop(1, "rgba(0,0,0,0)");

    ctx.fillStyle = gradient;

    ctx.fillRect(0,0,width,height);

}

    function drawBloom(cx, cy) {

    ctx.save();

    ctx.globalCompositeOperation = "screen";

    // Main bloom
    const bloom = ctx.createRadialGradient(

        cx,
        cy,
        0,

        cx,
        cy,
        width * 0.55

    );

    bloom.addColorStop(0,"rgba(255,255,255,.16)");
    bloom.addColorStop(.08,"rgba(255,210,245,.14)");
    bloom.addColorStop(.20,"rgba(255,150,220,.10)");
    bloom.addColorStop(.45,"rgba(180,120,255,.05)");
    bloom.addColorStop(1,"rgba(0,0,0,0)");

    ctx.fillStyle = bloom;

    ctx.fillRect(
        0,
        0,
        width,
        height
    );

    ctx.restore();

}

    function drawCoreEnergy(cx, cy) {

    ctx.save();

    ctx.globalCompositeOperation = "screen";

    for (let i = 0; i < 18; i++) {

        const angle =
            rotation * 40 +
            (Math.PI * 2 / 18) * i;

        const length =
            width * 0.10 +
            Math.sin(pulse + i) * 20;

        const x =
            cx +
            Math.cos(angle) * length;

        const y =
            cy +
            Math.sin(angle) * length * 0.55;

        const gradient =
            ctx.createLinearGradient(
                cx,
                cy,
                x,
                y
            );

        gradient.addColorStop(0,
            "rgba(255,255,255,.22)");

        gradient.addColorStop(.35,
            "rgba(255,170,230,.10)");

        gradient.addColorStop(1,
            "rgba(255,170,230,0)");

        ctx.strokeStyle = gradient;

        ctx.lineWidth = 4;

        ctx.beginPath();

        ctx.moveTo(cx, cy);

        ctx.lineTo(x, y);

        ctx.stroke();

    }

    ctx.restore();

}

    function drawGalaxyArms(cx, cy) {

    ctx.save();

    ctx.globalCompositeOperation = "screen";

    for (let i = 0; i < 2; i++) {

        ctx.beginPath();

        const gradient = ctx.createRadialGradient(
            cx,
            cy,
            width * 0.05,
            cx,
            cy,
            width * 0.38
        );

        gradient.addColorStop(0, "rgba(255,255,255,0)");
        gradient.addColorStop(0.20, "rgba(255,170,240,0.08)");
        gradient.addColorStop(0.45, "rgba(180,120,255,0.06)");
        gradient.addColorStop(0.70, "rgba(120,70,255,0.03)");
        gradient.addColorStop(1, "rgba(0,0,0,0)");

        ctx.fillStyle = gradient;

        ctx.ellipse(
            cx,
            cy,
            width * 0.34,
            width * 0.11,
            rotation + i * Math.PI,
            0,
            Math.PI * 2
        );

        ctx.fill();

    }

    ctx.restore();

}

    function drawHeart(cx, cy) {

    const beat = 1 + Math.sin(pulse * 2) * 0.05;

    heartParticles.forEach(p => {

        // Smooth movement toward the heart
        p.x += (p.targetX - p.x) * p.speed;
        p.y += (p.targetY - p.y) * p.speed;

        // Glow
        ctx.beginPath();

      ctx.shadowBlur =
    45 + heartGlow * 80 + Math.sin(pulse) * 15;

ctx.shadowColor = "#ff7ecb";

ctx.globalAlpha =
    0.85 +
    heartGlow * 0.3 +
    Math.sin(pulse) * 0.05;

const gradient = ctx.createRadialGradient(

    cx + p.x * beat,
    cy + p.y * beat,
    0,

    cx + p.x * beat,
    cy + p.y * beat,

    p.radius * 6

);

gradient.addColorStop(0, `rgba(255,255,255,${p.alpha})`);
gradient.addColorStop(0.35, `rgba(255,170,220,${p.alpha})`);
gradient.addColorStop(1, "rgba(255,120,200,0)");

ctx.fillStyle = gradient;

ctx.beginPath();

ctx.arc(

    cx + p.x * beat,
    cy + p.y * beat,

    p.radius * 6,

    0,

    Math.PI * 2

);

ctx.fill();

    });

    const bloom = ctx.createRadialGradient(
    cx,
    cy,
    0,
    cx,
    cy,
    180
);

     bloom.addColorStop(0,"rgba(255,120,210,.18)");
     bloom.addColorStop(.4,"rgba(255,120,210,.08)");
     bloom.addColorStop(1,"rgba(255,120,210,0)");

    ctx.fillStyle = bloom;
    ctx.fillRect(0,0,width,height);

    
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

}

    
    function drawNebulas() {

    nebulas.forEach(nebula => {

        nebula.x += nebula.speedX;
        nebula.y += nebula.speedY;

        if (nebula.x < -nebula.radius) nebula.x = width + nebula.radius;
        if (nebula.x > width + nebula.radius) nebula.x = -nebula.radius;

        if (nebula.y < -nebula.radius) nebula.y = height + nebula.radius;
        if (nebula.y > height + nebula.radius) nebula.y = -nebula.radius;

        const gradient = ctx.createRadialGradient(

            nebula.x,
            nebula.y,
            0,

            nebula.x,
            nebula.y,
            nebula.radius

        );

        gradient.addColorStop(
            0,
            `rgba(${nebula.color},${nebula.alpha})`
        );

        gradient.addColorStop(
            0.5,
            `rgba(${nebula.color},${nebula.alpha * 0.35})`
        );

        gradient.addColorStop(
            1,
            "rgba(0,0,0,0)"
        );

        ctx.fillStyle = gradient;

        ctx.fillRect(

            nebula.x - nebula.radius,
            nebula.y - nebula.radius,

            nebula.radius * 2,
            nebula.radius * 2

        );

    });

}

    function drawBackgroundStars() {

    backgroundStars.forEach(star => {

        star.alpha += star.speed;

        if (star.alpha > 1 || star.alpha < 0.2) {

            star.speed *= -1;

        }

        ctx.beginPath();

        ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;

        ctx.arc(

            star.x,

            star.y,

            star.radius,

            0,

            Math.PI * 2

        );

        ctx.fill();

    });

}

    function drawGalaxyMist(cx, cy) {

    ctx.save();

    ctx.globalCompositeOperation = "screen";

    galaxyMist.forEach(mist => {

        mist.angle += mist.speed;

        const x =
            cx +
            Math.cos(mist.angle) *
            mist.distance;

        const y =
            cy +
            Math.sin(mist.angle) *
            mist.distance *
            0.6;

        const gradient =
            ctx.createRadialGradient(

                x,
                y,
                0,

                x,
                y,

                mist.size

            );

        gradient.addColorStop(
            0,
            mist.color +
            "22"
        );

        gradient.addColorStop(
            0.4,
            mist.color +
            "11"
        );

        gradient.addColorStop(
            1,
            "rgba(0,0,0,0)"
        );

        ctx.fillStyle = gradient;

        ctx.beginPath();

        ctx.arc(

            x,

            y,

            mist.size,

            0,

            Math.PI * 2

        );

        ctx.fill();

    });

    ctx.restore();

}
    function drawStars(cx, cy) {

    stars.forEach(star => {

        star.alpha += star.twinkle;

        if (star.alpha > 1 || star.alpha < 0.25) {

            star.twinkle *= -1;

        }

        star.angle += star.orbit * (1 - heartMorph);

        const armCount = 4;

        const spiral =
            star.distance * 0.02;

        const armStrength =
           Math.sin(star.angle * 2 + rotation * 8);

        const armOffset =
          armStrength * 28;

       const galaxyX =
    cx +
    Math.cos(
        star.angle +
        spiral +
        rotation +
        dragRotation
    ) *
    (star.distance + armOffset);

      const galaxyY =
    cy +
    Math.sin(
        star.angle +
        spiral +
        rotation +
        dragRotation
    ) *
    (star.distance + armOffset) *
    0.55;

       

       const depth = 1 + Math.cos(star.angle + rotation) * 0.18;

const x =
    (galaxyX * (1 - heartMorph) +
    (cx + star.heartX) * heartMorph) +
    tiltY * star.distance * 12 * star.depth;
const y =
    ((galaxyY * (1 - heartMorph) +
    (cy + star.heartY) * heartMorph) * depth) +
    tiltX * star.distance * 12 * star.depth;

        ctx.beginPath();

        ctx.shadowBlur = star.radius * 6;
        ctx.shadowColor = star.color;

        if (star.distance < width * 0.08) {

    ctx.fillStyle = "#ffffff";

} else if (star.distance < width * 0.18) {

    ctx.fillStyle = "#ffd6f7";

} else if (star.distance < width * 0.28) {

    ctx.fillStyle = "#d9b3ff";

} else {

    ctx.fillStyle = star.color;

}

        ctx.globalAlpha =
       star.alpha *
       (0.5 + star.depth * 0.5);

       ctx.arc(

    x,

    y,

    star.radius * (0.8 + star.depth),

    0,

    Math.PI * 2

);

        ctx.fill();

    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

}
    function drawShootingStars(){

    if(Math.random()<0.015){

        createShootingStar();

    }

    shootingStars.forEach((star,index)=>{

        const gradient = ctx.createLinearGradient(

            star.x,
            star.y,

            star.x-star.length,
            star.y-star.length

        );

        gradient.addColorStop(
            0,
            `rgba(255,255,255,${star.alpha})`
        );

        gradient.addColorStop(
            1,
            "rgba(255,255,255,0)"
        );

        ctx.strokeStyle = gradient;

        ctx.lineWidth = 2;

        ctx.beginPath();

        ctx.moveTo(star.x,star.y);

        ctx.lineTo(

            star.x-star.length,
            star.y-star.length

        );

        ctx.stroke();

        star.x += star.speed;

        star.y += star.speed;

        star.alpha -= .01;

        if(

            star.alpha<=0 ||

            star.x>width+200 ||

            star.y>height+200

        ){

            shootingStars.splice(index,1);

        }

    });

}

    
    function drawComets() {

    if (Math.random() < 0.002) {

        createComet();

    }

    comets.forEach((comet, index) => {

        const gradient = ctx.createLinearGradient(

            comet.x,
            comet.y,

            comet.x - comet.length,
            comet.y - comet.length * 0.25

        );

        gradient.addColorStop(0,
            `rgba(255,255,255,${comet.alpha})`);

        gradient.addColorStop(0.2,
            "rgba(180,220,255,0.8)");

        gradient.addColorStop(1,
            "rgba(255,255,255,0)");

        ctx.strokeStyle = gradient;
        ctx.lineWidth = comet.size;

        ctx.beginPath();

        ctx.moveTo(comet.x, comet.y);

        ctx.lineTo(

            comet.x - comet.length,
            comet.y - comet.length * 0.25

        );

        ctx.stroke();

        // Bright comet head
        ctx.beginPath();

        ctx.shadowBlur = 25;
        ctx.shadowColor = "#ffffff";

        ctx.fillStyle = "#ffffff";

        ctx.arc(
            comet.x,
            comet.y,
            comet.size * 1.4,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.shadowBlur = 0;

        comet.x += comet.speed;
        comet.y += comet.speed * 0.25;

        comet.alpha -= 0.0025;

        if (
            comet.alpha <= 0 ||
            comet.x > width + 500
        ) {

            comets.splice(index, 1);

        }

    });

}

    function drawEnergyParticles(cx, cy) {

    if (Math.random() < 0.35) {
        createEnergyParticle();
    }

    energyParticles.forEach((p, index) => {

        p.distance -= p.speed;

        const x =
            cx +
            Math.cos(p.angle) * p.distance;

        const y =
            cy +
            Math.sin(p.angle) * p.distance;

        ctx.beginPath();

        ctx.shadowBlur = 18;
        ctx.shadowColor = p.color;

        ctx.fillStyle = p.color;

        ctx.globalAlpha = p.alpha;

        ctx.arc(
            x,
            y,
            p.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        if (p.distance < 8) {

            energyParticles.splice(index, 1);

        }

    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

}

    function draw() {

    // Clear the previous frame
    ctx.clearRect(0, 0, width, height);
    ctx.save();

    ctx.translate(width / 2, height / 2);

    ctx.scale(cameraScale, cameraScale);

    ctx.translate(-width / 2, -height / 2);
    ctx.translate(width / 2, height / 2);

    ctx.scale(zoom, zoom);

    ctx.translate(-width / 2, -height / 2);

    // Slowly rotate the galaxy
  rotation += 0.0005 * (1 - heartMorph * 0.8);
   dragRotation += rotationVelocity;

   rotationVelocity *= 0.96;

pulse += 0.02;
heartGlow += (targetHeartGlow - heartGlow) * 0.08;
zoom += (targetZoom - zoom) * 0.03;
tiltX += (targetTiltX - tiltX) * 0.08;

tiltY += (targetTiltY - tiltY) * 0.08;
cameraScale += (targetScale - cameraScale) * 0.02;

if (heartMorph < 1) {
    heartMorph += 0.0006;
}
if (heartMorph > 0.85 && titleOpacity < 1) {

    titleOpacity += 0.01;

}
if (heartMorph > 1) {
    heartMorph = 1;
}

cameraX += (targetX - cameraX) * 0.05;
cameraY += (targetY - cameraY) * 0.05;

    // Center of the canvas
    const cx = width / 2 + cameraX;
    const cy = height / 2 + cameraY;
    
    drawBackgroundStars();

    drawGalaxyMist(cx, cy);

    drawNebulas();

    drawGalaxyCore(cx, cy);

    drawBloom(cx, cy);

    drawCoreEnergy(cx, cy);

    drawGalaxyArms(cx, cy);

    drawHeart(cx, cy);

    

    drawDust();

    drawStars(cx, cy);

    drawEnergyParticles(cx, cy);

    drawShootingStars();

    drawComets();

    ctx.restore();
    // Continue animation
    requestAnimationFrame(draw);

}

   window.addEventListener("mousemove", (e) => {

    const mouseX = e.clientX - width / 2;
    const mouseY = e.clientY - height / 2;

    targetTiltX = mouseY * 0.00008;
    targetTiltY = mouseX * 0.00008;

    targetX = mouseX * 0.02;
    targetY = mouseY * 0.02;

    const distance = Math.hypot(mouseX, mouseY);

     targetHeartGlow = Math.max(
     0,
     1 - distance / 400
);

    if (isDragging) {
    const dx = e.clientX - lastMouseX;

     rotationVelocity = dx * 0.0008;

     dragRotation += dx * 0.006;

     lastMouseX = e.clientX;

    }

});

canvas.addEventListener("mousedown", (e)=>{

    isDragging = true;

    lastMouseX = e.clientX;

});

window.addEventListener("mouseup", ()=>{

    isDragging = false;

});

resize();

window.addEventListener("resize", resize);

draw();

}