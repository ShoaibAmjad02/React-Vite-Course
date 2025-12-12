import './App.css'
import Navbar from './components/navbar'
import Banner from './assets/Banner.png'
import About from './components/about'

function App() {
  return (
    <>
      <Navbar/>
      <img src={Banner} alt="" className='banner' />
      <About/>
    </>
  )
}

export default App
