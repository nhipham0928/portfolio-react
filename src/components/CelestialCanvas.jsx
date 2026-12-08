import { useEffect, useRef } from 'react';

// Đổi thành "snowflake" nếu muốn bông tuyết rơi ở chế độ sáng
const LIGHT_EFFECT = 'petal';

export default function CelestialCanvas({ isLightMode }) {
  const canvasRef = useRef(null);
  const modeRef = useRef(isLightMode);

  useEffect(() => {
    modeRef.current = isLightMode;
  }, [isLightMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animationId;
    let startTimer;

    let stars = [];
    let crossStars = [];
    let shootingStars = [];
    let lightParticles = [];

    function initStarfield() {
      stars = [];
      crossStars = [];
      const starCount = Math.floor((width * height) / 7500);
      const starColors = ['#E2E8F0', '#CBD5E1', '#F6D68E', '#94A3B8'];

      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.1 + 0.3,
          alpha: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.02 + 0.005,
          color: starColors[Math.floor(Math.random() * starColors.length)],
        });
      }

      const crossCount = Math.max(4, Math.floor(width / 220));
      for (let i = 0; i < crossCount; i++) {
        crossStars.push({
          x: Math.random() * width,
          y: Math.random() * (height * 0.8),
          size: Math.random() * 5 + 5,
          alpha: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.015 + 0.005,
          color: '#E5BE6C',
        });
      }
    }

    function initLightParticles() {
      lightParticles = [];
      const particleCount = Math.max(30, Math.floor(width / 35));
      for (let i = 0; i < particleCount; i++) {
        lightParticles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 6 + 6,
          speedY: Math.random() * 1.2 + 0.8,
          speedX: Math.random() * 0.8 + 0.4,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: Math.random() * 0.03 + 0.015,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.03,
          opacity: Math.random() * 0.35 + 0.35,
        });
      }
    }

    function resizeCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initStarfield();
      initLightParticles();
    }

    function drawCrossStar(x, y, size, alpha, color) {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

      const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 1.2);
      glow.addColorStop(0, color);
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, size * 1.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.quadraticCurveTo(0, 0, size * 0.16, 0);
      ctx.quadraticCurveTo(0, 0, 0, size);
      ctx.quadraticCurveTo(0, 0, -size * 0.16, 0);
      ctx.quadraticCurveTo(0, 0, 0, -size);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-size * 0.7, 0);
      ctx.quadraticCurveTo(0, 0, 0, size * 0.12);
      ctx.quadraticCurveTo(0, 0, size * 0.7, 0);
      ctx.quadraticCurveTo(0, 0, 0, -size * 0.12);
      ctx.quadraticCurveTo(0, 0, -size * 0.7, 0);
      ctx.fill();

      ctx.restore();
    }

    function drawPetal(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.scale(1, Math.sin(p.wobble));
      ctx.globalAlpha = p.opacity;

      const grad = ctx.createLinearGradient(-p.size, -p.size, p.size, p.size);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
      grad.addColorStop(0.6, 'rgba(165, 216, 245, 0.75)');
      grad.addColorStop(1, 'rgba(110, 185, 235, 0.6)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.quadraticCurveTo(p.size * 0.9, -p.size * 0.3, 0, p.size);
      ctx.quadraticCurveTo(-p.size * 0.9, -p.size * 0.3, 0, -p.size);
      ctx.fill();
      ctx.restore();
    }

    function drawSnowflake(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = p.opacity;

      const radGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 0.65);
      radGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      radGrad.addColorStop(0.4, 'rgba(186, 230, 253, 0.75)');
      radGrad.addColorStop(1, 'rgba(186, 230, 253, 0)');

      ctx.fillStyle = radGrad;
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function renderSky() {
      ctx.clearRect(0, 0, width, height);

      if (modeRef.current) {
        for (const p of lightParticles) {
          p.y += p.speedY;
          p.x += Math.sin(p.wobble) * 1.1 + p.speedX;
          p.wobble += p.wobbleSpeed;
          p.rotation += p.rotationSpeed;

          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x > width + 20) {
            p.x = -20;
          }

          if (LIGHT_EFFECT === 'snowflake') {
            drawSnowflake(p);
          } else {
            drawPetal(p);
          }
        }
      } else {
        for (const star of stars) {
          star.alpha += star.speed;
          const currentAlpha = 0.08 + 0.28 * Math.abs(Math.sin(star.alpha));
          ctx.fillStyle = star.color;
          ctx.globalAlpha = currentAlpha;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        for (const cs of crossStars) {
          cs.alpha += cs.speed;
          const currentAlpha = 0.12 + 0.22 * Math.abs(Math.sin(cs.alpha));
          drawCrossStar(cs.x, cs.y, cs.size, currentAlpha, cs.color);
        }

        if (Math.random() < 0.007 && shootingStars.length < 2) {
          shootingStars.push({
            x: Math.random() * width,
            y: Math.random() * (height * 0.35),
            length: Math.random() * 80 + 60,
            speed: Math.random() * 9 + 7,
            angle: Math.PI / 4,
            opacity: 1,
            decay: 0.015,
          });
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const ss = shootingStars[i];
          ctx.save();
          ctx.globalAlpha = ss.opacity;
          const endX = ss.x - Math.cos(ss.angle) * ss.length;
          const endY = ss.y - Math.sin(ss.angle) * ss.length;

          const trail = ctx.createLinearGradient(ss.x, ss.y, endX, endY);
          trail.addColorStop(0, '#FFFFFF');
          trail.addColorStop(0.3, '#F6D68E');
          trail.addColorStop(1, 'transparent');

          ctx.strokeStyle = trail;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(ss.x, ss.y);
          ctx.lineTo(endX, endY);
          ctx.stroke();
          ctx.restore();

          ss.x += Math.cos(ss.angle) * ss.speed;
          ss.y += Math.sin(ss.angle) * ss.speed;
          ss.opacity -= ss.decay;

          if (ss.opacity <= 0 || ss.x > width + 100 || ss.y > height + 100) {
            shootingStars.splice(i, 1);
          }
        }
      }

      animationId = requestAnimationFrame(renderSky);
    }

    initStarfield();
    initLightParticles();
    window.addEventListener('resize', resizeCanvas);

    // Trì hoãn nhẹ 600ms để tối ưu điểm TBT Lighthouse
    startTimer = setTimeout(() => {
      renderSky();
    }, 600);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      clearTimeout(startTimer);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return <canvas id="celestial-canvas" ref={canvasRef} />;
}