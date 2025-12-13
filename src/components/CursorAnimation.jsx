import React, { useEffect, useRef } from 'react';

const CursorAnimation = () => {
  const canvasRef = useRef(null);
  const particles = useRef([]);
  const mouse = useRef({ x: 0, y: 0 });
  const lastMouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const handleMouseMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      
      // Calculate distance moved
      const dist = Math.hypot(
        mouse.current.x - lastMouse.current.x, 
        mouse.current.y - lastMouse.current.y
      );

      // Only spawn particles if moved enough
      if (dist > 3) {
        addParticles(mouse.current.x, mouse.current.y);
        lastMouse.current = { ...mouse.current };
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    const addParticles = (x, y) => {
      // Add a pop of confetti
      const count = 2; // Number of particles per move step
      for (let i = 0; i < count; i++) {
        particles.current.push({
          x: x,
          y: y,
          size: Math.random() * 8 + 4, // 4-12px size
          width: Math.random() * 4 + 2, // width
          height: Math.random() * 10 + 5, // height
          angle: Math.random() * 360,
          rotationSpeed: (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 2, // random horizontal drift
          vy: (Math.random() - 0.5) * 2, // random vertical drift
          life: 1, // Opacity start
          decay: Math.random() * 0.02 + 0.01, // Fade out speed
          color: `hsl(${Math.random() * 40 + 220}, 90%, 60%)` // Blue to Purple range (220-260)
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw particles
      particles.current.forEach((p, index) => {
        p.life -= p.decay;
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.rotationSpeed;

        if (p.life <= 0) {
          particles.current.splice(index, 1);
          return;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.angle * Math.PI) / 180);
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        // Draw confetti rectangle
        ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
        ctx.restore();
      });

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  );
};

export default CursorAnimation;
