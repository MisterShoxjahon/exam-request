import Carbrands from "./pages/Carbrands"
import Collections from "./pages/Collections"
import Header from "./components/layout/Header"
import Hero from "./pages/Hero"
import PromotionalBanner from "./pages/PromotionalBanner"
import Slides from "./pages/Slides"
import { useEffect } from 'react'
import Aos from 'aos'
import 'aos/dist/aos.css'
import Partners from "./pages/Partners"
import Beleive from "./pages/Beleive"
import Replies from "./pages/Replies"
import Company from "./pages/Company"
import Blog from "./pages/Blog"
import Auto from "./pages/Auto"
import FooterTop from '../src/components/layout/FooterTop'
import FooterMiddle from '../src/components/layout/FooterMiddle'
import FooterBottom from '../src/components/layout/FooterBottom'
import CarForm from "./pages/CarForm"
import 'swiper/css';
import { Route, Routes, useLocation } from "react-router-dom"
import { ToastContainer } from "react-toastify"
import Carcard from "./components/lib/sortArray.tsx/Carcard"
import Information from "./pages/Information"
import Salon from "./pages/Salon"
import Population from "./pages/Population"
import LikePage from "./pages/LikePage"
import CartPage from "./pages/CartPage"

const App = () => {
  useEffect(() => {
    Aos.init()
  }, [])

  const HomePage = () => {
    return (
      <>
        <Hero />
        <Carbrands />
        <Carcard />
        <Collections />
        <PromotionalBanner />
        <Slides />
        <CarForm />
        <Partners />
        <Beleive />
        <Replies />
        <Company />
        <Blog />
        <Auto />
      </>
    )
  }
  const About = () => {
    return (
      <>
        <Information />
        <Salon />
        <Population />
      </>
    )
  }

  const FooterWrapper = () => {
    const location = useLocation()
    const isHomePage = location.pathname === '/' || location.pathname === '/дом'

    return (
      <>
        <FooterTop />
        {isHomePage && <FooterMiddle />}
        {isHomePage && <FooterBottom />}
      </>
    )
  }

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="дом" element={<HomePage />} />
        <Route path="компания" element={<About />} />
        <Route path="/избранные" element={<LikePage />} />
        <Route path="/корзина" element={<CartPage />} />
      </Routes>
      <FooterWrapper />

      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  )
}

export default App
