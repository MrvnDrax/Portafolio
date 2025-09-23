import './App.css'
import Footer from './components/footer/Footer'
import Navbar from './components/navbar/Navbar'
import Origen from './components/main/Origen'
import { TranslationProvider } from './context/TranslationContext'

function App() {
  return (
    <TranslationProvider>
      <div className="layout">
        <Navbar />
        <Origen />
        <Footer />
      </div>
    </TranslationProvider>
  )
}

export default App
