import { motion } from 'framer-motion'

const PersonCard = ({ person, onClick }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ 
        y: -10, 
        boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
        transition: { duration: 0.3 }
      }}
      onClick={onClick}
      className="bg-white rounded-lg overflow-hidden shadow-lg cursor-pointer border-2 border-stone-200 hover:border-gold transition-all duration-300"
    >
      <div className="relative h-48 bg-gradient-to-br from-stone-200 to-stone-300 flex items-center justify-center overflow-hidden">
        <img 
          src={person.image} 
          alt={person.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      </div>
      
      <div className="p-6">
        <h3 className="text-2xl font-serif font-bold text-stone-800 mb-2 text-center">
          {person.name}
        </h3>
        <div className="w-12 h-0.5 bg-gold mx-auto mb-3"></div>
        <p className="text-sm font-sans text-stone-600 text-center line-clamp-3">
          {person.bio}
        </p>
      </div>
      
      <div className="px-6 pb-6">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-gradient-to-r from-stone-700 to-stone-800 text-marble font-sans py-2 rounded-md hover:from-gold hover:to-bronze transition-all duration-300"
        >
          <span className='text-slate-900'>Ver Detalhes</span>
        </motion.button>
      </div>
    </motion.div>
  )
}

export default PersonCard

