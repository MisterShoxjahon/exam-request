import punch from '../assets/images/punch.png'
import Button from '../components/common/Button'

const PromotionalBanner = () => {
  return (
    <section data-aos="fade-up" className='container'>
      <div className='lg:bg-gradient-to-r lg:mt-[112px] md:hidden hidden  lg:from-red-600 lg:to-black  lg:rounded-[25px] lg:h-[328px] lg:w-[1240px] lg:grid lg:grid-cols-[420px_1fr]'>
        <div className='flex items-center'>
      <img src={punch} alt="punch.png"/>
        </div>
        <div className='flex flex-col'>
          <div className='leading-tight'>
          <h1 className='font-extrabold text-[32px] text-white mt-[66px]'>Перебьем предложения от конкурентов!</h1>
          <h3 className='font-normal text-[20px] text-white'>Скидки <span className='text-red'>от 10 до 25%</span> на стоимость автомобиля </h3>
          </div>
          <div className='flex items-center space-x-14 pt-[25px]'>
            <input className='font-normal text-[14px] text-black px-[10px] bg-white w-[269px] h-[65px]' type="number" placeholder='Ваш телефон'/>
            <Button text='Получить предложение' width='369px' height='65px'/>
          </div>
          <h5 className='font-normal pt-[22px] text-[13px] text-gray'>Нажимая кнопку “Отправить” Вы даете согласие на обработку своих персональных данных</h5>
        </div>
      </div>
    </section>
  )
}

export default PromotionalBanner
