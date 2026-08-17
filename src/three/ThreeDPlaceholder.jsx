import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const ThreeDPlaceholder = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let particles = [];
    const particleCount = 75;

    // Handle resizing
    const resizeCanvas = () => {
      const rect = containerRef.current.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Mouse coords
    let mouse = { x: null, y: null, targetX: null, targetY: null };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.targetX = null;
      mouse.targetY = null;
    };

    const container = containerRef.current;
    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    // Particle class
    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 100; // start below
        this.size = Math.random() * 2 + 1;
        this.speedY = -(Math.random() * 0.8 + 0.3);
        this.speedX = Math.random() * 0.4 - 0.2;
        this.alpha = Math.random() * 0.5 + 0.1;
        this.maxLife = Math.random() * 300 + 200;
        this.life = this.maxLife;
        // Teal or Beige
        this.color = Math.random() > 0.5 ? '#14b8a6' : '#c5a880';
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;

        // Swirl around mouse
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            const force = (180 - dist) / 180;
            this.x += (dx / dist) * force * 1.5;
            this.y += (dy / dist) * force * 1.5;
          }
        }

        this.life--;
        this.alpha = (this.life / this.maxLife) * 0.6;

        if (this.life <= 0 || this.x < 0 || this.x > canvas.width || this.y < 0) {
          this.reset();
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Init particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
      // distribute life so they don't spawn all at once
      particles[i].life = Math.random() * particles[i].maxLife;
    }

    // Loop
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Smooth mouse coordination
      if (mouse.targetX !== null && mouse.targetY !== null) {
        if (mouse.x === null) {
          mouse.x = mouse.targetX;
          mouse.y = mouse.targetY;
        } else {
          mouse.x += (mouse.targetX - mouse.x) * 0.1;
          mouse.y += (mouse.targetY - mouse.y) * 0.1;
        }
      } else {
        mouse.x = null;
        mouse.y = null;
      }

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative w-full h-[500px] md:h-[650px] bg-[#0b2b2f] border border-[#c5a880]/15 overflow-hidden flex flex-col justify-between p-8 md:p-16 text-white"
    >
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Grid lines in back */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(20,184,166,0.12),transparent)] z-0" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] z-0" />

      {/* Top Tagline */}
      <div className="z-10 self-start">
        <p className="text-[#c5a880] text-xs uppercase tracking-[0.3em] font-sans">Phase 1 • Concept Preview</p>
        <h3 className="font-serif text-3xl md:text-4xl tracking-wider text-[#faf8f5] mt-2 max-w-lg leading-tight">
          THE SENSORY ATMOSPHERE
        </h3>
      </div>

      {/* Center interact visual */}
      <div className="z-10 flex flex-col items-center justify-center text-center my-auto pointer-events-none">
        {/* Glowing aura bubble */}
        <motion.div
          className="w-48 h-48 md:w-64 md:h-64 rounded-full border border-[#c5a880]/30 flex flex-col items-center justify-center relative bg-gradient-to-tr from-[#0b2b2f] via-[#114b51]/20 to-[#c5a880]/10"
          animate={{
            scale: hovered ? 1.05 : 1,
            borderColor: hovered ? 'rgba(20, 184, 166, 0.4)' : 'rgba(197, 168, 128, 0.3)',
            boxShadow: hovered
              ? '0 0 40px rgba(20, 184, 166, 0.2)'
              : '0 0 20px rgba(197, 168, 128, 0.05)',
          }}
          transition={{ duration: 0.6 }}
        >
          {/* Inner concentric ring */}
          <div className="absolute inset-4 rounded-full border border-dashed border-[#faf8f5]/10 animate-[spin_40s_linear_infinite]" />
          
          <span className="font-serif text-xs md:text-sm tracking-[0.4em] uppercase text-[#c5a880] mb-1">Interactive</span>
          <span className="font-serif text-xl tracking-widest text-[#faf8f5] font-light">3D SCENT BOTTLE</span>
          <span className="text-[10px] uppercase font-sans text-white/50 tracking-widest mt-2">Deploying in Phase 2</span>
        </motion.div>
      </div>

      {/* Bottom Info text */}
      <div className="z-10 self-end max-w-xl text-right">
        <p className="text-sm font-sans font-light text-white/70 leading-relaxed">
          Move your cursor across this space to trigger olfactory wave formations. Phase 2 will introduce our fully interactive, high-fidelity WebGL 3D perfume bottle viewer.
        </p>
      </div>
    </div>
  );
};

export default ThreeDPlaceholder;
