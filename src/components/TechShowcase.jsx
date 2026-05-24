import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Cpu, Database, Network, Key, Layers } from 'lucide-react';

export default function TechShowcase() {
  const { t, language } = useLanguage();
  const canvasRef = useRef(null);

  // Animated Synapse Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement.clientWidth || 500);
    let height = (canvas.height = 350);

    const nodes = [];
    const nodeCount = 35;

    class NeuralNode {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 3 + 2;
        this.pulse = Math.random() * Math.PI;
        this.pulseSpeed = 0.02 + Math.random() * 0.03;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        this.pulse += this.pulseSpeed;
      }

      draw() {
        const glow = Math.abs(Math.sin(this.pulse));
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6, 182, 212, ${0.4 + glow * 0.6})`;
        ctx.fill();

        // Node Glow Ring
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius * (2 + glow * 1.5), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(99, 102, 241, ${0.1 + glow * 0.25})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }

    for (let i = 0; i < nodeCount; i++) {
      nodes.push(new NeuralNode());
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Cyber Grid Backing Inside Canvas
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.lineWidth = 0.5;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw Connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            const alpha = (1 - dist / 100) * 0.25;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Update and Draw Nodes
      nodes.forEach((n) => {
        n.update();
        n.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = 350;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const getTechIcon = (idx) => {
    switch (idx) {
      case 0: return <Database className="w-5 h-5 text-cyan-400" />;
      case 1: return <Network className="w-5 h-5 text-indigo-400" />;
      case 2: return <Layers className="w-5 h-5 text-violet-400" />;
      case 3: return <Key className="w-5 h-5 text-emerald-400" />;
      default: return <Cpu className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="architecture" className="relative py-24 px-4 sm:px-6 md:px-8 border-b border-white/5 bg-black/10">
      {/* Background radial overlays */}
      <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-indigo-600/15 glow-orb" />
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-cyan-500/15 glow-orb" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] text-cyan-400 font-mono tracking-[0.25em] uppercase font-bold px-3 py-1 rounded-full bg-cyan-500/5 border border-cyan-500/10 inline-block mb-3"
          >
            {t.tech.tag}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            {t.tech.heading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto leading-relaxed"
          >
            {t.tech.subheading}
          </motion.p>
        </div>

        {/* Lab Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Side: Animated Interactive Canvas Neural Net Box */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-panel border border-white/10 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)] hologram-scanner relative"
            >
              {/* Sci-Fi Canvas Wrap */}
              <div className="p-4 border-b border-white/5 flex items-center justify-between text-[10px] text-cyan-400 font-mono bg-black/30">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                  <span>NEURAL EMBEDDINGS ACTIVE [NODE_COUNT: 35]</span>
                </div>
                <span>FPS: 60.0</span>
              </div>

              {/* HTML5 Active Canvas */}
              <div className="relative w-full h-[350px] bg-black/40">
                <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
                
                {/* Overlay Text Overlay Graph Details */}
                <div className="absolute bottom-4 left-4 z-10 flex flex-col font-mono text-[9px] text-gray-500/80 leading-relaxed gap-1">
                  <span>MODEL: SOVEREIGN-PARASATTY-BETA</span>
                  <span>ACCELERATION: GPU_CORE_ENABLED</span>
                  <span>LATENCY RESPONSE: 42ms</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Architecture Pipeline Modules Details */}
          <div className="lg:col-span-6 space-y-4">
            {t.tech.nodes.map((node, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="glass-panel border border-white/5 hover:border-white/15 hover:bg-white/5 rounded-2xl p-5 flex items-start gap-4 transition-all duration-300 group cursor-pointer"
              >
                {/* Tech icon wrapped */}
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 flex-shrink-0 group-hover:bg-indigo-600/10 group-hover:border-indigo-500/30 transition-all duration-300">
                  {getTechIcon(idx)}
                </div>

                <div className="flex-1">
                  <h3 className="text-sm sm:text-base font-bold text-white mb-1 tracking-tight group-hover:text-cyan-300 transition-colors duration-300">
                    {node.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {node.desc}
                  </p>
                </div>

                {/* Tech node number indicator */}
                <span className="text-[10px] text-gray-600 font-mono font-semibold self-start mt-0.5">
                  [NODE-0{idx + 1}]
                </span>
              </motion.div>
            ))}
          </div>

        </div>

        {/* Technologies Grid Label highlights */}
        <div className="mt-16 border-t border-dashed border-white/10 pt-8 grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
          {[
            "Large Language Models",
            "AI Text Processing",
            "Deep Learning",
            "Multilingual NLP",
            "Smart AI Optimization"
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="px-4 py-3 rounded-xl bg-white/5 border border-white/5 font-mono text-[10px] sm:text-xs text-cyan-400/90 font-bold uppercase tracking-wider"
            >
              {item}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
