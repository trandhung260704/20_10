import './App.css';
import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

const HEART_MESSAGES = [
  'Chúc mừng 20/10!',
  'Xinh đẹp nhất!',
  'Hạnh phúc trọn vẹn!',
  'Luôn tỏa sáng!',
  'Rạng rỡ như hoa!',
  'Được yêu thương!',
  'Mạnh mẽ & dịu dàng!',
  'Thành công & hạnh phúc!',
  'Bình an & may mắn!',
  'Tự tin & tỏa sáng!',
  'Happy 20/10!',
  'Tuyệt vời nhất!',
  'Đẹp như thiên thần!',
  'Luôn mỉm cười!',
  'Tràn đầy năng lượng!',
  'Thành công vượt trội!',
  'Hạnh phúc viên mãn!',
  'Tỏa sáng rực rỡ!',
  'Được trân trọng!',
  'Luôn bình an!'
];

function MagicalGarden() {
  return (
    <div className="magical-garden">
      <div className="night"></div>
      <div className="flowers">
        <div className="flower flower--1">
          <div className="flower__leafs flower__leafs--1">
            <div className="flower__leaf flower__leaf--1"></div>
            <div className="flower__leaf flower__leaf--2"></div>
            <div className="flower__leaf flower__leaf--3"></div>
            <div className="flower__leaf flower__leaf--4"></div>
            <div className="flower__white-circle"></div>
            <div className="flower__light flower__light--1"></div>
            <div className="flower__light flower__light--2"></div>
            <div className="flower__light flower__light--3"></div>
            <div className="flower__light flower__light--4"></div>
            <div className="flower__light flower__light--5"></div>
            <div className="flower__light flower__light--6"></div>
            <div className="flower__light flower__light--7"></div>
            <div className="flower__light flower__light--8"></div>
          </div>
          <div className="flower__line">
            <div className="flower__line__leaf flower__line__leaf--1"></div>
            <div className="flower__line__leaf flower__line__leaf--2"></div>
            <div className="flower__line__leaf flower__line__leaf--3"></div>
            <div className="flower__line__leaf flower__line__leaf--4"></div>
            <div className="flower__line__leaf flower__line__leaf--5"></div>
            <div className="flower__line__leaf flower__line__leaf--6"></div>
          </div>
        </div>

        <div className="flower flower--2">
          <div className="flower__leafs flower__leafs--2">
            <div className="flower__leaf flower__leaf--1"></div>
            <div className="flower__leaf flower__leaf--2"></div>
            <div className="flower__leaf flower__leaf--3"></div>
            <div className="flower__leaf flower__leaf--4"></div>
            <div className="flower__white-circle"></div>
            <div className="flower__light flower__light--1"></div>
            <div className="flower__light flower__light--2"></div>
            <div className="flower__light flower__light--3"></div>
            <div className="flower__light flower__light--4"></div>
            <div className="flower__light flower__light--5"></div>
            <div className="flower__light flower__light--6"></div>
            <div className="flower__light flower__light--7"></div>
            <div className="flower__light flower__light--8"></div>
          </div>
          <div className="flower__line">
            <div className="flower__line__leaf flower__line__leaf--1"></div>
            <div className="flower__line__leaf flower__line__leaf--2"></div>
            <div className="flower__line__leaf flower__line__leaf--3"></div>
            <div className="flower__line__leaf flower__line__leaf--4"></div>
          </div>
        </div>

        <div className="flower flower--3">
          <div className="flower__leafs flower__leafs--3">
            <div className="flower__leaf flower__leaf--1"></div>
            <div className="flower__leaf flower__leaf--2"></div>
            <div className="flower__leaf flower__leaf--3"></div>
            <div className="flower__leaf flower__leaf--4"></div>
            <div className="flower__white-circle"></div>
            <div className="flower__light flower__light--1"></div>
            <div className="flower__light flower__light--2"></div>
            <div className="flower__light flower__light--3"></div>
            <div className="flower__light flower__light--4"></div>
            <div className="flower__light flower__light--5"></div>
            <div className="flower__light flower__light--6"></div>
            <div className="flower__light flower__light--7"></div>
            <div className="flower__light flower__light--8"></div>
          </div>
          <div className="flower__line">
            <div className="flower__line__leaf flower__line__leaf--1"></div>
            <div className="flower__line__leaf flower__line__leaf--2"></div>
            <div className="flower__line__leaf flower__line__leaf--3"></div>
            <div className="flower__line__leaf flower__line__leaf--4"></div>
          </div>
        </div>
      </div>
    </div>
  );
}


function Sparkles() {
  const points = new Array(20).fill(0).map(() => ({
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: 2 + Math.random() * 3,
    delay: Math.random() * 2,
  }));
  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      {points.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-cyan-300/70 animate-sparkle"
          style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size, animationDelay: `${p.delay}s` }}
        />
      ))}
    </div>
  );
}

function GiftBox({ onOpen }) {
  const [shake, setShake] = useState(false);
  const trigger = () => {
    setShake(true);
    setTimeout(() => setShake(false), 600);
    onOpen();
  };
  return (
    <button
      onClick={trigger}
      className={`relative w-48 h-48 card-surface cursor-pointer animate-breathe ${shake ? 'animate-shake' : ''}`}
      aria-label="Mở quà"
    >
      {/* thân hộp */}
      <div className="absolute left-4 right-4 bottom-4 top-10 bg-pastelPink rounded-md shadow-md" />
      {/* nắp hộp */}
      <div className="absolute left-2 right-2 top-2 h-10 bg-rose rounded-md shadow-md" />
      {/* nơ */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-6 h-10 bg-gold/80 rounded-full" />
      <div className="absolute top-3 left-1/2 -translate-x-[140%] w-8 h-4 bg-gold/70 rounded-full rotate-[-25deg]" />
      <div className="absolute top-3 left-1/2 translate-x-[40%] w-8 h-4 bg-gold/70 rounded-full rotate-[25deg]" />
      <div className="absolute -inset-2 rounded-2xl animate-glowPulse" />
    </button>
  );
}

function HeartRain() {
  useEffect(() => {
    const createHeart = () => {
      const heartContainer = document.querySelector('.bg_heart');
      if (!heartContainer) return;

      const r_size = Math.floor(Math.random() * 65) + 30;
      const r_left = Math.floor(Math.random() * 100) + 1;
      const r_bg = Math.floor(Math.random() * 25) + 100;
      const r_time = Math.floor(Math.random() * 8) + 10;
      const message = HEART_MESSAGES[Math.floor(Math.random() * HEART_MESSAGES.length)];

      const heart = document.createElement('div');
      heart.className = 'heart';
      heart.style.cssText = `
        width: ${r_size}px;
        height: ${r_size}px;
        left: ${r_left}%;
        background: rgba(255, ${r_bg - 25}, ${r_bg}, 1);
        animation: love ${r_time}s ease;
      `;
      heart.textContent = message;

      heartContainer.appendChild(heart);

      // Xóa trái tim sau khi animation kết thúc
      setTimeout(() => {
        if (heart.parentNode) {
          heart.parentNode.removeChild(heart);
        }
      }, r_time * 1000);
    };

    const interval = setInterval(createHeart, 2000);
    return () => clearInterval(interval);
  }, []);

  return <div className="bg_heart"></div>;
}

function Scene() {
  const [stage, setStage] = useState('idle'); // idle | opening | revealed

  const startOpen = () => {
    if (stage !== 'idle') return;
    setStage('opening');
    // kết thúc animation mở hộp
    setTimeout(() => {
      setStage('revealed');
      // confetti
      confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
      setTimeout(() => confetti({ particleCount: 80, angle: 60, spread: 55, origin: { x: 0 } }), 150);
      setTimeout(() => confetti({ particleCount: 80, angle: 120, spread: 55, origin: { x: 1 } }), 250);
    }, 900);
  };

  // Lớp nền theo stage
  const bgClass = stage === 'revealed'
    ? 'bg-gradient-to-b from-[#0b1220] to-[#1b2550]'
    : 'bg-gradient-to-b from-softCream to-pastelPink/40';

  return (
    <div className={`min-h-screen relative overflow-hidden flex items-center justify-center ${bgClass}`}>
      {/* Nội dung */}
      {stage === 'idle' && (
        <div className="text-center">
          <GiftBox onOpen={startOpen} />
          <div className="mt-6 text-gray-600">Bạn có một món quà 20/10! Nhấn để mở.</div>
        </div>
      )}

      {stage === 'opening' && (
        <div className="relative w-56 h-56">
          {/* thân hộp rơi */}
          <div className="absolute left-6 right-6 bottom-6 top-14 bg-pastelPink rounded-md shadow-md animate-wallFall" />
          {/* nắp bay */}
          <div className="absolute left-4 right-4 top-3 h-12 bg-rose rounded-md shadow-md animate-lidFly" />
          {/* tia sáng */}
          <div className="absolute inset-0 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 60%)' }} />
        </div>
      )}

      {stage === 'revealed' && (
        <div className="relative w-full h-full">
          <MagicalGarden />
          <Sparkles />
          <HeartRain />
          <div className="absolute inset-0 flex items-center justify-center z-30">
            <div className="relative flex flex-col items-center text-center px-4">
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-white/95 mb-8">CHÚC MỪNG NGÀY PHỤ NỮ VIỆT NAM 20/10</h1>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return <Scene />;
}
