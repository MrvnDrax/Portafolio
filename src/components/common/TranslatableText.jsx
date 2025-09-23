import { useTranslation } from '../../context/TranslationContext'

const TranslatableText = ({ 
  children, 
  translationKey, 
  as: Component = 'span',
  className = '',
  ...props 
}) => {
  const { translateText } = useTranslation()
  
  const displayText = typeof children === 'string' 
    ? translateText(children, translationKey)
    : children

  return (
    <Component className={className} {...props}>
      {displayText}
    </Component>
  )
}

export default TranslatableText