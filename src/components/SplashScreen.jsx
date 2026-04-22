import { AnimatePresence, motion as MotionTag } from 'framer-motion'
import { useEffect, useState } from 'react'

function SplashScreen({ children }) {
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence>
        {showSplash && (
          <MotionTag.div
            initial={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(8px)' }}
            transition={{ duration: 0.7, ease: 'easeInOut' }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[radial-gradient(circle_at_top,#5B2C6F_0%,#09060f_45%,#020104_100%)]"
          >
            <div className="text-center">
              <MotionTag.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-4xl font-bold text-white md:text-6xl"
              >
                <span className="neon-text">Gunjan Malhotra</span>
              </MotionTag.h1>
              <MotionTag.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="mt-4 text-lg text-[#BB8FCE]"
              >
                Engineering Intelligence. Delivering Quality.
              </MotionTag.p>
              <MotionTag.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="mt-2 text-xs uppercase tracking-[0.35em] text-white/75"
              >
                AI | Automation | Innovation
              </MotionTag.p>
              <div className="mx-auto mt-10 h-1 w-56 overflow-hidden rounded-full bg-white/15">
                <MotionTag.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 2.2, ease: 'easeInOut' }}
                  className="h-full bg-gradient-to-r from-[#7D3C98] via-[#BB8FCE] to-[#F5B7B1]"
                />
              </div>
            </div>
          </MotionTag.div>
        )}
      </AnimatePresence>
      {children}
    </>
  )
}

export default SplashScreen
