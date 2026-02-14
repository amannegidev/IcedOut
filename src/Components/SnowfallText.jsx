import React, { useState, useEffect, useRef } from "react";

const TEXT = 'ICED OUT';

function getRandom(min, max) {
  return Math.random() * (max - min) + min;
}

const SnowfallText = () => {
  const canvasRef = useRef(null);
  const textCanvasRef = useRef(null);
  const snowflakes = useRef([]);
  const textPixels = useRef([]);
  const animationRef = useRef();
  const stoppedRef = useRef(false);
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) {
      stoppedRef.current = false;
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      return;
    }
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const textCanvas = textCanvasRef.current;
    const textCtx = textCanvas.getContext('2d');
    
    // Responsive scaling
    const updateSize = () => {
      const width = window.innerWidth;
      let height = 400;
      let fontSize = 160;

      if (width < 600) {
        fontSize = 70;
        height = 250;
      } else if (width < 1024) {
        fontSize = 120;
        height = 350;
      }

      canvas.width = width;
      canvas.height = height;
      textCanvas.width = width;
      textCanvas.height = height;

      textCtx.clearRect(0, 0, width, height);
      textCtx.font = `900 ${fontSize}px Inter, Arial Black, sans-serif`;
      textCtx.textAlign = 'center';
      textCtx.textBaseline = 'middle';
      textCtx.fillText(TEXT, width / 2, height / 2);

      const imageData = textCtx.getImageData(0, 0, width, height);
      let step = width < 600 ? 2 : 3;
      let pixels = [];
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const idx = (y * width + x) * 4;
          if (imageData.data[idx + 3] > 128) {
            pixels.push({ x, y });
          }
        }
      }
      textPixels.current = pixels;

      const pixelTargets = [...textPixels.current];
      snowflakes.current = Array.from({ length: pixelTargets.length }, () => {
        const idx = Math.floor(Math.random() * pixelTargets.length);
        const target = pixelTargets.splice(idx, 1)[0];
        return {
          x: getRandom(0, width),
          y: getRandom(-height, 0),
          radius: getRandom(0.8, 1.6),
          target,
          stuck: false,
          phase: Math.random() * Math.PI * 2
        };
      });
    };

    updateSize();
    window.addEventListener('resize', updateSize);

    function animate() {
      if (stoppedRef.current) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      let allStuck = true;
      snowflakes.current.forEach((flake) => {
        if (!flake.stuck) {
          allStuck = false;
          // Easing physics
          const dx = flake.target.x - flake.x;
          const dy = flake.target.y - flake.y;
          flake.x += dx * 0.05;
          flake.y += dy * 0.05;
          
          if (Math.abs(dx) < 0.4 && Math.abs(dy) < 0.4) {
            flake.x = flake.target.x;
            flake.y = flake.target.y;
            flake.stuck = true;
          }
        }

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        
        // Color transition
        ctx.fillStyle = flake.stuck ? '#ffffff' : '#4fd1c5';
        
        if (flake.stuck) {
           ctx.shadowBlur = 6;
           ctx.shadowColor = 'rgba(255,255,255,0.4)';
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      if (allStuck) {
        stoppedRef.current = true;
        return;
      }
      animationRef.current = requestAnimationFrame(animate);
    }
    
    animate();
    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', updateSize);
    };
  }, [inView]);

  return (
    <div ref={sectionRef} className="w-full bg-[#050505] py-32 flex flex-col items-center justify-center overflow-hidden border-y border-white/5 relative">
      {/* Decorative HUD background elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
      
        {/* Subtle grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="relative w-full max-w-7xl px-4 flex flex-col items-center">
       
        <canvas ref={canvasRef} className="block w-full h-auto cursor-crosshair relative z-10" />
        <canvas ref={textCanvasRef} style={{ display: 'none' }} />

       
      </div>
      
      <style>{`
        .vertical-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
        }
      `}</style>
    </div>
  );
};

export default SnowfallText;