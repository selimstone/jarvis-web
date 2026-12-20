
"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const initialMessage: Message = {
  role: "assistant",
  content: "Merhaba! Ben JARVIS. Sana nasıl yardımcı olabilirim?",
};

const features = [
  {
    number: "01",
    title: "Sesli iletişim",
    description:
      "Doğal sesli komutlar, ses tanıma ve sesli yanıtlarla daha akıcı bir deneyim.",
    icon: "◉",
  },
  {
    number: "02",
    title: "Masaüstü kontrolü",
    description:
      "Bilgisayar işlemlerini komutlarla yönetmeye yardımcı otomasyon araçları.",
    icon: "⌘",
  },
  {
    number: "03",
    title: "Yapay zekâ",
    description:
      "OpenRouter destekli yapay zekâ bağlantısı ve akıllı konuşma deneyimi.",
    icon: "✳",
  },
  {
    number: "04",
    title: "Sistem takibi",
    description:
      "Bilgisayarın donanım ve sistem durumunu izlemeye yönelik araçlar.",
    icon: "▤",
  },
];

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, chatOpen]);

  async function sendMessage(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();

    const text = input.trim();
    if (!text || loading) return;

    const updatedMessages: Message[] = [
      ...messages,
      { role: "user", content: text },
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Bir hata oluştu.");
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: data.message || "Şu anda yanıt oluşturamadım.",
        },
      ]);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Bağlantı hatası.";

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: `Bağlantı hatası: ${errorMessage}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="jarvis-site min-h-screen overflow-hidden bg-[#05050d] text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

        .jarvis-site {
          font-family: 'DM Sans', sans-serif;
          background:
            radial-gradient(ellipse at 50% 36%, rgba(38, 35, 150, .19), transparent 39%),
            radial-gradient(ellipse at 50% 65%, rgba(40, 34, 130, .10), transparent 48%),
            #05050d;
        }

        .jarvis-heading {
          font-family: 'Manrope', sans-serif;
          letter-spacing: -0.075em;
        }

        .jarvis-grid {
          background-image:
            linear-gradient(rgba(116, 110, 255, .045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(116, 110, 255, .045) 1px, transparent 1px);
          background-size: 65px 65px;
          mask-image: linear-gradient(to bottom, transparent, black 20%, black 75%, transparent);
        }

        .orb-scene {
          position: relative;
          width: min(470px, 78vw);
          height: min(390px, 68vw);
          display: flex;
          align-items: center;
          justify-content: center;
          isolation: isolate;
        }

        .orb-glow {
          position: absolute;
          width: 270px;
          height: 270px;
          border-radius: 50%;
          background: #3932ff;
          filter: blur(95px);
          opacity: .34;
          animation: glowPulse 5s ease-in-out infinite;
        }

        .orb-halo {
          position: absolute;
          width: 290px;
          height: 290px;
          border-radius: 50%;
          border: 1px solid rgba(112, 110, 255, .20);
          box-shadow: 0 0 65px rgba(72, 65, 255, .12);
          animation: haloPulse 5s ease-in-out infinite;
        }

        .orb-halo-two {
          width: 340px;
          height: 250px;
          transform: rotate(-24deg);
          border-color: rgba(87, 112, 255, .22);
          animation: haloRotate 22s linear infinite;
        }

        .orb-halo-three {
          width: 250px;
          height: 340px;
          transform: rotate(35deg);
          border-color: rgba(161, 111, 255, .17);
          animation: haloRotateReverse 27s linear infinite;
        }

        .orb-core {
          position: relative;
          z-index: 4;
          width: 205px;
          height: 205px;
          border-radius: 50%;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 35% 23%, rgba(195, 193, 255, .95) 0%, rgba(111, 111, 255, .95) 9%, transparent 33%),
            radial-gradient(ellipse at 70% 75%, rgba(46, 30, 205, .95), transparent 52%),
            radial-gradient(ellipse at 45% 50%, #514bff 0%, #2923c4 40%, #111044 75%, #080817 100%);
          box-shadow:
            0 0 25px rgba(100, 91, 255, .65),
            0 0 75px rgba(75, 65, 255, .55),
            0 0 145px rgba(55, 47, 235, .30),
            inset -18px -22px 40px rgba(0, 0, 30, .65),
            inset 12px 10px 30px rgba(196, 192, 255, .35);
          animation: coreFloat 5s ease-in-out infinite;
        }

        .orb-core::before {
          content: "";
          position: absolute;
          inset: -25%;
          border-radius: 50%;
          background: conic-gradient(
            from 0deg,
            transparent 0deg,
            rgba(190, 185, 255, .8) 55deg,
            transparent 115deg,
            rgba(71, 99, 255, .7) 190deg,
            transparent 260deg,
            rgba(200, 170, 255, .65) 320deg,
            transparent 360deg
          );
          filter: blur(14px);
          animation: coreSpin 9s linear infinite;
        }

        .orb-core::after {
          content: "";
          position: absolute;
          inset: 17px;
          border-radius: 50%;
          border: 1px solid rgba(221, 218, 255, .25);
          box-shadow: inset 0 0 35px rgba(185, 180, 255, .22);
        }

        .orb-surface {
          position: absolute;
          inset: 0;
          z-index: 2;
          border-radius: 50%;
          background:
            radial-gradient(ellipse at 33% 20%, rgba(255,255,255,.65), transparent 17%),
            radial-gradient(ellipse at 65% 35%, rgba(160,155,255,.25), transparent 30%),
            linear-gradient(135deg, transparent 30%, rgba(9, 8, 55, .38) 80%);
          mix-blend-mode: screen;
        }

        .orb-ring {
          position: absolute;
          z-index: 3;
          width: 250px;
          height: 250px;
          border-radius: 50%;
          border: 1px solid rgba(175, 166, 255, .48);
          transform: rotateX(70deg) rotate(-20deg);
          box-shadow: 0 0 18px rgba(117, 106, 255, .3);
        }

        .orb-ring-two {
          width: 285px;
          height: 285px;
          border-color: rgba(102, 127, 255, .38);
          transform: rotateX(70deg) rotate(45deg);
        }

        .orb-particle {
          position: absolute;
          z-index: 5;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #c8c5ff;
          box-shadow: 0 0 15px 4px rgba(128, 117, 255, .8);
        }

        .orb-particle-one {
          top: 22%;
          left: 18%;
          animation: particleFloat 4s ease-in-out infinite;
        }

        .orb-particle-two {
          right: 14%;
          bottom: 28%;
          animation: particleFloat 5s ease-in-out infinite reverse;
        }

        .orb-particle-three {
          top: 15%;
          right: 28%;
          width: 3px;
          height: 3px;
          animation: particleFloat 3.5s ease-in-out infinite;
        }

        .sound-wave {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 1px solid rgba(123, 113, 255, .24);
          animation: waveExpand 4.5s ease-out infinite;
        }

        .sound-wave-two {
          animation-delay: 1.5s;
        }

        .sound-wave-three {
          animation-delay: 3s;
        }

        .glass-card {
          background: linear-gradient(145deg, rgba(30, 30, 72, .68), rgba(12, 12, 31, .74));
          border: 1px solid rgba(139, 133, 255, .15);
          backdrop-filter: blur(20px);
        }

        .purple-button {
          background: linear-gradient(105deg, #5147f5, #7767ff 55%, #4b42e8);
          box-shadow: 0 0 35px rgba(91, 78, 255, .27);
        }

        .purple-button:hover {
          box-shadow: 0 0 55px rgba(116, 101, 255, .5);
          transform: translateY(-2px);
        }

        .footer-glow {
          background:
            radial-gradient(ellipse at 50% 0%, rgba(88, 75, 255, .12), transparent 65%),
            #070711;
        }

        @keyframes coreFloat {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-9px) scale(1.025); }
        }

        @keyframes coreSpin {
          to { transform: rotate(360deg); }
        }

        @keyframes haloPulse {
          0%, 100% { opacity: .55; }
          50% { opacity: 1; }
        }

        @keyframes haloRotate {
          to { transform: rotate(-24deg) rotate(360deg); }
        }

        @keyframes haloRotateReverse {
          to { transform: rotate(35deg) rotate(-360deg); }
        }

        @keyframes glowPulse {
          0%, 100% { opacity: .25; transform: scale(.9); }
          50% { opacity: .48; transform: scale(1.12); }
        }

        @keyframes particleFloat {
          0%, 100% { transform: translateY(0); opacity: .5; }
          50% { transform: translateY(-17px); opacity: 1; }
        }

        @keyframes waveExpand {
          0% { transform: scale(.65); opacity: .55; }
          100% { transform: scale(1.65); opacity: 0; }
        }

        @media (max-width: 640px) {
          .orb-core {
            width: 155px;
            height: 155px;
          }

          .orb-halo {
            width: 225px;
            height: 225px;
          }

          .orb-halo-two {
            width: 265px;
            height: 190px;
          }

          .orb-halo-three {
            width: 190px;
            height: 265px;
          }

          .orb-ring {
            width: 195px;
            height: 195px;
          }

          .orb-ring-two {
            width: 225px;
            height: 225px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .orb-core, .orb-glow, .orb-halo, .orb-halo-two,
          .orb-halo-three, .orb-particle, .sound-wave {
            animation: none !important;
          }
        }
      `}</style>

      {/* Arka plan */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="jarvis-grid absolute inset-0 opacity-60" />
        <div className="absolute -top-64 left-1/2 h-[650px] w-[850px] -translate-x-1/2 rounded-full bg-indigo-700/[0.12] blur-[150px]" />
        <div className="absolute left-0 top-[40%] h-[350px] w-[350px] rounded-full bg-blue-700/[0.08] blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-violet-700/[0.08] blur-[140px]" />
      </div>

      {/* Üst menü */}
      <header className="relative z-20 border-b border-white/[0.07] bg-[#070711]/70 backdrop-blur-2xl">
<nav className="relative mx-auto flex h-[82px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
  <a href="#anasayfa" className="flex items-center gap-3">
    <div className="grid h-10 w-10 place-items-center rounded-xl border border-indigo-400/40 bg-indigo-500/10 text-2xl font-semibold text-indigo-200 shadow-[0_0_25px_rgba(100,85,255,0.15)]">
      J
    </div>
    <div>
      <div className="text-[14px] font-extrabold tracking-[0.19em]">
        J.A.R.V.I.S.
      </div>
      <div className="mt-1 text-[8px] tracking-[0.23em] text-indigo-200/50">
        KİŞİSEL YAPAY ZEKÂ
      </div>
    </div>
  </a>

  <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 text-[11px] font-medium text-slate-400 md:flex">
    <a href="#anasayfa" className="transition hover:text-white">Ana sayfa</a>
    <a href="#yetenekler" className="transition hover:text-white">Yetenekler</a>
    <a href="#teknoloji" className="transition hover:text-white">Teknoloji</a>
    <a href="#hakkinda" className="transition hover:text-white">Hakkında</a>
  </div>
  <a
  href="https://github.com/selimstone/JARVIS"
  target="_blank"
  rel="noopener noreferrer"
  className="group flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/[0.08] px-4 py-2.5 text-[11px] font-semibold tracking-wide text-indigo-100 shadow-[0_0_20px_rgba(99,102,241,0.08)] backdrop-blur-xl transition-all duration-300 hover:border-indigo-300/60 hover:bg-indigo-500/20 hover:shadow-[0_0_28px_rgba(99,102,241,0.2)]"
>
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12"
  >
    <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.05 3.23 1.55.1-.72.39-1.22.7-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.14a10.7 10.7 0 0 1 5.6 0c2.14-1.44 3.08-1.14 3.08-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.77 1.15 2.99 0 4.29-2.62 5.24-5.11 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
  </svg>

  <span>GitHub Projesi</span>

  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="h-3.5 w-3.5 opacity-60 transition-all group-hover:translate-x-1 group-hover:opacity-100"
  >
    <path d="M7 17 17 7M7 7h10v10" />
  </svg>
</a>
</nav>
      </header>

      {/* Ana alan */}
<section
  id="anasayfa"
  className="relative z-10 flex min-h-[820px] flex-col items-center px-5 pb-20 pt-20 text-center sm:pt-24"
>
  <h1 className="jarvis-heading max-w-[900px] text-[clamp(42px,7vw,82px)] font-extrabold leading-[1.09]">
    Sesinle yönet.
    <br />
    <span className="bg-gradient-to-r from-[#a8a4ff] via-[#7772ff] to-[#b7a1ff] bg-clip-text text-transparent">
      Yapay zekâyla keşfet.
    </span>
  </h1>

  <p className="mt-5 max-w-[570px] text-sm leading-7 text-slate-400 sm:text-[15px]">
    Kişisel yapay zekâ deneyimini yeniden keşfet.
    Akıllı iletişim, masaüstü otomasyonu ve gelişmiş sistem
    özellikleri tek bir projede buluşuyor.
  </p>


  {/* JARVIS Yapay Zekâ Enerji Çekirdeği */}
  <div className="orb-scene relative mt-0 sm:mt-0">

    {/* Ana enerji parlaması */}
    <div className="orb-glow" />
    <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/20 blur-[75px]" />
    <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/15 blur-[55px]" />

    {/* Enerji dalgaları */}
    <div className="sound-wave" />
    <div className="sound-wave sound-wave-two" />
    <div className="sound-wave sound-wave-three" />

    {/* Dış enerji halkaları */}
    <div className="orb-halo" />
    <div className="orb-halo orb-halo-two" />
    <div className="orb-halo orb-halo-three" />

    {/* Dönen yörüngeler */}
    <div className="orb-ring" />
    <div className="orb-ring orb-ring-two" />

    <div className="absolute left-1/2 top-1/2 z-[2] h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/10 shadow-[0_0_35px_rgba(34,211,238,0.12),inset_0_0_35px_rgba(99,102,241,0.12)]" />

    {/* Merkez çekirdek */}
    <div className="orb-core relative z-[3]">
      <div className="orb-surface" />

      {/* İç enerji küresi */}
      <div className="absolute left-1/2 top-1/2 h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/30 bg-gradient-to-br from-white/30 via-cyan-400/20 to-indigo-700/50 shadow-[0_0_25px_rgba(34,211,238,0.55),0_0_65px_rgba(99,102,241,0.5),inset_0_0_25px_rgba(255,255,255,0.2)] backdrop-blur-md" />

      {/* Merkez ışık */}
      <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_15px_5px_rgba(255,255,255,0.8),0_0_45px_15px_rgba(34,211,238,0.7)]" />

      {/* Dikey ışık yansıması */}
      <div className="absolute left-1/2 top-[20%] h-[60%] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-cyan-200/50 to-transparent" />
    </div>

    {/* Yörüngedeki enerji parçacıkları */}
    <span className="orb-particle orb-particle-one" />
    <span className="orb-particle orb-particle-two" />
    <span className="orb-particle orb-particle-three" />

    <span className="absolute left-[22%] top-[30%] h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_15px_5px_rgba(34,211,238,0.6)]" />
    <span className="absolute right-[20%] top-[38%] h-1.5 w-1.5 rounded-full bg-indigo-300 shadow-[0_0_15px_5px_rgba(129,140,248,0.7)]" />
    <span className="absolute bottom-[25%] left-[35%] h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_12px_4px_rgba(255,255,255,0.6)]" />

    {/* Çekirdek etiketi */}
    <div className="absolute bottom-[-1px] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap text-[9px] font-bold tracking-[0.4em] text-cyan-200/80 drop-shadow-[0_0_8px_rgba(34,211,238,0.7)]">
      J.A.R.V.I.S CORE SYSTEM
    </div>
  </div>

  {/* Sistem bağlantı durumu */}
  <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-medium tracking-[0.2em] text-slate-400">
    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
    Yapay zekâ bağlantısı hazır
  </div>


  <div className="mt-20 grid w-full max-w-[720px] grid-cols-3 border-y border-white/[0.08] py-6">
    <div>
      <div className="text-[10px] tracking-[0.14em] text-slate-500">ALTYAPI</div>
      <div className="mt-2 text-xs font-bold text-white">PYTHON</div>
    </div>
    <div className="border-x border-white/[0.08]">
      <div className="text-[10px] tracking-[0.14em] text-slate-500">YAPAY ZEKÂ</div>
      <div className="mt-2 text-xs font-bold text-white">OPENROUTER</div>
    </div>
    <div>
      <div className="text-[10px] tracking-[0.14em] text-slate-500">PLATFORM</div>
      <div className="mt-2 text-xs font-bold text-white">MASAÜSTÜ + WEB</div>
    </div>
  </div>
</section>

      {/* Yetenekler */}
      <section
        id="yetenekler"
        className="relative z-10 border-t border-white/[0.07] px-5 py-24 sm:px-8 lg:px-14"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="text-center">
            <div className="text-[10px] font-semibold tracking-[0.3em] text-indigo-300">
              JARVIS'İN YETENEKLERİ
            </div>
            <h2 className="jarvis-heading mt-5 text-4xl font-extrabold sm:text-5xl">
              Tek bir sistem.
              <span className="block bg-gradient-to-r from-indigo-300 to-violet-300 bg-clip-text text-transparent">
                Sınırsız olasılık.
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-[530px] text-sm leading-7 text-slate-400">
              İletişimden otomasyona, yapay zekâdan sistem takibine
              kadar birbirini tamamlayan özellikler.
            </p>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="glass-card group relative overflow-hidden rounded-2xl p-7 transition duration-300 hover:-translate-y-1 hover:border-indigo-400/40 sm:p-9"
              >
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-indigo-500/10 blur-3xl transition group-hover:bg-indigo-500/20" />

                <div className="relative flex items-center justify-between">
                  <span className="text-[10px] tracking-[0.2em] text-indigo-300/60">
                    MODÜL / {feature.number}
                  </span>
                  <span className="text-3xl text-indigo-300 transition group-hover:scale-110">
                    {feature.icon}
                  </span>
                </div>

                <h3 className="relative mt-12 text-xl font-bold">
                  {feature.title}
                </h3>
                <p className="relative mt-3 max-w-[390px] text-xs leading-7 text-slate-400">
                  {feature.description}
                </p>
                <div className="absolute bottom-0 left-8 right-8 h-px origin-left scale-x-0 bg-gradient-to-r from-indigo-400 to-transparent transition duration-500 group-hover:scale-x-100" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Teknoloji */}
      <section
        id="teknoloji"
        className="relative z-10 border-t border-white/[0.07] px-5 py-24 sm:px-8 lg:px-14"
      >
        <div className="mx-auto grid max-w-[1200px] items-center gap-14 lg:grid-cols-2">
          <div>
            <div className="text-[10px] font-semibold tracking-[0.3em] text-indigo-300">
              KULLANILAN TEKNOLOJİLER
            </div>
            <h2 className="jarvis-heading mt-6 text-4xl font-extrabold leading-tight sm:text-6xl">
              Gelecek için
              <span className="block bg-gradient-to-r from-indigo-300 to-violet-300 bg-clip-text text-transparent">
                geliştirildi.
              </span>
            </h2>
            <p className="mt-7 max-w-[440px] text-sm leading-8 text-slate-400">
              JARVIS, güçlü yazılım teknolojilerini bir araya getirerek
              kişisel yapay zekâ ve masaüstü otomasyonu alanında
              geliştirilen bağımsız bir projedir.
            </p>
          </div>

          <div className="glass-card overflow-hidden rounded-2xl p-3">
            {[
              ["01", "Python", "ANA UYGULAMA"],
              ["02", "CustomTkinter", "MASAÜSTÜ ARAYÜZÜ"],
              ["03", "OpenRouter", "YAPAY ZEKÂ BAĞLANTISI"],
              ["04", "Next.js", "WEB ARAYÜZÜ"],
            ].map(([number, name, detail]) => (
              <div
                key={number}
                className="group flex items-center justify-between border-b border-white/[0.07] px-5 py-6 last:border-0"
              >
                <div className="flex items-center gap-5">
                  <span className="text-xs text-indigo-300">{number}</span>
                  <div>
                    <div className="text-sm font-bold transition group-hover:text-indigo-300">
                      {name}
                    </div>
                    <div className="mt-1 text-[9px] tracking-[0.16em] text-slate-500">
                      {detail}
                    </div>
                  </div>
                </div>
                <span className="text-lg text-slate-600 transition group-hover:translate-x-1 group-hover:text-indigo-300">
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Geliştirici */}
      <section
        id="hakkinda"
        className="relative z-10 border-t border-white/[0.07] px-5 py-24 sm:px-8 lg:px-14"
      >
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-10 rounded-3xl border border-indigo-400/15 bg-gradient-to-br from-indigo-950/40 to-[#090916] p-8 text-center sm:p-14 lg:flex-row lg:text-left">
          <div>
            <div className="text-[10px] font-semibold tracking-[0.25em] text-indigo-300">
              GELİŞTİREN
            </div>
            <h2 className="jarvis-heading mt-4 text-4xl font-extrabold sm:text-6xl">
              Selim <span className="text-indigo-300">Aktaş.</span>
            </h2>
            <p className="mt-5 max-w-[460px] text-sm leading-7 text-slate-400">
              JARVIS, kişisel yapay zekâ ve masaüstü otomasyonu
              alanında geliştirilen bağımsız bir yazılım projesidir.
            </p>
          </div>

<a
  href="https://github.com/selimstone/JARVIS"
  target="_blank"
  rel="noopener noreferrer"
  className="group flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/[0.08] px-4 py-2.5 text-[11px] font-semibold tracking-wide text-indigo-100 shadow-[0_0_20px_rgba(99,102,241,0.08)] backdrop-blur-xl transition-all duration-300 hover:border-indigo-300/60 hover:bg-indigo-500/20 hover:shadow-[0_0_28px_rgba(99,102,241,0.2)]"
>
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12"
  >
    <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.05 3.23 1.55.1-.72.39-1.22.7-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.14a10.7 10.7 0 0 1 5.6 0c2.14-1.44 3.08-1.14 3.08-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.77 1.15 2.99 0 4.29-2.62 5.24-5.11 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
  </svg>

  <span>GitHub Projesi</span>

  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="h-3.5 w-3.5 opacity-60 transition-all group-hover:translate-x-1 group-hover:opacity-100"
  >
    <path d="M7 17 17 7M7 7h10v10" />
  </svg>
</a>
        </div>
      </section>

      {/* Yeni alt bölüm */}
      <footer className="footer-glow relative z-10 overflow-hidden border-t border-white/[0.08] px-5 pb-8 pt-16 sm:px-8 lg:px-14">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-indigo-600/[0.10] blur-[100px]" />

        <div className="relative mx-auto max-w-[1200px]">
          <div className="grid gap-12 border-b border-white/[0.08] pb-12 md:grid-cols-3">
            <div>
              <a href="#anasayfa" className="inline-flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-indigo-400/30 bg-indigo-500/10 text-xl font-bold text-indigo-200">
                  J
                </div>
                <div>
                  <div className="text-sm font-extrabold tracking-[0.2em]">
                    J.A.R.V.I.S.
                  </div>
                  <div className="mt-1 text-[9px] tracking-[0.2em] text-indigo-300/60">
                    PERSONAL AI PROJECT
                  </div>
                </div>
              </a>
              <p className="mt-5 max-w-[300px] text-xs leading-7 text-slate-500">
                Yapay zekâ, masaüstü otomasyonu ve modern teknolojiyi
                bir araya getiren bağımsız bir yazılım projesi.
              </p>
            </div>

            <div>
              <h3 className="text-[10px] font-bold tracking-[0.22em] text-indigo-300">
                KEŞFET
              </h3>
              <div className="mt-5 flex flex-col items-start gap-4 text-xs text-slate-400">
                <a href="#anasayfa" className="transition hover:text-white">Ana sayfa</a>
                <a href="#yetenekler" className="transition hover:text-white">Yetenekler</a>
                <a href="#teknoloji" className="transition hover:text-white">Teknoloji</a>
                <a href="#hakkinda" className="transition hover:text-white">Geliştirici</a>
              </div>
            </div>

            <div>
              <h3 className="text-[10px] font-bold tracking-[0.22em] text-indigo-300">
                PROJE
              </h3>
              <p className="mt-5 text-xs leading-7 text-slate-500">
                JARVIS'in geliştirme sürecini, kaynak kodlarını ve
                proje detaylarını GitHub üzerinden inceleyebilirsin.
              </p>
              <a
                href="https://github.com/selimstone/JARVIS"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-3 text-xs font-semibold text-indigo-200 transition hover:text-white"
              >
                GitHub deposu 
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">
            <div className="text-[10px] text-slate-500">
              © 2026 JARVIS. Tüm hakları saklıdır.
            </div>
            <div className="text-[10px] text-slate-500">
              Tasarım ve geliştirme: <span className="font-semibold text-slate-300">Selim Aktaş</span>
            </div>
            <a
              href="#anasayfa"
              className="text-[10px] font-semibold text-indigo-300 transition hover:text-white"
            >
              Yukarı dön ↑
            </a>
          </div>
        </div>
      </footer>

      {/* Minimal JARVIS sohbet butonu */}
      <button
        type="button"
        onClick={() => setChatOpen((previous) => !previous)}
        aria-label="JARVIS sohbetini aç veya kapat"
        aria-expanded={chatOpen}
        className={`group fixed bottom-6 right-6 z-[1001] flex h-14 items-center justify-start overflow-hidden rounded-2xl border border-indigo-400/30 bg-[#111329]/95 text-indigo-100 shadow-[0_0_30px_rgba(91,78,255,0.25)] backdrop-blur-xl transition-all duration-300 hover:border-indigo-300/60 hover:bg-[#19183d] hover:shadow-[0_0_40px_rgba(116,101,255,0.4)] ${
          chatOpen ? "w-14" : "w-14 hover:w-[145px]"
        }`}
      >
        <span className="absolute left-0 grid h-14 w-14 shrink-0 place-items-center text-2xl font-bold text-indigo-200">
          J
        </span>

        <span className="ml-14 whitespace-nowrap text-[10px] font-extrabold tracking-[0.2em] opacity-0 transition-all duration-300 group-hover:opacity-100">
          JARVIS
        </span>
      </button>


      {/* JARVIS sohbet penceresi */}
      {chatOpen && (
        <section
          className="fixed bottom-[94px] right-4 z-[1000] flex h-[min(650px,calc(100dvh-125px))] min-h-[380px] w-[min(420px,calc(100vw-32px))] flex-col overflow-hidden rounded-[24px] border border-indigo-400/25 bg-[#080b19]/95 shadow-[0_25px_100px_rgba(0,0,0,0.75),0_0_50px_rgba(91,78,255,0.13)] backdrop-blur-2xl"
          aria-label="JARVIS sohbet penceresi"
        >
          {/* Üst başlık */}
          <header className="relative flex shrink-0 items-center gap-3 border-b border-white/[0.07] bg-gradient-to-r from-[#171632] via-[#11152b] to-[#111329] px-5 py-4">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/70 to-transparent" />

            <div className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-indigo-300/30 bg-indigo-500/10 shadow-[0_0_25px_rgba(99,102,241,0.15)]">
              <span className="text-2xl font-bold text-indigo-200">J</span>
              <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-[#111329] bg-emerald-400" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-sm font-extrabold tracking-[0.2em] text-white">
                J.A.R.V.I.S.
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                <span className="text-[9px] font-semibold tracking-[0.13em] text-emerald-300">
                  SİSTEM AKTİF
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-400 transition hover:border-red-400/30 hover:bg-red-500/10 hover:text-red-300"
                aria-label="Sohbeti kapat"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-4 w-4"
                >
                  <path d="m18 6-12 12M6 6l12 12" />
                </svg>
              </button>
            </div>
          </header>

          {/* Bağlantı bilgisi */}
          <div className="flex shrink-0 items-center justify-between border-b border-white/[0.06] bg-indigo-500/[0.035] px-5 py-3">
            <div>
              <div className="text-[9px] font-bold tracking-[0.16em] text-indigo-300">
                GÜVENLİ OTURUM
              </div>
              <div className="mt-1 text-[10px] text-slate-400">
                Yapay zekâ bağlantısı hazır.
              </div>
            </div>

            <div className="rounded-lg border border-indigo-400/15 bg-indigo-500/[0.07] px-2.5 py-1.5 text-[8px] font-bold tracking-wider text-indigo-200">
              ONLINE
            </div>
          </div>

          {/* Mesajlar */}
          <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-4 sm:p-5">
            {messages.map((message, index) => (
              <div
                key={`${index}-${message.role}`}
                className={`flex items-end gap-2.5 ${
                  message.role === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-indigo-400/25 bg-indigo-500/10 text-sm font-bold text-indigo-200">
                    J
                  </div>
                )}

                <div
                  className={`max-w-[84%] rounded-2xl px-4 py-3 ${
                    message.role === "user"
                      ? "rounded-br-md border border-indigo-400/25 bg-gradient-to-br from-indigo-600/30 to-violet-600/20"
                      : "rounded-bl-md border border-white/[0.07] bg-[#14172a]"
                  }`}
                >
                  <div
                    className={`mb-1.5 text-[8px] font-extrabold tracking-[0.16em] ${
                      message.role === "user"
                        ? "text-indigo-200"
                        : "text-violet-300"
                    }`}
                  >
                    {message.role === "user" ? "SEN" : "JARVIS"}
                  </div>

                  <p className="whitespace-pre-wrap break-words text-[12px] leading-[1.8] text-slate-200">
                    {message.content}
                  </p>
                </div>

                {message.role === "user" && (
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.06] text-[10px] font-bold text-slate-300">
                    S
                  </div>
                )}
              </div>
            ))}

            {/* Yazıyor animasyonu */}
            {loading && (
              <div className="flex items-end gap-2.5">
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-indigo-400/25 bg-indigo-500/10 text-sm font-bold text-indigo-200">
                  J
                </div>

                <div className="rounded-2xl rounded-bl-md border border-white/[0.07] bg-[#14172a] px-4 py-3">
                  <div className="mb-2 text-[8px] font-extrabold tracking-[0.16em] text-violet-300">
                    JARVIS
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-300" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-300 [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-300 [animation-delay:300ms]" />
                    <span className="ml-1 text-[10px] text-slate-500">
                      Yanıt hazırlanıyor
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Mesaj gönderme alanı */}
          <form
            onSubmit={sendMessage}
            className="shrink-0 border-t border-white/[0.07] bg-[#0d1020] p-4"
          >
            <div className="flex items-center gap-2 rounded-2xl border border-indigo-400/15 bg-[#171a30] p-1.5 transition focus-within:border-indigo-400/50 focus-within:shadow-[0_0_25px_rgba(99,102,241,0.08)]">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="JARVIS'e bir şey sor..."
                disabled={loading}
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-[12px] text-white outline-none placeholder:text-slate-500 disabled:opacity-50"
              />

              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Mesajı gönder"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-[0_4px_20px_rgba(99,102,241,0.25)] transition hover:scale-105 hover:from-indigo-400 hover:to-violet-500 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:scale-100"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
              </button>
            </div>

            <div className="mt-3 flex items-center justify-center gap-2">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-3 w-3 text-slate-600"
              >
                <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              <span className="text-[8px] tracking-[0.13em] text-slate-600">
                OPENROUTER DESTEKLİ YAPAY ZEKÂ
              </span>
            </div>
          </form>
        </section>
      )}

    </main>
  );
}
