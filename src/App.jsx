import { useState } from 'react'
import { motion } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import PersonGrid from './components/PersonGrid'
import PersonModal from './components/PersonModal'
import Footer from './components/Footer'
import peopleData from './data/people.json'

function App() {
  const [selectedPerson, setSelectedPerson] = useState(null)
  const [people] = useState(peopleData)

  const openModal = (person) => {
    setSelectedPerson(person)
  }

  const closeModal = () => {
    setSelectedPerson(null)
  }

  const openRandomPerson = () => {
    const randomIndex = Math.floor(Math.random() * people.length)
    setSelectedPerson(people[randomIndex])
  }

  return (
    <div className="min-h-screen">
      <Header />
      <Hero onRandomClick={openRandomPerson} />
      <PersonGrid people={people} onPersonClick={openModal} />
      {selectedPerson && (
        <PersonModal person={selectedPerson} onClose={closeModal} />
      )}
      <Footer />
    </div>
  )
}

export default App

