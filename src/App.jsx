import './App.css'
import Header from './components/Header'
import MainContent from './components/MainContent'
import Footer from './components/Footer'
import UserProvider from './context/UserProvider'

function App() {
  return (
    <UserProvider>
      <div className="app-shell">
        <Header />
        <MainContent />
        <Footer />
      </div>
    </UserProvider>
  )
}

export default App
