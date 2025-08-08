import star from '../../../assets/icons/star.svg'
import empty from '../../../assets/icons/empty.svg'

const Believecall = () => {
    const believes = [
        {
            title: 'Сайт отзовик',
            desc: 'Название автосалона',
            text: 'Рекомендуют 90%',
            img: star,
            image: empty,
            span: '4.5'
        },
        {
            title: 'Сайт отзовик',
            desc: 'Название автосалона',
            text: 'Рекомендуют 90%',
            img: star,
            image: empty,
            span: '4.5'
        },
        {
            title: 'Сайт отзовик',
            desc: 'Название автосалона',
            text: 'Рекомендуют 90%',
            img: star,
            image: empty,
            span: '4.5'
        },
        {
            title: 'Сайт отзовик',
            desc: 'Название автосалона',
            text: 'Рекомендуют 90%',
            img: star,
            image: empty,
            span: '4.5'
        }
    ]
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mt-6 lg:mt-8'>
      {believes.map((item, index) => {
        return (
            <div data-aos="fade-up" key={index} className='w-full px-4 sm:px-6 lg:px-[8px] bg-white shadow-2xl  min-h-[100px] sm:min-h-[110px] lg:min-h-[124px] rounded-[10px] transition-all duration-300 hover:scale-105'>
                <h3 className='font-extrabold text-lg sm:text-xl lg:text-[20px] pt-4 sm:pt-5 lg:pt-[23px] text-black leading-tight'>{item.title}</h3>
                <h5 className='font-normal sm:text-lg lg:text-[18px] text-gray leading-tight'>{item.desc}</h5>
                <div className='flex justify-between items-center pt-3 sm:pt-4 lg:pt-[16px] pb-2 sm:pb-3 lg:py-[4px]'>
                <h4 className='font-normal text-xs sm:text-sm lg:text-[14px] text-black'>{item.text}</h4>
                <div className='flex items-center space-x-0.1'>
                    <img src={item.img} alt="star" className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5"/>
                    <img src={item.img} alt="star" className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5"/>
                    <img src={item.img} alt="star" className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5"/>
                    <img src={item.img} alt="star" className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5"/>
                    <img src={item.image} alt="empty star" className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5"/>
                </div>
                <span className='font-normal bg-green px-2 sm:px-3 lg:px-[8px] text-sm sm:text-lg lg:text-[20px] text-white rounded'>{item.span}</span>
                </div>
            </div>
        )
      })}
    </div>
  )
}

export default Believecall
