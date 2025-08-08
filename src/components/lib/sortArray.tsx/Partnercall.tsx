import first from '../../../assets/images/firstpartner.png'
import second from '../../../assets/images/secondpartner.png'
import third from '../../../assets/images/thirdpartner.png'
import forth from '../../../assets/images/forthpartner.png'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const Partnercall = () => {
    const partners = [
        {img: first},
        {img: second},
        {img: third},
        {img: forth}
    ]

    return (
        <div data-aos="fade-up">
            {/* Mobile/Tablet Layout */}
            <div className='lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6'>
                {partners.map((item, index) => {
                    return (
                        <div key={index} className='w-full h-[80px] sm:h-[100px] bg-white shadow-xl flex justify-center items-center rounded-lg transition-all duration-300 hover:scale-105'>
                            <img 
                                src={item.img} 
                                alt={`${item.img}partner.png`}
                                className='max-w-[80%] max-h-[80%] object-contain'
                            />
                        </div>
                    )
                })}
            </div>

            {/* Desktop Swiper */}
            <div className='hidden lg:block mt-8'>
                <Swiper
                    spaceBetween={24}
                    slidesPerView={4}
                    navigation={true}
                    pagination={{ clickable: true }}
                    autoplay={{
                        delay: 9000,
                        disableOnInteraction: false,
                    }}
                    loop={true}
                    modules={[Navigation, Pagination, Autoplay]}
                    className="partners-swiper"
                >
                    {partners.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div className='w-full h-[124px] bg-white shadow-xl flex justify-center items-center rounded-lg transition-all duration-300 hover:scale-105'>
                                <img 
                                    src={item.img} 
                                    alt={`${item.img}partner.png`}
                                    className='max-w-[80%] max-h-[80%] object-contain'
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    )
}

export default Partnercall
