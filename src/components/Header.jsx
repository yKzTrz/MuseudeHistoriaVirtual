import { motion } from 'framer-motion'

const Header = () => {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="bg-gradient-to-r from-stone-800 via-stone-700 to-stone-800 text-marble shadow-2xl"
    >
      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-center space-x-4">
          <div className="w-1 h-12 bg-gold"></div>
          <h1 className="text-5xl md:text-6xl font-serif font-bold tracking-wider text-center">
            <span className="text-gold">Μ</span><span className='text-slate-900'>USEU DA</span> <span className="text-gold ">Σ</span><span className='text-slate-900'>ABEDORIA</span>
          </h1>
          <div className="w-1 h-12 bg-gold"></div>
        </div>
        <p className="text-center mt-4 text-lg font-sans text-stone-300 italic text-slate-900">
          Feito por Eduardo Silva Oliveira
        </p>
      </div>
    </motion.header>
  )
}

export default Header

