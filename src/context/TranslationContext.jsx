import React, { createContext, useContext } from 'react'
import useTranslationHook from '../hooks/useTranslation'

const TranslationContext = createContext()

export const TranslationProvider = ({ children }) => {
  const translationState = useTranslationHook()

  return (
    <TranslationContext.Provider value={translationState}>
      {children}
    </TranslationContext.Provider>
  )
}

export const useTranslation = () => {
  const context = useContext(TranslationContext)
  if (!context) {
    throw new Error('useTranslation must be used within a TranslationProvider')
  }
  return context
}

export default TranslationContext