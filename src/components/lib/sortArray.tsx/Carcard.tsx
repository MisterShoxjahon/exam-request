import heart from '../../../assets/icons/heart.svg'
import card from '../../../assets/icons/card.svg'
import gift from '../../../assets/icons/gift.svg'
import operator from '../../../assets/icons/operator.svg'
import fuel from '../../../assets/icons/fuel.svg'
import speed from '../../../assets/icons/speed.svg'
import time from '../../../assets/icons/time.svg'
import main from '../../../assets/images/main.png'
import Advertisecall from './Advertisecall'
import Button from '../../common/Button'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'

const Carcard = () => {
    const adverties = [
        {
            id: 1,
            img: heart,
            image: card,
            svg: gift,
            opera: operator,
            gas: fuel,
            fast: speed,
            reaction: time,
            main: main,
            title: 'Skoda Octavia 1.6 MPI MT Active',
            btn: 'Предложение дня',
            price: 'Выгода до 300 000 ₽',
            text: 'Оборудование в',
            total: 'от 1 615 000 ₽ ',
            bonus: 'Кредит от 115 000 ₽/мес. ',
            first: '115 л.с.',
            second: '5.3 л/км',
            third: '189 км/ч',
            change: 'подарок',
            forth: '10,3 c.',
            firstbutton: 'Резерв онлайн',
            secondbutton: 'Купить',
            thirdbutton: 'Подробнее'
        },
        {
            id: 2,
            img: heart,
            image: card,
            svg: gift,
            opera: operator,
            gas: fuel,
            fast: speed,
            reaction: time,
            main: main,
            title: 'Skoda Octavia 1.6 MPI MT Active',
            btn: 'Предложение дня',
            price: 'Выгода до 300 000 ₽',
            text: 'Оборудование в',
            total: 'от 1 615 000 ₽ ',
            bonus: 'Кредит от 115 000 ₽/мес. ',
            first: '115 л.с.',
            second: '5.3 л/км',
            third: '189 км/ч',
            forth: '10,3 c.',
            change: 'подарок',
            firstbutton: 'Резерв онлайн',
            secondbutton: 'Купить',
            thirdbutton: 'Подробнее'
        },
        {
            id: 3,
            img: heart,
            image: card,
            svg: gift,
            opera: operator,
            gas: fuel,
            fast: speed,
            reaction: time,
            main: main,
            title: 'Skoda Octavia 1.6 MPI MT Active',
            btn: 'Предложение дня',
            price: 'Выгода до 300 000 ₽',
            text: 'Оборудование в',
            total: 'от 1 615 000 ₽ ',
            bonus: 'Кредит от 115 000 ₽/мес. ',
            first: '115 л.с.',
            second: '5.3 л/км',
            third: '189 км/ч',
            change: 'подарок',
            forth: '10,3 c.',
            firstbutton: 'Резерв онлайн',
            secondbutton: 'Купить',
            thirdbutton: 'Подробнее'
        },
        {
            id: 4,
            img: heart,
            image: card,
            svg: gift,
            opera: operator,
            gas: fuel,
            fast: speed,
            reaction: time,
            main: main,
            title: 'Skoda Octavia 1.6 MPI MT Active',
            btn: 'Предложение дня',
            price: 'Выгода до 300 000 ₽',
            text: 'Оборудование в',
            total: 'от 1 615 000 ₽ ',
            bonus: 'Кредит от 115 000 ₽/мес. ',
            first: '115 л.с.',
            second: '5.3 л/км',
            third: '189 км/ч',
            forth: '10,3 c.',
            change: 'подарок',
            firstbutton: 'Резерв онлайн',
            secondbutton: 'Купить',
            thirdbutton: 'Подробнее'
        },
        {
            id: 5,
            img: heart,
            image: card,
            svg: gift,
            opera: operator,
            gas: fuel,
            fast: speed,
            reaction: time,
            main: main,
            title: 'Skoda Octavia 1.6 MPI MT Active',
            btn: 'Предложение дня',
            price: 'Выгода до 300 000 ₽',
            text: 'Оборудование в',
            total: 'от 1 615 000 ₽ ',
            bonus: 'Кредит от 115 000 ₽/мес. ',
            first: '115 л.с.',
            change: 'подарок',
            second: '5.3 л/км',
            third: '189 км/ч',
            forth: '10,3 c.',
            firstbutton: 'Резерв онлайн',
            secondbutton: 'Купить',
            thirdbutton: 'Подробнее'
        },
        {
            id: 6,
            img: heart,
            image: card,
            svg: gift,
            opera: operator,
            gas: fuel,
            fast: speed,
            reaction: time,
            main: main,
            title: 'Skoda Octavia 1.6 MPI MT Active',
            btn: 'Предложение дня',
            price: 'Выгода до 300 000 ₽',
            text: 'Оборудование в',
            change: 'подарок',
            total: 'от 1 615 000 ₽ ',
            bonus: 'Кредит от 115 000 ₽/мес. ',
            first: '115 л.с.',
            second: '5.3 л/км',
            third: '189 км/ч',
            forth: '10,3 c.',
            firstbutton: 'Резерв онлайн',
            secondbutton: 'Купить',
            thirdbutton: 'Подробнее'
        },
    ]

    return (
        <section className='container'>
            <div className="flex justify-center mt-8 md:mt-12 lg:mt-[144px]">
                <h1 className="font-bold text-[24px] md:text-[32px] lg:text-[40px] text-black text-center">Автомобили в наличии с ПТС</h1>
            </div>

            <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {adverties.map((item) => {
                    return (
                        <Advertisecall item={item} key={item.id} />
                    )
                })}
            </div>

            <div className="hidden lg:block">
                <Swiper
                    spaceBetween={24}
                    slidesPerView={3}
                    navigation={true}
                    pagination={{ clickable: true }}
                    autoplay={{
                        delay: 8000,
                        disableOnInteraction: false,
                    }}
                    loop={true}
                    modules={[Navigation, Pagination, Autoplay]}
                    className="carcard-swiper"
                >
                    {adverties.map((item) => (
                        <SwiperSlide key={item.id}>
                            <Advertisecall item={item} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            <div className="flex justify-center pt-6 md:pt-8 lg:pt-[31px]">
                <Button text='Показать еще' width='280px' height='50px' />
            </div>
        </section>
    )
}

export default Carcard
