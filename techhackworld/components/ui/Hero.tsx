"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const Hero = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const nodes: Array<{ x: number; y: number; vx: number; vy: number }> = [];
    const nodeCount = 50;

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      });
    }

    const animate = () => {
      ctx.fillStyle = "rgba(11, 16, 32, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      nodes.forEach((node, i) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        ctx.beginPath();
        ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = "#00B4FF";
        ctx.fill();

        nodes.forEach((otherNode, j) => {
          if (i === j) return;
          const dx = node.x - otherNode.x;
          const dy = node.y - otherNode.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(otherNode.x, otherNode.y);
            ctx.strokeStyle = `rgba(0, 180, 255, ${1 - distance / 100})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary pt-20">
      {/* Animated Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-30"
      />

      {/* Gradient Overlays */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-accent-cyan rounded-full opacity-10 blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-purple rounded-full opacity-10 blur-3xl animate-pulse-slow" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="text-center lg:text-left">
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-gradient-cyber/10 border border-accent-cyan/30 rounded-full text-accent-cyan text-sm font-semibold">
                🚀 Launch Your Cybersecurity Career
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Learn real-world{" "}
              <span className="gradient-text">cybersecurity</span> — courses,
              labs & live SOC training
            </h1>

            <p className="text-lg sm:text-xl text-muted mb-8 max-w-2xl">
              Hands-on curriculum, lab environments, and mentor-led classes for
              Junior to Mid-level security careers.
            </p>

            {/* Feature Bullets */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                "Live SOC labs",
                "CTF challenges",
                "Industry mentors",
                "Corporate upskilling",
              ].map((feature) => (
                <div key={feature} className="flex items-center space-x-2">
                  <svg
                    className="w-5 h-5 text-success flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-white font-medium">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/auth/signup">
                <button className="bg-gradient-cyber text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-accent-cyan/40 transition-all duration-300 transform hover:scale-105">
                  Start Free Trial
                </button>
              </Link>
              <Link href="/courses">
                <button className="bg-surface border-2 border-accent-cyan text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent-cyan/10 transition-all duration-300">
                  View Courses
                </button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-accent-cyan/10">
              <div>
                <div className="text-3xl font-bold text-white mb-1">10K+</div>
                <div className="text-sm text-muted">Students</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">50+</div>
                <div className="text-sm text-muted">Courses</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">95%</div>
                <div className="text-sm text-muted">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Right: Illustration */}
          <div className="hidden lg:block relative">
            <div className="relative w-full h-[600px]">
              {/* Shield Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="w-64 h-64 bg-gradient-cyber rounded-full opacity-20 blur-3xl animate-pulse-slow" />
                  <svg
                    className="absolute inset-0 w-64 h-64 text-accent-cyan animate-float"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={0.5}
                      d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                    />
                  </svg>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute top-10 left-10 bg-surface border border-accent-cyan/30 rounded-lg p-4 animate-float">
                <div className="text-accent-cyan text-sm font-mono">
                  $ nmap -sV target
                </div>
              </div>

              <div className="absolute bottom-20 right-10 bg-surface border border-accent-purple/30 rounded-lg p-4 animate-float" style={{ animationDelay: "1s" }}>
                <div className="text-accent-purple text-sm font-mono">
                  Threat Detected
                </div>
              </div>

              <div className="absolute top-40 right-20 bg-surface border border-success/30 rounded-lg p-4 animate-float" style={{ animationDelay: "2s" }}>
                <div className="text-success text-sm font-mono">
                  ✓ Secure
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
