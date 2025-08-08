import right from '../assets/icons/right.svg'
import left from '../assets/icons/left.svg'
import Slidescall from '../components/lib/sortArray.tsx/Slidescall'

const Slides = () => {
  return (
    <section className="container px-4 md:px-6 lg:px-8">
        <div className='mt-[78px]' data-aos="fade-up">
            <div className='flex justify-between items-center'>
                <h1 className="font-bold text-[24px] md:text-[32px] lg:text-[40px] text-black">Спецпредложения</h1>
                <div className="lg:flex lg:items-center lg:space-x-3 hidden md:hidden">
                        <div className='bg-gray-300 w-[40px] h-[40px] md:w-[48px] md:h-[48px] flex items-center justify-center'>
                            <img src={left} alt="left.svg" className="cursor-pointer w-3 h-3" />
                        </div>
                        <div className='bg-red w-[40px] h-[40px] md:w-[48px] md:h-[48px] flex items-center justify-center'>
                            <img src={right} alt="right.svg" className="cursor-pointer w-3 h-3" />
                        </div>
                    </div>
            </div>
            <Slidescall />
        </div>
    </section>
  )
}

export default Slides
