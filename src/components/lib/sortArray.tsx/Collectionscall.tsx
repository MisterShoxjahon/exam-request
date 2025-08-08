import mers from '../../../assets/images/mercedes.png'
import family from '../../../assets/images/family.png'
import couple from '../../../assets/images/couple.png'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const Collectionscall = () => {
    const collect = [
        {
            img: family,
            title: 'Семейные автомобили',
            btn: 'Посмотреть'
        },
        {
            img: couple,    
            title: 'Автомобили для путешествий',
            btn: 'Посмотреть'
        },
        {
            img: mers,
            title: 'Городские автомобили',
            btn: 'Посмотреть'
        }
    ]

    return (
        <div className='mt-8 md:mt-12 lg:mt-[56px]'>
            {/* Mobile/Tablet Layout */}
            <div className='lg:hidden flex flex-col md:flex-row md:justify-between md:items-center space-y-4 md:space-y-0 md:space-x-4'>
                {collect.map((item, index) => (
                    <div data-aos="fade-up" key={index} className='relative w-full md:w-1/3'>
                        <img src={item.img} alt={`${item.title}.png`} className="rounded-lg w-full h-[200px] md:h-[250px] object-cover"/>
                        <div className='absolute bottom-4 left-4 right-4 md:right-auto md:w-auto flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0 md:space-x-3'>
                            <h3 className='font-bold text-[16px] flex md:hidden text-white w-full md:w-[180px]'>{item.title}</h3>
                            <button className='font-normal text-[12px] md:text-[13px] text-white bg-red w-full md:w-[120px] h-[32px] md:h-[36px] rounded-[6px] md:rounded-[8px]'>{item.btn}</button>
                        </div>
                    </div> 
                ))}
            </div>

            {/* Desktop Swiper */}
            <div className='hidden lg:block'>
                <Swiper
                    spaceBetween={24}
                    slidesPerView={3}
                    navigation={true}
                    pagination={{ clickable: true }}
                    autoplay={{
                        delay: 6000,
                        disableOnInteraction: false,
                    }}
                    loop={true}
                    modules={[Navigation, Pagination, Autoplay]}
                    className="collections-swiper"
                >
                    {collect.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div data-aos="fade-up" className='relative'>
                                <img src={item.img} alt={`${item.title}.png`} className="rounded-lg w-full h-auto object-cover"/>
                                <div className='absolute bottom-4 left-4 right-4 flex flex-col items-center justify-between space-y-2 space-x-3'>
                                    <h3 className='font-bold text-[20px] text-white w-[225px]'>{item.title}</h3>
                                    <button className='font-normal text-[14px] text-white bg-red w-[142px] h-[40px] rounded-[8px]'>{item.btn}</button>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    )
}

export default Collectionscall
