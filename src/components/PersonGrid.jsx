import { motion } from 'framer-motion'
import PersonCard from './PersonCard'

const PersonGrid = ({ people, onPersonClick }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <section className="py-16 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-800 mb-4">
            Galeria dos Imortais
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-4"></div>
          <p className="text-lg font-sans text-stone-600 italic">
            Explore as vidas e legados daqueles que transcenderam o tempo
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
        >
          {people.map((person) => (
            <PersonCard 
              key={person.id} 
              person={person} 
              onClick={() => onPersonClick(person)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default PersonGrid

