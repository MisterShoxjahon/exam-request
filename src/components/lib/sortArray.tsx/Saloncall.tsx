import office from '../../../assets/images/office.png'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'

const Saloncall = () => {
    const images = [
        {
            img: office,
        },
        {
            img: office,
        },
        {
            img: office,
        }
    ]

    return (
        <div className='mt-[50px]'>
            <div className='lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-6'>
                {images.map((item, index) => {
                    return (
                        <div key={index} className='flex justify-center'>
                            <img className='w-full sm:w-[360px]' src={item.img} alt={`${item.img}.png`} />
                        </div>
                    )
                })}
            </div>

            <div className='hidden lg:block'>
                <Swiper
                    spaceBetween={24}
                    slidesPerView={3}
                    navigation={true}
                    pagination={{ clickable: true }}
                    autoplay={{
                        delay: 11000,
                        disableOnInteraction: false,
                    }}
                    loop={true}
                    modules={[Navigation, Pagination, Autoplay]}
                    className="salon-swiper"
                >
                    {images.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div className='flex justify-center'>
                                <img className='w-[400px]' src={item.img} alt={`${item.img}.png`} />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    )
}

export default Saloncall
