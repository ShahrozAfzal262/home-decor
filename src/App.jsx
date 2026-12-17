import { UIProvider } from './context/UIContext'
import Showcase from './components/Showcase'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Products from './components/Products'
import Statement from './components/Statement'
import Showcase2 from './components/Showcase2'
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
      <Showcase>
        <Hero />
        <About id="model" />
        <Products />
      </Showcase>
      <Statement />
      <Showcase2 />
      <Story />
      <ArrivalSlider />
      <Footer />

      <ProductModal />
      <PreorderModal />
      <BagDrawer />
      <FloatingBag />
    </UIProvider>
  )
}

export default App
