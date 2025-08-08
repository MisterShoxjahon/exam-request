
import location from '../../assets/icons/location.svg'
import clocks from '../../assets/icons/clocks.svg'
import whatsapp from '../../assets/icons/whatsapp.svg'
import auto from '../../assets/icons/auto.svg'
import phone from '../../assets/icons/phone.svg'
import Button from '../common/Button'
import heart from '../../assets/icons/heart.svg'
import { NavLink, useNavigate } from 'react-router-dom'
import cardIcon from '../../assets/icons/card.svg'
import lines from '../../assets/icons/lines.svg'
import search from '../../assets/icons/search.svg'
import { useSelector } from 'react-redux'
import { useState } from 'react'

const Header = () => {
  const navigate = useNavigate()
  const like = useSelector((state:any) => state.like.value) 
  const cart = useSelector((state:any) => state.cart.value)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <header>
      <div className="bg-gray-200 h-[33px] w-full flex items-center px-4 md:px-6 lg:px-8">
        <div className='hidden md:flex items-center space-x-1.5 md:pl-4 lg:pl-[90px]'>
          <img src={location} alt="location.svg" className="w-3 h-3 md:w-4 md:h-4" />
          <h4 className='font-normal text-[12px] md:text-[14px] lg:text-[16px] text-gray'>Россия, Москва, 38КМ МКАД, 6Бс1
          </h4>
        </div>
        <div className='hidden lg:flex items-center space-x-1.5 lg:pl-[100px]'>
          <img src={clocks} alt="clocks.svg" className="w-3 h-3 md:w-4 md:h-4" />
          <h4 className='font-normal text-[12px] md:text-[14px] lg:text-[16px] text-gray'>Время работы: c 08:00 до 21:00</h4>
        </div>
        <div className='flex items-center ml-auto md:ml-0 lg:pl-[300px]'>
          <img src={whatsapp} alt="whatsapp.svg" className="w-3 h-3 md:w-4 md:h-4" />
          <h4 className='font-normal text-[12px] md:text-[14px] lg:text-[16px] text-gray underline'>Whatsapp</h4>
        </div>
      </div>

      <nav className='mt-4 md:mt-6 lg:mt-[32px] px-4 md:px-6 lg:px-8'>
        <div className='flex flex-col md:flex-row md:justify-between md:items-center space-y-4 md:space-y-0'>
          <div className='xl:hidden'>
            <img 
              src={lines} 
              alt="menu" 
              className="cursor-pointer"
              onClick={toggleMobileMenu}
            />
          </div>
          <div onClick={() => navigate('/')} className='flex justify-center md:justify-start'>
            <img src={auto} alt="auto.svg" className="w-24 md:w-32 lg:w-auto" />
          </div>
          <div className='text-center md:text-left'>
            <h4 className='font-bold md:hidden text-[14px] md:text-[15px] lg:text-[16px] text-gray-900 w-full md:w-[160px] lg:w-[180px]'> <span className='text-white bg-red-600 px-[6px] md:px-[7px] lg:px-[8px] rounded-[8px] md:rounded-[9px] lg:rounded-[10px] text-[10px] md:text-[11px] lg:text-[12px]'>10 лет</span>   превосходим
              ваши ожидания</h4>
          </div>
          <div className='hidden xl:flex items-center space-x-2 md:space-x-6 lg:space-x-4'>
            <NavLink className='font-normal text-[12px] lg:text-[14px] text-red-600' to="/">Подбор авто</NavLink>
            <NavLink className='font-normal text-[12px] lg:text-[14px] text-black' to="компания">О компании</NavLink>
            <NavLink className='font-normal text-[12px] lg:text-[14px] text-black' to="/техцентр">Техцентр</NavLink>
            <NavLink className='font-normal text-[12px] lg:text-[14px] text-black' to='/отзывы'>Отзывы</NavLink>
            <NavLink className='font-normal text-[12px] lg:text-[14px] text-black' to="/контакты">Контакты</NavLink>
          </div>
          <div className='flex items-start space-x-2 justify-center md:justify-start'>
            <div className='w-[30px] h-[30px] md:w-[32px] md:h-[32px] lg:w-[35px] lg:h-[35px] rounded-[50%] bg-red-600 flex items-center justify-center md:hidden'>
              <img src={phone} alt="phone.svg" className="w-4 h-4 md:w-5 md:h-5" />
            </div>
            <div className='flex-col flex md:hidden lg:flex'>
              <span className='font-bold text-[18px] md:text-[20px] lg:text-[24px] uppercase text-black'>+7 (800) 551-94-31</span>
              <span className='font-normal text-[12px] md:text-[14px] lg:text-[16px] text-black uppercase'>+7 (495) 292-18-67</span>
            </div>
          </div>
          <div className='flex flex-col items-center md:items-start'>
            <Button width="180px" text="Обратный звонок" height="40px" />
            <div className='justify-center md:justify-end flex items-center space-x-10 md:space-x-6 pt-[20px] md:pt-[10px]'>
              <div onClick={() => navigate('/избранные')} className='relative'>
                <img src={heart} alt="heart.svg" className="w-5 h-5 md:w-6 md:h-6" />
                <div className='absolute bg-red-600 leading-tight px-[10px] rounded-[30%] -top-[10px] -right-[22px]'>
                  <span className='font-bold text-[16px] text-white'>{`${like.length}`}</span>
                </div>
              </div>
              <div onClick={() => navigate('/корзина')} className='relative'>
                <img src={cardIcon} alt="card.svg" className="w-5 h-5 md:w-6 md:h-6" />
                <div className='absolute bg-red-600 leading-tight px-[10px] rounded-[30%] -top-[10px] -right-[22px]'>
                  <span className='font-bold text-[16px] text-white'>{`${cart.length}`}</span>
                </div>
              </div>
              <div>
                <img className='w-5 h-5 md:w-6 md:h-6' src={search} alt={`${search}`} />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className='xl:hidden fixed top-0 left-0 w-full h-full bg-white z-50'>
            <div className='flex justify-between items-center p-4 border-b'>
              <div onClick={() => navigate('/')} className='flex justify-center'>
                <img src={auto} alt="auto.svg" className="w-24" />
              </div>
              <button 
                onClick={closeMobileMenu}
                className='text-2xl font-bold text-gray-600'
              >
                ×
              </button>
            </div>
            <div className='flex flex-col space-y-4 p-6'>
              <NavLink 
                className='font-normal text-[16px] text-red-600 py-2 border-b border-gray-200' 
                to="/"
                onClick={closeMobileMenu}
              >
                Подбор авто
              </NavLink>
              <NavLink 
                className='font-normal text-[16px] text-black py-2 border-b border-gray-200' 
                to="компания"
                onClick={closeMobileMenu}
              >
                О компании
              </NavLink>
              <NavLink 
                className='font-normal text-[16px] text-black py-2 border-b border-gray-200' 
                to="/техцентр"
                onClick={closeMobileMenu}
              >
                Техцентр
              </NavLink>
              <NavLink 
                className='font-normal text-[16px] text-black py-2 border-b border-gray-200' 
                to='/отзывы'
                onClick={closeMobileMenu}
              >
                Отзывы
              </NavLink>
              <NavLink 
                className='font-normal text-[16px] text-black py-2 border-b border-gray-200' 
                to="/контакты"
                onClick={closeMobileMenu}
              >
                Контакты
              </NavLink>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header
