import { useState, useCallback } from 'react'

const staticTranslations = {
  'nav-home': 'Home',
  'nav-frontend': 'Front-end Skills',
  'nav-backend': 'Back-end Skills', 
  'nav-portfolio': 'Portfolio',
  'nav-contact': 'Contact',
  
  'home-subtitle': 'Software Engineer',
  'home-description': 'Software Engineering student, passionate about technology, web development and creating solutions that combine logic, creativity and functionality. This space reflects my learning, projects and the way I transform ideas into code.',
  'button-portfolio': 'Portfolio',
  'button-contact': 'Contact',
  
  'portfolio-coming-soon': 'Portfolio Section (Coming Soon)',
  'contact-coming-soon': 'Contact Section (Coming Soon)'
}

const useTranslation = () => {
  const [isTranslating, setIsTranslating] = useState(false)

  const translateText = useCallback((text, key) => {
    if (!text || !isTranslating) return text
    return staticTranslations[key] || text
  }, [isTranslating])

  const toggleTranslation = useCallback(() => {
    setIsTranslating(prev => !prev)
  }, [])

  return {
    isTranslating,
    isApiAvailable: true,
    translateText,
    toggleTranslation
  }
}

export default useTranslation