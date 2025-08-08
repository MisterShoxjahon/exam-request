import happy from '../../../assets/images/happy.png'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const Blogcall = () => {
    const happiness = [
        {
            img: happy,
            text: '25 октября',
            title: 'Тест Skoda Karoq Scout - городской карлик или настоящий скаут'
        },
        {
            img: happy,
            text: '25 октября',
            title: 'Тест Skoda Karoq Scout - городской карлик или настоящий скаут'
        },
        {
            img: happy,
            text: '25 октября',
            title: 'Тест Skoda Karoq Scout - городской карлик или настоящий скаут'
        },
        {
            img: happy,
            text: '25 октября',
            title: 'Тест Skoda Karoq Scout - городской карлик или настоящий скаут'
        },
    ]

    return (
        <div data-aos="fade-up">
            {/* Mobile/Tablet Layout */}
            <div className='lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-2 mt-6'>
                {happiness.map((item, index) => {
                    return (
                        <div data-aos="fade-up" key={index} className='w-full px-4 sm:px-6 bg-white shadow-lg hover:shadow-xl rounded-lg transition-all duration-300 hover:scale-105'>
                            <img className='w-full h-auto object-cover rounded-t-lg' src={item.img} alt={`${item.img}.png`}/>
                            <div className='p-4 sm:p-5'>
                                <h5 className='font-normal text-sm sm:text-base text-gray pt-2 sm:pt-3'>{item.text}</h5>
                                <h3 className='font-bold text-sm sm:text-base pt-2 sm:pt-3 text-black leading-tight'>{item.title}</h3>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Desktop Swiper */}
            <div className='hidden lg:block mt-[51px]'>
                <Swiper
                    spaceBetween={24}
                    slidesPerView={4}
                    navigation={true}
                    pagination={{ clickable: true }}
                    autoplay={{
                        delay: 7000,
                        disableOnInteraction: false,
                    }}
                    loop={true}
                    modules={[Navigation, Pagination, Autoplay]}
                    className="blog-swiper"
                >
                    {happiness.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div data-aos="fade-up" className='w-full bg-white shadow-lg hover:shadow-xl rounded-lg transition-all duration-300 hover:scale-105'>
                                <img className='w-full h-auto object-cover rounded-t-lg' src={item.img} alt={`${item.img}.png`}/>
                                <div className='p-6'>
                                    <h5 className='font-normal text-lg text-gray pt-[23px]'>{item.text}</h5>
                                    <h3 className='font-bold text-[16px] pt-[12px] text-black leading-tight'>{item.title}</h3>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    )
}

export default Blogcall
