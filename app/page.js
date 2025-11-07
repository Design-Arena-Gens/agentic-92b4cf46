'use client';

import { useState, useEffect, useRef } from 'react';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [videoGenerated, setVideoGenerated] = useState(false);
  const canvasRef = useRef(null);

  const generateVideo = () => {
    setLoading(true);
    setVideoGenerated(false);

    setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      canvas.width = 800;
      canvas.height = 450;

      let frame = 0;
      const totalFrames = 120;
      let dogX = -100;
      let dogY = 250;
      let legAngle = 0;

      const animate = () => {
        if (frame >= totalFrames) {
          setLoading(false);
          setVideoGenerated(true);
          return;
        }

        // Clear canvas
        ctx.fillStyle = '#87CEEB';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw ground
        ctx.fillStyle = '#808080';
        ctx.fillRect(0, 300, canvas.width, 150);

        // Draw road lines
        ctx.strokeStyle = '#FFFF00';
        ctx.lineWidth = 4;
        ctx.setLineDash([20, 15]);
        ctx.beginPath();
        ctx.moveTo(0, 325);
        ctx.lineTo(canvas.width, 325);
        ctx.stroke();

        // Draw buildings
        ctx.fillStyle = '#666666';
        ctx.fillRect(50, 150, 80, 150);
        ctx.fillRect(200, 180, 70, 120);
        ctx.fillRect(350, 160, 90, 140);
        ctx.fillRect(550, 170, 75, 130);
        ctx.fillRect(700, 155, 85, 145);

        // Windows
        ctx.fillStyle = '#FFFF99';
        for (let i = 0; i < 3; i++) {
          for (let j = 0; j < 5; j++) {
            ctx.fillRect(60 + i * 20, 160 + j * 25, 12, 15);
          }
        }

        // Update dog position
        dogX += 8;
        legAngle = Math.sin(frame * 0.3) * 0.3;

        // Draw dog
        ctx.save();
        ctx.translate(dogX, dogY);

        // Body
        ctx.fillStyle = '#8B4513';
        ctx.beginPath();
        ctx.ellipse(0, 0, 50, 30, 0, 0, Math.PI * 2);
        ctx.fill();

        // Head
        ctx.beginPath();
        ctx.ellipse(45, -10, 25, 22, 0, 0, Math.PI * 2);
        ctx.fill();

        // Ears
        ctx.beginPath();
        ctx.ellipse(35, -25, 8, 15, -0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(55, -25, 8, 15, 0.3, 0, Math.PI * 2);
        ctx.fill();

        // Snout
        ctx.fillStyle = '#A0522D';
        ctx.beginPath();
        ctx.ellipse(60, -5, 12, 10, 0, 0, Math.PI * 2);
        ctx.fill();

        // Nose
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(68, -5, 4, 0, Math.PI * 2);
        ctx.fill();

        // Eye
        ctx.beginPath();
        ctx.arc(50, -15, 3, 0, Math.PI * 2);
        ctx.fill();

        // Tail
        ctx.strokeStyle = '#8B4513';
        ctx.lineWidth = 8;
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(-45, -5);
        ctx.quadraticCurveTo(-60, -15 + Math.sin(frame * 0.4) * 10, -70, -25 + Math.sin(frame * 0.4) * 15);
        ctx.stroke();

        // Legs
        ctx.strokeStyle = '#8B4513';
        ctx.lineWidth = 6;

        // Front legs
        ctx.beginPath();
        ctx.moveTo(25, 25);
        ctx.lineTo(25 + Math.sin(legAngle) * 10, 50);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(35, 25);
        ctx.lineTo(35 - Math.sin(legAngle) * 10, 50);
        ctx.stroke();

        // Back legs
        ctx.beginPath();
        ctx.moveTo(-20, 25);
        ctx.lineTo(-20 - Math.sin(legAngle) * 10, 50);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(-30, 25);
        ctx.lineTo(-30 + Math.sin(legAngle) * 10, 50);
        ctx.stroke();

        ctx.restore();

        frame++;
        requestAnimationFrame(animate);
      };

      animate();
    }, 500);
  };

  useEffect(() => {
    generateVideo();
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        maxWidth: '900px',
        width: '100%'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          marginBottom: '10px',
          color: '#333',
          textAlign: 'center'
        }}>
          🐕 كلب يجري في الشارع
        </h1>

        <p style={{
          textAlign: 'center',
          color: '#666',
          marginBottom: '30px',
          fontSize: '1.1rem'
        }}>
          Dog Running in the Street
        </p>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '20px'
        }}>
          <canvas
            ref={canvasRef}
            style={{
              border: '3px solid #667eea',
              borderRadius: '10px',
              maxWidth: '100%',
              height: 'auto',
              background: '#87CEEB'
            }}
          />
        </div>

        {loading && (
          <div style={{
            textAlign: 'center',
            color: '#667eea',
            fontSize: '1.2rem',
            marginTop: '20px'
          }}>
            <div style={{
              display: 'inline-block',
              width: '40px',
              height: '40px',
              border: '4px solid #667eea',
              borderTopColor: 'transparent',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              marginBottom: '10px'
            }}></div>
            <p>جاري إنشاء الفيديو... Generating video...</p>
          </div>
        )}

        {videoGenerated && (
          <div style={{
            textAlign: 'center',
            marginTop: '20px'
          }}>
            <div style={{
              background: '#4CAF50',
              color: 'white',
              padding: '15px 30px',
              borderRadius: '10px',
              fontSize: '1.1rem',
              display: 'inline-block'
            }}>
              ✓ تم إنشاء الفيديو بنجاح! Video generated successfully!
            </div>
          </div>
        )}

        <div style={{
          textAlign: 'center',
          marginTop: '30px'
        }}>
          <button
            onClick={generateVideo}
            disabled={loading}
            style={{
              background: loading ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              padding: '15px 40px',
              fontSize: '1.1rem',
              borderRadius: '30px',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontWeight: 'bold',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
              transition: 'transform 0.2s',
            }}
            onMouseOver={(e) => {
              if (!loading) e.target.style.transform = 'scale(1.05)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'scale(1)';
            }}
          >
            {loading ? 'جاري الإنشاء... Generating...' : 'إعادة إنشاء الفيديو Regenerate Video'}
          </button>
        </div>
      </div>

      <style jsx global>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
