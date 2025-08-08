import first from '../../../assets/images/firstslide.png'
import second from '../../../assets/images/secondslide.png'
import third from '../../../assets/images/thirdslice.png'
import Button from '../../common/Button'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const Slidescall = () => {
    const slides = [
        {
            img: first,
            title: 'Первый автомобиль',
            desc: '1,9% по льготной ставке',
            btn: 'Узнать больше'
        },
        {
            img: second,
            title: 'Первый автомобиль',
            desc: '1,9% по льготной ставке',
            btn: 'Узнать больше'
        },
        {
            img: third,
            title: 'Первый автомобиль',
            desc: '1,9% по льготной ставке',
            btn: 'Узнать больше'    
        },
    ]

    return (
        <div className='mt-8 md:mt-12 lg:mt-[45px]'>
            {/* Mobile/Tablet Layout */}
            <div className='lg:hidden flex flex-col md:flex-row md:justify-between md:items-center space-y-4 md:space-y-0 md:space-x-4'>  
                {slides.map((item, index) => {
                    return (
                        <div data-aos="fade-up" key={index} className='relative w-full md:w-1/3 transition-all duration-300 hover:scale-105'>
                            <img src={item.img} alt={`${item.title}.png`} className="rounded-lg w-full h-[200px] md:h-auto object-cover"/>
                            <div className='absolute bottom-0.5 flex flex-col md:items-center md:justify-between space-y-2 md:space-y-0 md:space-x-3'>
                                <h3 className='font-bold text-[16px] flex md:hidden text-black'>{item.desc}</h3>
                                <button className='font-normal text-[12px] md:text-[13px] text-white bg-gray w-full md:w-[120px] h-[32px] md:h-[36px] rounded-[6px]'>{item.btn}</button>
                            </div>  
                        </div>
                    )
                })}
            </div>

            {/* Desktop Swiper */}
            <div className='hidden lg:block'>
                <Swiper
                    spaceBetween={24}
                    slidesPerView={3}
                    navigation={true}
                    pagination={{ clickable: true }}
                    autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                    }}
                    loop={true}
                    modules={[Navigation, Pagination, Autoplay]}
                    className="slides-swiper"
                >
                    {slides.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div data-aos="fade-up" className='relative transition-all duration-300 hover:scale-105'>
                                <img src={item.img} alt={`${item.title}.png`} className="rounded-lg w-full h-auto object-cover"/>
                                <div className='absolute bottom-0.5 flex flex-col items-center justify-between space-y-2 space-x-3'>
                                    <h3 className='font-bold text-[20px] text-black w-[225px]'>{item.desc}</h3>
                                    <button className='font-normal text-[14px] text-white bg-gray w-[142px] h-[40px] rounded-[6px]'>{item.btn}</button>
                                </div>  
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    )
}

export default Slidescall
