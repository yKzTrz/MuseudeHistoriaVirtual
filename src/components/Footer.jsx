import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-stone-800 via-stone-700 to-stone-800 text-marble py-12 mt-20">
      <div className="container mx-auto px-6">
        <div className="text-center">
          {/* Decorative top border */}
          <div className="flex items-center justify-center mb-8">
            <div className="w-24 h-0.5 bg-gold"></div>
            <div className="w-3 h-3 bg-gold rounded-full mx-4"></div>
            <div className="w-24 h-0.5 bg-gold"></div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-serif font-bold mb-4 text-gold">
              Museu da Sabedoria e História
            </h3>
            <p className="text-lg font-sans italic text-stone-300 mb-6 text-slate-900">
              "A sabedoria é a única riqueza que os tiranos não podem expropriar."
            </p>
            <p className="text-sm font-sans text-stone-400 text-slate-900">
              © {new Date().getFullYear()} - Preservando o legado dos grandes pensadores.
            </p>
          </motion.div>

          {/* Greek pattern decoration */}
          <div className="mt-8 flex justify-center space-x-2">
            {[...Array(15)].map((_, i) => (
              <div key={i} className="w-2 h-2 bg-gold/30 rotate-45"></div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

