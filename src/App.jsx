import { UIProvider } from './context/UIContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Products from './components/Products'
import Statement from './components/Statement'
import RoomFeature from './components/RoomFeature'
import Story from './components/Story'
import ArrivalSlider from './components/ArrivalSlider'
import Footer from './components/Footer'
import ProductModal from './components/ProductModal'
import PreorderModal from './components/PreorderModal'
import BagDrawer from './components/BagDrawer'
import FloatingBag from './components/FloatingBag'

function App() {
  return (
    <UIProvider>
      <Navbar fixed />
      <main className="site" id="top">
        <Hero />
        <About id="model" />
        <Products />
        <Statement />
        <RoomFeature />
        <Story />
        <ArrivalSlider />
      </main>
      <Footer />

      <ProductModal />
      <PreorderModal />
      <BagDrawer />
      <FloatingBag />
    </UIProvider>
  )
}

export default App
