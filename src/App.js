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

function ThanksScreen() {
  useEffect(() => {
    const addListener = () => {
      const btn = document.querySelector('#Heart_2_');
      if (btn) {
        btn.addEventListener("click", () => {
          window.open('https://www.facebook.com/trandinhhung2607', '_blank');
        }, false);
      }
    };


    addListener();
  }, []);

  return (
    <div className="thanks-container">
      <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
        viewBox="0 0 269 264" style={{enableBackground: 'new 0 0 269 264'}} xmlSpace="preserve">
        <style type="text/css">{`
          .st1{fill:#9BB133;}
          .st2{fill:#E7E43B;}
          .st3{fill:#6BABBD;}
          .st4{fill:#38B133;}
          .st5{fill:#E03BE7;}
          .st6{fill:#E9ACC1;}
          .st7{fill:#F04151;}
          .st8{fill:#13414C;}
          .st9{font-family:'Montserrat-Regular';}
          .st10{font-size:23.9043px;}
        `}</style>
        <g>
          <path id="Particle" className="st1" d="M84.7,71.5c-4.1-3.6-8.1-3.9-10.1-6.4c-1.2-1.5-1.3-4.2,0.4-5.6s4.6-0.6,5.9,0.5
            C83.8,62.3,82.4,67.1,84.7,71.5z"/>
          <path id="Particle_3_" className="st2" d="M100.5,49.6c-2-5.1-5.5-7.1-6.1-10.3c-0.4-1.9,0.7-4.4,2.9-4.8c2.2-0.5,4.4,1.5,5.1,3.1
            C103.8,41,100.4,44.6,100.5,49.6z"/>
          <path id="Particle_1_" className="st3" d="M134.9,63.9c0-5.4-2.4-8.6-1.8-11.8c0.4-1.9,2.3-3.8,4.5-3.4c2.2,0.4,3.5,3.1,3.5,4.8
            C141.2,57.1,136.7,59.2,134.9,63.9z"/>
          <path id="Particle_2_" className="st4" d="M170.5,47.1c-0.3-3.9-2.9-4.3-2-7.4c0.5-1.8,2.6-3.6,4.8-3s3.2,3.4,3.1,5
            C176.1,45.4,172.6,44.1,170.5,47.1z"/>
          <path id="Particle_10_" className="st1" d="M171.7,77.1c3.6-4.1,3.9-8.1,6.4-10.1c1.5-1.2,4.2-1.3,5.6,0.4c1.4,1.7,0.6,4.6-0.5,5.9
            C180.9,76.2,176.1,74.8,171.7,77.1z"/>
          <path id="Particle_4_" className="st5" d="M203.7,86c4.1-3.6,8.1-3.9,10.1-6.4c1.2-1.5,1.3-4.2-0.4-5.6c-1.7-1.4-4.6-0.6-5.9,0.5
            C204.7,76.8,206.1,81.6,203.7,86z"/>
          <path id="Particle_13_" className="st2" d="M221.7,107.9c5.1-2,7.1-5.5,10.3-6.1c1.9-0.4,4.4,0.7,4.8,2.9c0.5,2.2-1.5,4.4-3.1,5.1
            C230.3,111.2,226.7,107.8,221.7,107.9z"/>
          <path id="Particle_11_" className="st3" d="M205,131.4c5.4,0,8.6-2.4,11.8-1.8c1.9,0.4,3.8,2.3,3.4,4.5c-0.4,2.2-3.1,3.5-4.8,3.5
            C211.7,137.6,209.6,133.1,205,131.4z"/>
          <path id="Particle_12_" className="st4" d="M205,169.9c3.9-0.3,4.3-2.9,7.4-2c1.8,0.5,3.6,2.6,3,4.8c-0.6,2.2-3.4,3.2-5,3.1
            C206.6,175.5,208,172,205,169.9z"/>
          <path id="Particle_5_" className="st1" d="M184.6,187.1c4.1,3.6,8.1,3.9,10.1,6.4c1.2,1.5,1.3,4.2-0.4,5.6c-1.7,1.4-4.6,0.6-5.9-0.5
            C185.5,196.3,186.9,191.5,184.6,187.1z"/>
          <path id="Particle_8_" className="st2" d="M155.5,193.1c2,5.1,5.5,7.1,6.1,10.3c0.4,1.9-0.7,4.4-2.9,4.8c-2.2,0.5-4.4-1.5-5.1-3.1
            C152.2,201.7,155.7,198.1,155.5,193.1z"/>
          <path id="Particle_6_" className="st3" d="M129.4,214.1c0,5.4,2.4,8.6,1.8,11.8c-0.4,1.9-2.3,3.8-4.5,3.4c-2.2-0.4-3.5-3.1-3.5-4.8
            C123.1,220.9,127.7,218.8,129.4,214.1z"/>
          <path id="Particle_7_" className="st4" d="M111.3,197.4c0.3,3.9,2.9,4.3,2,7.4c-0.5,1.8-2.6,3.6-4.8,3c-2.2-0.6-3.2-3.4-3.1-5
            C105.8,199.1,109.2,200.4,111.3,197.4z"/>
          <path id="Particle_14_" className="st1" d="M85.6,191.1c-3.6,4.1-3.9,8.1-6.4,10.1c-1.5,1.2-4.2,1.3-5.6-0.4s-0.6-4.6,0.5-5.9
            C76.4,192.1,81.2,193.5,85.6,191.1z"/>
          <path id="Particle_9_" className="st5" d="M73.7,165.1c-4.1,3.6-8.1,3.9-10.1,6.4c-1.2,1.5-1.3,4.2,0.4,5.6c1.7,1.4,4.6,0.6,5.9-0.5
            C72.8,174.3,71.4,169.5,73.7,165.1z"/>
          <path id="Particle_17_" className="st2" d="M55.1,150c-5.1,2-7.1,5.5-10.3,6.1c-1.9,0.4-4.4-0.7-4.8-2.9c-0.5-2.2,1.5-4.4,3.1-5.1
            C46.6,146.7,50.2,150.1,55.1,150z"/>
          <path id="Particle_15_" className="st3" d="M59.4,114.8c-5.4,0-8.6,2.4-11.8,1.8c-1.9-0.4-3.8-2.3-3.4-4.5c0.4-2.2,3.1-3.5,4.8-3.5
            C52.7,108.5,54.8,113.1,59.4,114.8z"/>
          <path id="Particle_16_" className="st4" d="M82.6,93.7c-3.9,0.3-4.3,2.9-7.4,2c-1.8-0.5-3.6-2.6-3-4.8s3.4-3.2,5-3.1
            C81,88.2,79.7,91.6,82.6,93.7z"/>
        </g>
        <g id="Circle">
          <circle cx="134.7" cy="131.1" r="52"/>
        </g>
        <path id="Heart_2_" className="st7" d="M131.9,110.7c-6.8-6.3-17.4-6-23.7,0.8c-6.3,6.8-6,17.4,0.8,23.7l14.4,13.5l11.5,10.7l11.5-10.7
          l14.4-13.5c6.8-6.3,7.1-16.9,0.8-23.7c-6.3-6.8-16.9-7.1-23.7-0.8l-2.9,2.7"/>
      </svg>
      <h1 id="Thanks">Click vào trái tim</h1>
    </div>
  );
}

function Scene() {
  const [stage, setStage] = useState('idle'); // idle | opening | revealed | thanks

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
      
      // Sau 30 giây chuyển sang màn hình Thanks
      setTimeout(() => {
        setStage('thanks');
      }, 30000);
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

      {stage === 'thanks' && (
        <ThanksScreen />
      )}
    </div>
  );
}

export default function App() {
  return <Scene />;
}
