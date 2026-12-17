
// "use client";

// import { useState, useRef } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import confetti from "canvas-confetti";
// import { Music, Pause, Play, Heart, Sparkles } from "lucide-react";

// const NAME = "Aarnnavie Kommalapati";

// const birthdayMessage =
//   "May your days be filled with beautiful dreams, your heart with endless happiness, and your life with unforgettable moments. Keep teaching with passion, dancing with joy, and shining like the star you are. You deserve all the happiness in the world.";

// export default function BirthdayPage() {
//   const [screen, setScreen] = useState(0);
//   const [candles, setCandles] = useState<number[]>([]);
//   const [cakeCut, setCakeCut] = useState(false);
//   const [musicPlaying, setMusicPlaying] = useState(false);
//   const audioRef = useRef<HTMLAudioElement>(null);

//   const celebrate = () => {
//     confetti({
//       particleCount: 150,
//       spread: 100,
//       origin: { y: 0.6 },
//     });
//   };

//   const startWebsite = async (withMusic: boolean) => {
//     if (withMusic && audioRef.current) {
//       try {
//         await audioRef.current.play();
//         setMusicPlaying(true);
//       } catch {
//         setMusicPlaying(false);
//       }
//     }

//     setScreen(1);
//   };

//   const blowCandle = (id: number) => {
//     if (candles.includes(id)) return;

//     const updated = [...candles, id];
//     setCandles(updated);

//     if (updated.length === 3) {
//       setTimeout(() => {
//         celebrate();
//         setTimeout(() => setScreen(2), 1800);
//       }, 500);
//     }
//   };

//   const cutCake = () => {
//     if (cakeCut) return;

//     setCakeCut(true);
//     celebrate();

//     setTimeout(() => {
//       setScreen(3);
//     }, 2200);
//   };

//   const toggleMusic = async () => {
//     if (!audioRef.current) return;

//     if (musicPlaying) {
//       audioRef.current.pause();
//       setMusicPlaying(false);
//     } else {
//       try {
//         await audioRef.current.play();
//         setMusicPlaying(true);
//       } catch {
//         alert("Please check your music file.");
//       }
//     }
//   };

//   return (
//     <main className="min-h-screen overflow-hidden bg-[#fff5f0] text-[#60474c]">
//       <audio ref={audioRef} loop>
//         <source src="/music/birthday.mp3" type="audio/mpeg" />
//       </audio>

//       {/* Music control after entering */}
//       {screen > 0 && (
//         <button
//           onClick={toggleMusic}
//           className="fixed right-5 top-5 z-50 flex items-center gap-2 rounded-full border border-pink-200 bg-white/90 px-4 py-3 text-pink-700 shadow-lg backdrop-blur"
//         >
//           {musicPlaying ? <Pause size={17} /> : <Music size={17} />}
//           <span className="text-xs font-semibold">
//             {musicPlaying ? "Pause" : "Music"}
//           </span>
//         </button>
//       )}

//       <AnimatePresence mode="wait">
//         {/* SCREEN 1: WELCOME */}
//         {screen === 0 && (
//           <motion.section
//             key="welcome"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0, scale: 1.05 }}
//             transition={{ duration: 0.8 }}
//             className="relative flex min-h-screen items-center justify-center px-5"
//           >
//             <div className="absolute left-[18%] top-[20%] text-xl">🌸</div>
//             <div className="absolute right-[18%] top-[25%] text-xl">✨</div>
//             <div className="absolute bottom-[20%] right-[20%] text-xl">💗</div>

//             <div className="w-full max-w-md text-center">
//               <motion.div
//                 animate={{ y: [0, -12, 0] }}
//                 transition={{ duration: 3, repeat: Infinity }}
//                 className="mb-8 text-7xl"
//               >
//                 🐰🎁🧸
//               </motion.div>

//               <p className="text-[10px] font-bold tracking-[4px] text-[#bc8293]">
//                 A LITTLE SURPRISE FOR YOU
//               </p>

//               <h1 className="mt-5 font-serif text-3xl leading-relaxed md:text-4xl">
//                 Your Dad made
//                 <br />
//                 something special for you.
//               </h1>

//               <p className="mt-5 text-sm text-[#ad9295]">
//                 A little gift filled with love ❤️
//               </p>

//               <button
//                 onClick={() => startWebsite(true)}
//                 className="mt-10 flex w-full items-center justify-center gap-3 rounded-full bg-[#a83e68] px-7 py-4 font-semibold text-white shadow-xl transition hover:scale-105"
//               >
//                 <Play size={18} />
//                 Start with Music
//               </button>

//               <button
//                 onClick={() => startWebsite(false)}
//                 className="mt-5 text-sm text-[#987b83] underline"
//               >
//                 Continue without sound
//               </button>

//               <p className="mt-10 font-serif text-sm italic text-[#b99ca2]">
//                 Made with endless love, just for you.
//               </p>

//               <p className="mt-3 text-xs tracking-widest text-[#c39ca6]">
//                 {NAME}
//               </p>
//             </div>
//           </motion.section>
//         )}

//         {/* SCREEN 2: BLOW CANDLES */}
//         {screen === 1 && (
//           <motion.section
//             key="candles"
//             initial={{ opacity: 0, scale: 0.95 }}
//             animate={{ opacity: 1, scale: 1 }}
//             exit={{ opacity: 0 }}
//             className="relative flex min-h-screen items-center justify-center px-5"
//           >
//             {/* Balloons */}
//             {[
//               ["left-[18%]", "bg-pink-300"],
//               ["left-[35%]", "bg-amber-200"],
//               ["left-[55%]", "bg-teal-200"],
//               ["left-[78%]", "bg-purple-200"],
//             ].map(([position, color], i) => (
//               <motion.div
//                 key={i}
//                 animate={{ y: [0, 12, 0] }}
//                 transition={{ duration: 3 + i, repeat: Infinity }}
//                 className={`absolute top-8 ${position}`}
//               >
//                 <div className={`h-7 w-5 rounded-full ${color}`} />
//                 <div className="mx-auto h-5 w-px bg-gray-300" />
//               </motion.div>
//             ))}

//             <div className="flex w-full max-w-md flex-col items-center text-center">
//               <p className="rounded-full border border-pink-200 bg-white/70 px-5 py-2 font-serif text-sm text-pink-700">
//                 Happy Birthday, Aarnnavie!
//               </p>

//               <h1 className="mt-7 font-serif text-3xl">
//                 Make a wish...
//               </h1>

//               <p className="mt-4 text-sm text-[#997b81]">
//                 Tap all three candles
//               </p>

//               <div className="relative mt-20">
//                 <div className="absolute -top-[68px] left-1/2 z-20 flex -translate-x-1/2 gap-5">
//                   {[0, 1, 2].map((id) => (
//                     <button
//                       key={id}
//                       onClick={() => blowCandle(id)}
//                       disabled={candles.includes(id)}
//                       className="relative flex h-16 w-5 items-start justify-center"
//                       aria-label={`Blow out candle ${id + 1}`}
//                     >
//                       {!candles.includes(id) && (
//                         <motion.span
//                           animate={{
//                             opacity: [1, 0.6, 1],
//                             scale: [1, 1.2, 1],
//                           }}
//                           transition={{
//                             duration: 0.7,
//                             repeat: Infinity,
//                           }}
//                           className="absolute -top-6 text-2xl"
//                         >
//                           🔥
//                         </motion.span>
//                       )}

//                       <span
//                         className={`h-14 w-4 rounded-sm ${
//                           candles.includes(id)
//                             ? "bg-gray-300"
//                             : "bg-gradient-to-r from-pink-300 via-white to-pink-400"
//                         }`}
//                       />
//                     </button>
//                   ))}
//                 </div>

//                 <motion.div
//                   animate={{ y: [0, -6, 0] }}
//                   transition={{ duration: 3, repeat: Infinity }}
//                   className="text-[120px] leading-none"
//                 >
//                   🎂
//                 </motion.div>
//               </div>

//               <p className="mt-8 font-serif text-lg text-[#79535c]">
//                 {candles.length === 3
//                   ? "Your wish is on its way! ✨"
//                   : `Tap each candle · ${3 - candles.length} left`}
//               </p>

//               <div className="mt-7 flex gap-3">
//                 {[0, 1, 2].map((id) => (
//                   <div
//                     key={id}
//                     className={`h-2.5 w-9 rounded-full ${
//                       candles.includes(id)
//                         ? "bg-pink-600"
//                         : "bg-pink-200"
//                     }`}
//                   />
//                 ))}
//               </div>
//             </div>
//           </motion.section>
//         )}

//         {/* SCREEN 3: CUT THE CAKE */}
//         {screen === 2 && (
//           <motion.section
//             key="cake"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0 }}
//             className="relative flex min-h-screen items-center justify-center px-5"
//           >
//             <div className="absolute left-10 top-20 text-2xl opacity-40">
//               🌸
//             </div>
//             <div className="absolute right-12 top-32 text-2xl opacity-40">
//               ✨
//             </div>

//             <div className="flex w-full max-w-md flex-col items-center text-center">
//               <p className="text-[10px] font-bold tracking-[4px] text-pink-500">
//                 A LITTLE BIRTHDAY MAGIC
//               </p>

//               <h1 className="mt-5 font-serif text-3xl md:text-4xl">
//                 Now cut the cake!
//               </h1>

//               <p className="mt-4 text-sm text-[#a1878b]">
//                 A special celebration for Aarnnavie ❤️
//               </p>

//               <motion.div
//                 animate={
//                   cakeCut
//                     ? { scale: [1, 1.12, 1] }
//                     : {
//                         y: [0, -8, 0],
//                         rotate: [-1, 1, -1],
//                       }
//                 }
//                 transition={{ duration: 3, repeat: Infinity }}
//                 className="mt-12 text-[130px] leading-none"
//               >
//                 {cakeCut ? "🍰" : "🎂"}
//               </motion.div>

//               {!cakeCut ? (
//                 <button
//                   onClick={cutCake}
//                   className="mt-9 rounded-full bg-[#a83e68] px-10 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-105"
//                 >
//                   🔪 Tap to cut
//                 </button>
//               ) : (
//                 <div className="mt-9">
//                   <h2 className="font-serif text-2xl font-bold text-pink-600">
//                     Cake Cut Successfully! 🎉
//                   </h2>
//                   <p className="mt-4 text-sm text-[#8e6d77]">
//                     A slice of happiness is waiting inside.
//                   </p>
//                 </div>
//               )}

//               <p className="mt-8 font-serif text-xs italic text-[#a58b91]">
//                 A slice of happiness is waiting inside.
//               </p>
//             </div>
//           </motion.section>
//         )}

//         {/* SCREEN 4: FINAL BIRTHDAY REVEAL */}
//         {screen === 3 && (
//           <motion.section
//             key="final"
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 1.2 }}
//             className="relative flex min-h-screen items-center justify-center px-5 py-12"
//           >
//             <motion.div
//               animate={{ y: [0, -15, 0], rotate: [-2, 2, -2] }}
//               transition={{ duration: 4, repeat: Infinity }}
//               className="absolute left-[15%] top-[20%] text-xl"
//             >
//               🌸
//             </motion.div>

//             <motion.div
//               animate={{ y: [0, 15, 0] }}
//               transition={{ duration: 3, repeat: Infinity }}
//               className="absolute right-[15%] top-[30%] text-xl"
//             >
//               ✨
//             </motion.div>

//             <motion.div
//               animate={{ y: [0, -12, 0] }}
//               transition={{ duration: 4, repeat: Infinity }}
//               className="absolute bottom-[20%] right-[20%] text-xl"
//             >
//               💗
//             </motion.div>

//             <div className="flex w-full max-w-lg flex-col items-center text-center">
//               <motion.div
//                 animate={{ y: [0, -8, 0] }}
//                 transition={{ duration: 3, repeat: Infinity }}
//                 className="mb-7"
//               >
//                 <img
//                   src="/images/memory1.png"
//                   alt="Aarnnavie Kommalapati"
//                   className="h-40 w-40 rounded-full border-4 border-white object-cover shadow-xl md:h-48 md:w-48"
//                 />
//               </motion.div>

//               <p className="text-[10px] font-bold tracking-[4px] text-[#bc8293]">
//                 A DAY MADE EXTRA SPECIAL
//               </p>

//               <h1 className="mt-5 font-serif text-4xl leading-tight text-[#60474c] md:text-6xl">
//                 Happy Birthday,
//                 <span className="mt-2 block italic text-[#ad5579]">
//                   Aarnnavie!
//                 </span>
//               </h1>

//               <motion.div
//                 initial={{ width: 0 }}
//                 animate={{ width: 80 }}
//                 transition={{ delay: 1, duration: 1 }}
//                 className="mt-7 h-px bg-pink-300"
//               />

//               <p className="mt-7 max-w-sm font-serif text-sm italic leading-8 text-[#987b83]">
//                 {birthdayMessage}
//               </p>

//               <p className="mt-8 font-serif text-sm text-[#ad758b]">
//                 Made with endless love, just for you. ❤️
//               </p>

//               <p className="mt-3 text-xs tracking-widest text-[#c39ca6]">
//                 {NAME.toUpperCase()}
//               </p>

//               {/* NEW FAMILY WISHES SECTION */}
//               <motion.div
//                 initial={{ opacity: 0, y: 30 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 1, delay: 0.5 }}
//                 className="mt-12 w-full max-w-xl px-4 text-center"
//               >
//                 {/* Cute family characters */}
//                 <motion.div
//                   animate={{ y: [0, -6, 0] }}
//                   transition={{ duration: 3, repeat: Infinity }}
//                   className="mb-5 flex justify-center gap-2 text-4xl"
//                 >
//                   <span>🐰</span>
//                   <span>🐘</span>
//                   <span>🧸</span>
//                   <span>🐻</span>
//                   <span>🐱</span>
//                 </motion.div>

//                 <div className="mb-5 inline-block rounded-full border border-pink-200 bg-white/70 px-4 py-1 text-xs text-pink-600 shadow-sm">
//                   💛 FOR YOU
//                 </div>

//                 <h2 className="mb-4 font-serif text-3xl leading-tight text-[#65464e] md:text-4xl">
//                   Family warmth, wrapped in magic.
//                 </h2>

//                 <p className="mb-7 text-sm text-[#987c83]">
//                   A tiny celebration from the people who love you most. 💐
//                 </p>

//                 {/* Dad's message card */}
//                 <div className="rounded-2xl border border-pink-200 bg-white/70 p-6 shadow-sm md:p-8">
//                   <div className="mx-auto mb-4 h-1 w-16 rounded-full bg-pink-200" />

//                   <p className="mb-4 text-xs font-semibold tracking-widest text-[#987c83]">
//                     YOUR DAD'S WORDS
//                   </p>

//                   <p className="mb-3 font-serif text-xl text-[#65464e]">
//                     Happy Birthday, our dear Aarnnavie! 💕
//                   </p>

//                   <p className="text-sm leading-7 text-[#806970]">
//                     You are our greatest joy and our proudest blessing.
//                     Watching you grow fills our hearts with love every single
//                     day. May your life be full of happiness, dreams, and
//                     success.
//                   </p>

//                   <p className="mt-4 text-lg text-pink-400">
//                     With all our love ❤️
//                   </p>
//                 </div>
//               </motion.div>

//               {/* Heart animation */}
//               <motion.div
//                 animate={{ scale: [1, 1.2, 1] }}
//                 transition={{ duration: 2, repeat: Infinity }}
//                 className="mt-8 text-3xl"
//               >
//                 💗
//               </motion.div>

//               {/* Replay button */}
//               <button
//                 onClick={() => {
//                   celebrate();
//                   setScreen(0);
//                   setCandles([]);
//                   setCakeCut(false);
//                 }}
//                 className="mt-8 text-xs text-pink-600 underline"
//               >
//                 Replay birthday surprise
//               </button>
//             </div>
//           </motion.section>
//         )}
//       </AnimatePresence>
//     </main>
//   );
// }




"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Music, Pause, Play, Heart, Sparkles, ArrowRight, Mail, RotateCcw } from "lucide-react";

const NAME = "Aarnnavie Kommalapati";

const birthdayMessage =
  "May your days be filled with beautiful dreams, your heart with endless happiness, and your life with unforgettable moments. Keep teaching with passion, dancing with joy, and shining like the star you are. You deserve all the happiness in the world.";

const memories = [
  "/images/memory1.png",
  "/images/memory2.jpg",
  "/images/memory3.jpg",
  "/images/memory4.jpg",
  "/images/memory5.jpg",
  "/images/memory6.jpg",
];

export default function BirthdayPage() {
  const [screen, setScreen] = useState(0);
  const [candles, setCandles] = useState<number[]>([]);
  const [cakeCut, setCakeCut] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const celebrate = () => {
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
    });
  };

  // Grand fireworks finale
  useEffect(() => {
    if (screen !== 7) return;

    const firework = () => {
      confetti({
        particleCount: 80,
        spread: 100,
        startVelocity: 45,
        origin: {
          x: Math.random() * 0.8 + 0.1,
          y: Math.random() * 0.5,
        },
      });
    };

    firework();
    const interval = setInterval(firework, 1500);

    return () => clearInterval(interval);
  }, [screen]);

  const startWebsite = async (withMusic: boolean) => {
    if (withMusic && audioRef.current) {
      try {
        await audioRef.current.play();
        setMusicPlaying(true);
      } catch {
        setMusicPlaying(false);
      }
    }
    setScreen(1);
  };

  const blowCandle = (id: number) => {
    if (candles.includes(id)) return;

    const updated = [...candles, id];
    setCandles(updated);

    if (updated.length === 3) {
      setTimeout(() => {
        celebrate();
        setTimeout(() => setScreen(2), 1800);
      }, 500);
    }
  };

  const cutCake = () => {
    if (cakeCut) return;

    setCakeCut(true);
    celebrate();

    setTimeout(() => setScreen(3), 2200);
  };

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (musicPlaying) {
      audioRef.current.pause();
      setMusicPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setMusicPlaying(true);
      } catch {
        alert("Please check your music file.");
      }
    }
  };

  const nextScreen = (next: number) => {
    setScreen(next);
    if (next === 7) celebrate();
  };

  const replay = () => {
    setScreen(0);
    setCandles([]);
    setCakeCut(false);
    setLetterOpen(false);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#fff5f0] text-[#60474c]">
      <audio ref={audioRef} loop>
        <source src="/music/birthday.mp3" type="audio/mpeg" />
      </audio>

      {/* MUSIC CONTROL */}
      {screen > 0 && (
        <button
          onClick={toggleMusic}
          className="fixed right-5 top-5 z-50 flex items-center gap-2 rounded-full border border-pink-200 bg-white/90 px-4 py-3 text-pink-700 shadow-lg backdrop-blur"
        >
          {musicPlaying ? <Pause size={17} /> : <Music size={17} />}
          <span className="text-xs font-semibold">
            {musicPlaying ? "Pause" : "Music"}
          </span>
        </button>
      )}

      <AnimatePresence mode="wait">

        {/* SCREEN 1: WELCOME */}
        {screen === 0 && (
          <motion.section
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8 }}
            className="relative flex min-h-screen items-center justify-center px-5"
          >
            <div className="absolute left-[18%] top-[20%] text-xl">🌸</div>
            <div className="absolute right-[18%] top-[25%] text-xl">✨</div>
            <div className="absolute bottom-[20%] right-[20%] text-xl">💗</div>

            <div className="w-full max-w-md text-center">
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="mb-8 text-7xl"
              >
                🐰🎁🧸
              </motion.div>

              <p className="text-[10px] font-bold tracking-[4px] text-[#bc8293]">
                A LITTLE SURPRISE FOR YOU
              </p>

              <h1 className="mt-5 font-serif text-3xl leading-relaxed md:text-4xl">
                Your Dad made
                <br />
                something special for you.
              </h1>

              <p className="mt-5 text-sm text-[#ad9295]">
                A little gift filled with love ❤️
              </p>

              <button
                onClick={() => startWebsite(true)}
                className="mt-10 flex w-full items-center justify-center gap-3 rounded-full bg-[#a83e68] px-7 py-4 font-semibold text-white shadow-xl transition hover:scale-105"
              >
                <Play size={18} />
                Start with Music
              </button>

              <button
                onClick={() => startWebsite(false)}
                className="mt-5 text-sm text-[#987b83] underline"
              >
                Continue without sound
              </button>

              <p className="mt-10 font-serif text-sm italic text-[#b99ca2]">
                Made with endless love, just for you.
              </p>

              <p className="mt-3 text-xs tracking-widest text-[#c39ca6]">
                {NAME}
              </p>
            </div>
          </motion.section>
        )}

        {/* SCREEN 2: BLOW CANDLES */}
        {screen === 1 && (
          <motion.section
            key="candles"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex min-h-screen items-center justify-center px-5"
          >
            {[
              ["left-[18%]", "bg-pink-300"],
              ["left-[35%]", "bg-amber-200"],
              ["left-[55%]", "bg-teal-200"],
              ["left-[78%]", "bg-purple-200"],
            ].map(([position, color], i) => (
              <motion.div
                key={i}
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 3 + i, repeat: Infinity }}
                className={`absolute top-8 ${position}`}
              >
                <div className={`h-7 w-5 rounded-full ${color}`} />
                <div className="mx-auto h-5 w-px bg-gray-300" />
              </motion.div>
            ))}

            <div className="flex w-full max-w-md flex-col items-center text-center">
              <p className="rounded-full border border-pink-200 bg-white/70 px-5 py-2 font-serif text-sm text-pink-700">
                Happy Birthday, Aarnnavie!
              </p>

              <h1 className="mt-7 font-serif text-3xl">
                Make a wish...
              </h1>

              <p className="mt-4 text-sm text-[#997b81]">
                Tap all three candles
              </p>

              <div className="relative mt-20">
                <div className="absolute -top-[68px] left-1/2 z-20 flex -translate-x-1/2 gap-5">
                  {[0, 1, 2].map((id) => (
                    <button
                      key={id}
                      onClick={() => blowCandle(id)}
                      disabled={candles.includes(id)}
                      className="relative flex h-16 w-5 items-start justify-center"
                      aria-label={`Blow out candle ${id + 1}`}
                    >
                      {!candles.includes(id) && (
                        <motion.span
                          animate={{
                            opacity: [1, 0.6, 1],
                            scale: [1, 1.2, 1],
                          }}
                          transition={{ duration: 0.7, repeat: Infinity }}
                          className="absolute -top-6 text-2xl"
                        >
                          🔥
                        </motion.span>
                      )}

                      <span
                        className={`h-14 w-4 rounded-sm ${
                          candles.includes(id)
                            ? "bg-gray-300"
                            : "bg-gradient-to-r from-pink-300 via-white to-pink-400"
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-[120px] leading-none"
                >
                  🎂
                </motion.div>
              </div>

              <p className="mt-8 font-serif text-lg text-[#79535c]">
                {candles.length === 3
                  ? "Your wish is on its way! ✨"
                  : `Tap each candle · ${3 - candles.length} left`}
              </p>

              <div className="mt-7 flex gap-3">
                {[0, 1, 2].map((id) => (
                  <div
                    key={id}
                    className={`h-2.5 w-9 rounded-full ${
                      candles.includes(id) ? "bg-pink-600" : "bg-pink-200"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* SCREEN 3: CUT THE CAKE */}
        {screen === 2 && (
          <motion.section
            key="cake"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="relative flex min-h-screen items-center justify-center px-5"
          >
            <div className="absolute left-10 top-20 text-2xl opacity-40">🌸</div>
            <div className="absolute right-12 top-32 text-2xl opacity-40">✨</div>

            <div className="flex w-full max-w-md flex-col items-center text-center">
              <p className="text-[10px] font-bold tracking-[4px] text-pink-500">
                A LITTLE BIRTHDAY MAGIC
              </p>

              <h1 className="mt-5 font-serif text-3xl md:text-4xl">
                Now cut the cake!
              </h1>

              <p className="mt-4 text-sm text-[#a1878b]">
                A special celebration for Aarnnavie ❤️
              </p>

              <motion.div
                animate={
                  cakeCut
                    ? { scale: [1, 1.12, 1] }
                    : { y: [0, -8, 0], rotate: [-1, 1, -1] }
                }
                transition={{ duration: 3, repeat: Infinity }}
                className="mt-12 text-[130px] leading-none"
              >
                {cakeCut ? "🍰" : "🎂"}
              </motion.div>

              {!cakeCut ? (
                <button
                  onClick={cutCake}
                  className="mt-9 rounded-full bg-[#a83e68] px-10 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-105"
                >
                  🔪 Tap to cut
                </button>
              ) : (
                <div className="mt-9">
                  <h2 className="font-serif text-2xl font-bold text-pink-600">
                    Cake Cut Successfully! 🎉
                  </h2>
                  <p className="mt-4 text-sm text-[#8e6d77]">
                    A slice of happiness is waiting inside.
                  </p>
                </div>
              )}

              <p className="mt-8 font-serif text-xs italic text-[#a58b91]">
                A slice of happiness is waiting inside.
              </p>
            </div>
          </motion.section>
        )}

        {/* SCREEN 4: BIRTHDAY REVEAL */}
        {screen === 3 && (
          <motion.section
            key="reveal"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex min-h-screen items-center justify-center px-5 py-12"
          >
            <div className="flex w-full max-w-lg flex-col items-center text-center">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="mb-7"
              >
                <img
                  src="/images/memory1.png"
                  alt="Aarnnavie Kommalapati"
                  className="h-56 w-56 rounded-full border-4 border-white object-cover shadow-xl md:h-72 md:w-72"
                />
              </motion.div>

              <p className="text-[10px] font-bold tracking-[4px] text-[#bc8293]">
                A DAY MADE EXTRA SPECIAL
              </p>

              <h1 className="mt-5 font-serif text-4xl leading-tight md:text-6xl">
                Happy Birthday,
                <span className="mt-2 block italic text-[#ad5579]">
                  Aarnnavie!
                </span>
              </h1>

              <div className="mt-7 h-px w-20 bg-pink-300" />

              <p className="mt-7 max-w-sm font-serif text-sm italic leading-8 text-[#987b83]">
                {birthdayMessage}
              </p>

              <p className="mt-8 font-serif text-sm text-[#ad758b]">
                Made with endless love, just for you. ❤️
              </p>

              <p className="mt-3 text-xs tracking-widest text-[#c39ca6]">
                {NAME.toUpperCase()}
              </p>

              <button
                onClick={() => nextScreen(4)}
                className="mt-10 flex items-center gap-3 rounded-full bg-[#a83e68] px-8 py-4 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
              >
                Continue the surprise <ArrowRight size={17} />
              </button>
            </div>
          </motion.section>
        )}

        {/* SCREEN 5: FAMILY WARMTH */}
        {screen === 4 && (
          <motion.section
            key="family"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex min-h-screen items-center justify-center px-5 py-16"
          >
            <div className="w-full max-w-xl text-center">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="mb-7 flex justify-center gap-3 text-5xl"
              >
                🐰 🧸 🐻
              </motion.div>

              <div className="mb-5 inline-block rounded-full border border-pink-200 bg-white/70 px-5 py-2 text-xs text-pink-600">
                💛 FOR YOU
              </div>

              <h1 className="font-serif text-3xl leading-tight md:text-5xl">
                Family warmth,
                <span className="block italic text-[#ad5579]">
                  wrapped in magic.
                </span>
              </h1>

              <p className="mb-8 mt-5 text-sm text-[#987c83]">
                A tiny celebration from the people who love you most. 💐
              </p>

              <div className="rounded-3xl border border-pink-200 bg-white/75 p-8 shadow-lg">
                <div className="mb-5 text-5xl">❤️</div>

                <p className="mb-4 text-xs font-bold tracking-[3px] text-pink-500">
                  YOUR FAMILY'S LOVE
                </p>

                <h2 className="mb-5 font-serif text-2xl">
                  You are our greatest blessing!
                </h2>

                <p className="text-sm leading-8 text-[#806970]">
                  You bring happiness into our lives in ways words cannot
                  describe. Keep smiling, keep dreaming, and keep shining.
                  We are always proud of you and will always be there for you.
                </p>

                <p className="mt-6 font-serif text-xl italic text-[#ad5579]">
                  With endless love ❤️
                </p>
              </div>

              <button
                onClick={() => nextScreen(5)}
                className="mt-9 flex items-center justify-center gap-3 rounded-full bg-[#a83e68] px-8 py-4 text-sm font-semibold text-white shadow-lg transition hover:scale-105 mx-auto"
              >
                Read Dad's secret letter <ArrowRight size={17} />
              </button>
            </div>
          </motion.section>
        )}

        {/* SCREEN 6: SECRET LETTER FROM DAD */}
        {screen === 5 && (
          <motion.section
            key="letter"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex min-h-screen items-center justify-center px-5 py-16"
          >
            <div className="w-full max-w-xl text-center">
              <div className="mb-5 text-5xl">💌</div>

              <p className="mb-4 text-xs font-bold tracking-[4px] text-pink-500">
                A SPECIAL MESSAGE
              </p>

              <h1 className="mb-4 font-serif text-4xl">
                A letter from Dad
              </h1>

              <p className="mb-8 text-sm text-[#987b83]">
                There are some feelings that words can never fully express.
              </p>

              <motion.div
                animate={letterOpen ? { scale: 1 } : { scale: [1, 1.02, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="rounded-3xl border border-pink-200 bg-white/80 p-8 shadow-xl"
              >
                {!letterOpen ? (
                  <>
                    <div className="mb-5 text-7xl">✉️</div>
                    <h2 className="font-serif text-2xl">
                      A little letter, just for you.
                    </h2>
                    <p className="mt-3 text-sm text-[#987b83]">
                      Open this special message from your Dad.
                    </p>

                    <button
                      onClick={() => setLetterOpen(true)}
                      className="mt-8 rounded-full bg-[#a83e68] px-8 py-4 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
                    >
                      <span className="flex items-center gap-2">
                        <Mail size={17} /> Open my letter
                      </span>
                    </button>
                  </>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <p className="mb-6 font-serif text-2xl text-[#ad5579]">
                      My dear Aarnnavie, ❤️
                    </p>

                    <p className="text-left text-sm leading-8 text-[#806970]">
                      From the moment you came into my life, you filled it
                      with a happiness I cannot describe.
                      <br /><br />
                      Watching you grow, follow your dreams, teach with
                      passion, and dance with joy makes me incredibly proud.
                      <br /><br />
                      Always believe in yourself. Be brave, be kind, and never
                      stop smiling. No matter where life takes you, remember
                      that your Dad will always be cheering for you.
                      <br /><br />
                      May every dream in your heart come true.
                    </p>

                    <p className="mt-7 font-serif text-xl italic text-[#ad5579]">
                      Forever your loving Dad. ❤️
                    </p>
                  </motion.div>
                )}
              </motion.div>

              <button
                onClick={() => nextScreen(6)}
                className="mx-auto mt-9 flex items-center gap-3 rounded-full bg-[#a83e68] px-8 py-4 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
              >
                See your beautiful memories <ArrowRight size={17} />
              </button>
            </div>
          </motion.section>
        )}

        {/* SCREEN 7: PHOTO MEMORIES GALLERY */}
        {screen === 6 && (
          <motion.section
            key="gallery"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex min-h-screen items-center justify-center px-5 py-16"
          >
            <div className="w-full max-w-5xl text-center">
              <div className="mb-5 text-5xl">📸</div>

              <p className="mb-4 text-xs font-bold tracking-[4px] text-pink-500">
                LITTLE MOMENTS, BIG MEMORIES
              </p>

              <h1 className="font-serif text-4xl md:text-5xl">
                Beautiful memories
              </h1>

              <p className="mb-10 mt-4 text-sm text-[#987b83]">
                Every picture tells a story. Every memory is precious. ❤️
              </p>

              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
                {memories.map((src, index) => (
                  <motion.div
                    key={src}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.12 }}
                    whileHover={{ scale: 1.04, rotate: index % 2 ? 1 : -1 }}
                    className="overflow-hidden rounded-2xl border-4 border-white bg-white shadow-lg"
                  >
                    <img
                      src={src}
                      alt={`Aarnnavie memory ${index + 1}`}
                      className="aspect-[4/5] w-full object-cover"
                      loading="lazy"
                    />
                  </motion.div>
                ))}
              </div>

              <p className="mt-9 font-serif text-lg italic text-[#ad5579]">
                More than pictures, these are moments of happiness. 💗
              </p>

              <button
                onClick={() => nextScreen(7)}
                className="mx-auto mt-9 flex items-center gap-3 rounded-full bg-[#a83e68] px-8 py-4 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
              >
                Let's celebrate! <Sparkles size={17} />
              </button>
            </div>
          </motion.section>
        )}

        {/* SCREEN 8: GRAND FIREWORKS FINALE */}
        {screen === 7 && (
          <motion.section
            key="finale"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-16"
          >
            {Array.from({ length: 16 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: "110vh", opacity: 0 }}
                animate={{
                  y: "-110vh",
                  opacity: [0, 1, 0],
                  x: [0, Math.sin(i) * 70, 0],
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 5 + (i % 4),
                  delay: i * 0.2,
                  repeat: Infinity,
                }}
                className="pointer-events-none absolute text-3xl"
                style={{
                  left: `${(i * 17) % 95}%`,
                }}
              >
                {["✨", "💗", "🌸", "⭐", "🎉"][i % 5]}
              </motion.div>
            ))}

            <div className="relative z-10 w-full max-w-2xl text-center">
              <motion.div
                animate={{ scale: [1, 1.15, 1], rotate: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="mb-7 text-7xl md:text-8xl"
              >
                🎆🎂🎆
              </motion.div>

              <p className="mb-5 text-xs font-bold tracking-[5px] text-pink-500">
                THE CELEBRATION NEVER ENDS
              </p>

              <h1 className="font-serif text-5xl leading-tight text-[#60474c] md:text-7xl">
                Happy Birthday
                <span className="mt-3 block italic text-[#ad5579]">
                  Aarnnavie!
                </span>
              </h1>

              <div className="mx-auto my-8 h-px w-28 bg-pink-300" />

              <p className="mx-auto max-w-lg font-serif text-lg leading-9 text-[#987b83]">
                May your life sparkle with happiness, your dreams turn into
                reality, and your heart always dance with joy.
                You are loved more than words can say. ❤️
              </p>

              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="my-9 text-5xl"
              >
                💖
              </motion.div>

              <p className="font-serif text-xl italic text-[#ad5579]">
                With endless love, from Dad.
              </p>

              <p className="mt-3 text-xs tracking-[3px] text-[#c39ca6]">
                {NAME.toUpperCase()}
              </p>

              <button
                onClick={replay}
                className="mx-auto mt-12 flex items-center gap-2 rounded-full border border-pink-300 bg-white/80 px-7 py-3 text-sm text-pink-700 shadow-md transition hover:scale-105"
              >
                <RotateCcw size={16} /> Replay birthday surprise
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
