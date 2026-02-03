"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";

export default function Home() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const [position, setPosition] = useState({ top: "50%", left: "50%" });
  
  // HÄR: Håller koll på vilken av era bilder som ska visas (börjar på 0)
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Lista på era bilder (Se till att dessa finns i public-mappen)
  const coupleImages = [
    "/oss.jpg",
    "/oss2.jpg",
    "/oss3.jpg",
    "/oss4.jpg",
    "/oss5.jpg",
    "/oss6.jpg"
  ];

  const fireConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      zIndex: 9999,
    });
  };

  const handleYesClick = () => {
    setYesPressed(true);
    fireConfetti();
  };

  const handleImageClick = () => {
    fireConfetti();
    // Byt till nästa bild i listan. %-tecknet gör att den börjar om från 0 när den nått slutet.
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % coupleImages.length);
  };

  const moveButton = () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);

    setPosition({
      top: `${y}px`,
      left: `${x}px`,
    });

    setNoCount(noCount + 1);
  };

  const getNoButtonText = () => {
    const phrases = [
      "Nej",
      "Är du säker?",
      "Men hallå?",
      "Du får inte!",
      "Du krossar mitt hjärta 💔",
      "Du gör mig ledsen....",
      "Sluta jaga mig!",
      "Du är skyldig mig en massage nu...",
      "Tryck på JA istället!",
    ];
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen -mt-16 selection:bg-rose-600 selection:text-white bg-rose-50 overflow-hidden relative">
      
      {/* Bakgrundshjärtan */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-30">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: "100vh", x: Math.random() * 100 + "vw", opacity: 0 }}
            animate={{ y: "-10vh", opacity: [0, 1, 0] }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear",
            }}
            className="absolute text-4xl"
          >
            ❤️
          </motion.div>
        ))}
      </div>

      <div className="z-10 text-center w-full max-w-2xl px-4">
        {yesPressed ? (
          /* JA-SIDAN */
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <div className="relative group cursor-pointer" onClick={handleImageClick}>
              <motion.img
                key={currentImageIndex} // Detta gör att animationen körs varje gång bilden byts
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                src={coupleImages[currentImageIndex]} // Hämtar bilden från listan
                alt="Happy couple"
                className="h-auto w-auto max-w-full max-h-[400px] mx-auto mb-4 rounded-xl shadow-2xl object-contain hover:scale-105 transition-transform duration-200 border-4 border-white"
              />
              <p className="text-sm text-rose-400 mb-8 animate-pulse font-medium">(Klicka på bilden för fler! 🎉)</p>
            </div>

            <h1 className="text-4xl md:text-6xl font-black text-rose-600 mb-4 drop-shadow-sm">
              Yippie!! ❤️
            </h1>
            <p className="text-xl text-rose-800 font-medium">Jag visste att du skulle säga ja! 🥰 Jag älskar dig!❤️</p>
          </motion.div>
        ) : (
          /* FRÅGE-SIDAN */
          <>
            <img
              src="/bjorn.gif"
              alt="Bear"
              className="h-[200px] mx-auto mb-8 rounded-xl shadow-xl border-4 border-white"
            />
            
            <h1 className="text-3xl md:text-5xl font-black text-rose-600 text-center mb-12 drop-shadow-sm">
              Vill du bli min Valentine?
            </h1>
            
            <div className="flex items-center justify-center gap-6 w-full h-20 relative">
              
              {/* NY SNYGG JA-KNAPP */}
              <button
                className="
                  bg-gradient-to-r from-green-400 to-green-600 
                  text-white font-black py-4 px-10 
                  rounded-full shadow-lg 
                  transform transition hover:scale-110 hover:shadow-2xl 
                  text-xl tracking-widest uppercase border-b-4 border-green-700 active:border-b-0 active:translate-y-1
                "
                onClick={handleYesClick}
              >
                JA!
              </button>

              {/* NY SNYGG NEJ-KNAPP */}
              <button
                className="
                  bg-gradient-to-r from-red-400 to-red-600 
                  text-white font-black py-4 px-10 
                  rounded-full shadow-lg 
                  text-xl tracking-widest uppercase border-b-4 border-red-800
                "
                style={
                  noCount === 0
                    ? {}
                    : {
                        position: "fixed",
                        top: position.top,
                        left: position.left,
                        transition: "top 0.2s, left 0.2s"
                      }
                }
                onMouseEnter={moveButton}
                onClick={moveButton}
              >
                {getNoButtonText()}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}