import youtube from '../../../assets/images/youtube.png'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'


const Repliescall = () => {
    const youtubers = [
        {
            img: youtube,
            title: 'Сергей Васильев',
            desc: '«Я нахожусь в салоне ALTERA, всем советую, хороший коллектив, добрые люди, приветствуют, это не обман, вам гарантия 100 % точно, чисто от меня, приезжайте! Мы приехали приобрести автомобиль в салон ALTERA...',
            btn: 'Подробнее'
        },
        {
            img: youtube,
            title: 'Сергей Васильев',
            desc: '«Я нахожусь в салоне ALTERA, всем советую, хороший коллектив, добрые люди, приветствуют, это не обман, вам гарантия 100 % точно, чисто от меня, приезжайте! Мы приехали приобрести автомобиль в салон ALTERA...',
            btn: 'Подробнее'
        },
        {
            img: youtube,
            title: 'Сергей Васильев',
            desc: '«Я нахожусь в салоне ALTERA, всем советую, хороший коллектив, добрые люди, приветствуют, это не обман, вам гарантия 100 % точно, чисто от меня, приезжайте! Мы приехали приобрести автомобиль в салон ALTERA...',
            btn: 'Подробнее'    
        },
    ];

    return (
        <div className='mt-[44px]'>
            {/* Mobile/Tablet Layout */}
            <div className='lg:hidden flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-2'>
                {youtubers.map((item, index) => {
                    let visibility = '';
                    if (index === 1) visibility = 'hidden lg:block';

                    return (
                        <div 
                            data-aos="fade-up" 
                            key={index}
                            className={`w-full shadow-2xl hover:shadow-green-400 md:w-[390px] ${visibility}`}>
                            
                            <div className='w-full sm:w-[390px] h-[210px] sm:h-[260px] bg-black rounded-tr-[25px] rounded-tl-[25px] flex justify-center items-center'>
                                <img src={item.img} alt={`${item.img}.png`} className="w-auto h-auto max-w-full max-h-full"/>
                            </div>
                            <div className='px-[20px] pb-9'>
                                <h2 className='font-bold text-[18px] sm:text-[20px] pt-[32px] text-black'>{item.title}</h2>
                                <h5 className='font-normal text-[14px] sm:text-[16px] pt-[30px] text-gray w-full sm:w-[387px]'>{item.desc}</h5>
                                <div className='pt-[17px]'>
                                    <button className='font-bold text-[14px] text-black bg-gray-300 py-[8px] px-[50px] rounded-[20px]'>{item.btn}</button>
                                </div>
                            </div>
                        </div>
                    );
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
                        delay: 10000,
                        disableOnInteraction: false,
                    }}
                    loop={true}
                    modules={[Navigation, Pagination, Autoplay]}
                    className="replies-swiper"
                >
                    {youtubers.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div 
                                data-aos="fade-up" 
                                className='w-full shadow-2xl hover:shadow-green-400 lg:w-[400px] lg:h-auto'>
                                
                                <div className='w-full h-[260px] bg-black rounded-tr-[25px] rounded-tl-[25px] flex justify-center items-center lg:w-[400px]'>
                                    <img src={item.img} alt={`${item.img}.png`} className="w-auto h-auto max-w-full max-h-full"/>
                                </div>
                                <div className='px-[20px] pb-9'>
                                    <h2 className='font-bold text-[20px] pt-[32px] text-black'>{item.title}</h2>
                                    <h5 className='font-normal text-[16px] pt-[30px] text-gray w-full'>{item.desc}</h5>
                                    <div className='pt-[17px]'>
                                        <button className='font-bold text-[14px] text-black bg-gray-300 py-[8px] px-[50px] rounded-[20px]'>{item.btn}</button>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

export default Repliescall;