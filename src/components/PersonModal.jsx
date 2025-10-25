import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'

const PersonModal = ({ person, onClose }) => {
  useEffect(() => {
    // Prevent scrolling when modal is open
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  }

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 300
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: 50,
      transition: {
        duration: 0.3
      }
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
      >
        <motion.div
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={(e) => e.stopPropagation()}
          className="bg-gradient-to-br from-marble to-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border-4 border-gold/30 my-8"
        >
          {/* Header with image */}
          <div className="relative h-64 bg-gradient-to-br from-stone-300 to-stone-400 rounded-t-2xl overflow-hidden">
            <img 
              src={person.image} 
              alt={person.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            
            {/* Close button */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white text-2xl hover:bg-white/30 transition-all"
            >
              ×
            </motion.button>
            
            {/* Name overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-2">
                {person.name}
              </h2>
              <div className="w-24 h-1 bg-gold"></div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Biography */}
            <div className="mb-8">
              <h3 className="text-2xl font-serif font-bold text-stone-800 mb-4 flex items-center">
                <span className="text-gold mr-2">📜</span> Biografia
              </h3>
              <p className="text-lg font-sans text-stone-700 leading-relaxed">
                {person.bio}
              </p>
            </div>

            {/* Quotes */}
            {person.quotes && person.quotes.length > 0 && (
              <div className="mb-8">
                <h3 className="text-2xl font-serif font-bold text-stone-800 mb-4 flex items-center">
                  <span className="text-gold mr-2">💭</span> Citações Marcantes
                </h3>
                <div className="space-y-4">
                  {person.quotes.map((quote, index) => (
                    <motion.blockquote
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.2 }}
                      className="border-l-4 border-gold pl-6 py-3 bg-white/50 rounded-r-lg"
                    >
                      <p className="text-lg font-sans italic text-stone-700">
                        "{quote}"
                      </p>
                    </motion.blockquote>
                  ))}
                </div>
              </div>
            )}

            {/* Decorative divider */}
            <div className="flex items-center justify-center my-8">
              <div className="w-16 h-0.5 bg-gold"></div>
              <div className="w-3 h-3 bg-gold rounded-full mx-4"></div>
              <div className="w-16 h-0.5 bg-gold"></div>
            </div>

            {/* Close button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              className="w-full bg-gradient-to-r from-stone-700 to-stone-800 text-marble font-serif font-bold text-lg py-4 rounded-lg hover:from-gold hover:to-bronze transition-all duration-300 shadow-lg"
            >
              <span className='text-slate-900'>Voltar ao Museu</span>
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default PersonModal

