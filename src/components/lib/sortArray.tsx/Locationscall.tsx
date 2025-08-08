import yandex from '../../../assets/images/yandex.png'
import google from '../../../assets/images/google.png'
import star from '../../../assets/icons/star.svg'
import empty from '../../../assets/icons/empty.svg'

const Locationscall = () => {
  const locations = [
    {
      img: yandex,
      svg: star,
      image: empty,
      text: 'Название автосалона',
      desc: 'Рекомендуют 90%',
      span: '4.5'
    },
    {
      img: google,
      svg: star,
      image: empty,
      text: 'Название автосалона',
      desc: 'Рекомендуют 90%',
      span: '4.1'
    },
  ]
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 mt-6  lg:mt-[58px]'>
      {locations.map((item, index) => {
        return (
          <div data-aos="fade-up" key={index} className='w-full px-4 sm:px-6 lg:px-8 bg-white shadow-2xl min-h-[100px] sm:min-h-[110px] lg:min-h-[140px] rounded-[10px] transition-all duration-300 hover:scale-105 flex justify-between items-center'>
            <div className='flex-1'>
              <img src={item.img} alt={`${item.img}.png`} className="w-full"/>
              <h5 className='font-normal text-sm sm:text-base lg:text-[18px] text-[#ADADB0] mt-2 sm:mt-3'>{item.text}</h5>
            </div>
            <div className='flex-1 text-center pl-[40px]'>
              <h4 className='font-normal text-xs sm:text-sm lg:text-[14px] text-black mb-2 sm:mb-3'>{item.desc}</h4>
              <div className='flex items-center justify-center space-x-0.5 sm:space-x-1'>
                <img src={item.svg} alt="star" className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                <img src={item.svg} alt="star" className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                <img src={item.svg} alt="star" className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                <img src={item.svg} alt="star" className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                <img src={item.image} alt="empty star" className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
              </div>
            </div>
            <div className='flex-1 flex justify-end'>
              <span className='font-normal px-2 sm:px-3 lg:px-[14px] rounded-[10px] bg-green text-lg sm:text-xl lg:text-[43px] text-white'>{item.span}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default Locationscall

