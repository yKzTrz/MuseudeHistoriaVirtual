import { motion } from 'framer-motion'

const Hero = ({ onRandomClick }) => {
  return (
    <section className="relative py-20 px-6 overflow-hidden">
      {/* Decorative columns */}
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-stone-300 to-transparent opacity-30"></div>
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-stone-300 to-transparent opacity-30"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="container mx-auto max-w-4xl text-center"
      >
        <div className="mb-8">
          <div className="inline-block border-t-2 border-b-2 border-gold py-2 px-8">
            <p className="text-gold text-sm tracking-widest font-sans uppercase">
              Bem-vindo ao Templo do Conhecimento
            </p>
          </div>
        </div>
        
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-800 mb-6 leading-tight">
          Onde o Passado Ilumina o Presente
        </h2>
        
        <p className="text-xl md:text-2xl font-sans text-stone-700 leading-relaxed mb-8 italic">
          "O conhecimento é a única riqueza que aumenta quando compartilhada. 
          Neste museu, celebramos aqueles que moldaram o pensamento humano, 
          desafiaram convenções e deixaram um legado eterno para as gerações futuras."
        </p>
        
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(212, 175, 55, 0.3)" }}
          whileTap={{ scale: 0.95 }}
          onClick={onRandomClick}
          className="bg-gradient-to-r from-gold to-bronze text-white font-serif font-bold text-lg px-8 py-4 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
        >
          ✨ Descobrir Pessoa Aleatória
        </motion.button>
        
        <div className="mt-12 flex justify-center space-x-8">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto bg-gold/20 rounded-full flex items-center justify-center mb-2">
              <span className="text-3xl">🏛️</span>
            </div>
            <p className="text-sm font-sans text-stone-600">Arquitetura</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto bg-gold/20 rounded-full flex items-center justify-center mb-2">
              <span className="text-3xl">📜</span>
            </div>
            <p className="text-sm font-sans text-stone-600">Filosofia</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto bg-gold/20 rounded-full flex items-center justify-center mb-2">
              <span className="text-3xl">🎨</span>
            </div>
            <p className="text-sm font-sans text-stone-600">Arte</p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero

