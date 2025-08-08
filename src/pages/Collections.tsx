import left from '../assets/icons/left.svg'
import right from '../assets/icons/right.svg'
import Collectionscall from '../components/lib/sortArray.tsx/Collectionscall'

const Collections = () => {
    return (
        <section data-aos="fade-up" className="container px-4 md:px-6 lg:px-8">
            <div data-aos="fade-up" className='mt-8 md:mt-16 lg:mt-[161px]'>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                    <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-3">
                        <h2 className="font-bold text-[24px] md:text-[32px] lg:text-[40px] text-black">Наши подборки</h2>
                        <div className="pt-0 md:pt-[6px]">
                            <button className="text-white font-normal rounded-[6px] text-[12px] md:text-[14px] bg-red py-[6px] px-[12px] md:px-[16px]">Все подборки</button>
                        </div>
                    </div>
                    <div className="lg:flex ilg:tems-center lg:space-x-3 hidden md:hidden">
                        <div className='bg-gray-300 w-[40px] h-[40px] md:w-[48px] md:h-[48px] flex items-center justify-center'>
                            <img src={left} alt="left.svg" className="cursor-pointer w-3 h-3 md:w-3 md:h-3" />
                        </div>
                        <div className='bg-red w-[40px] h-[40px] md:w-[48px] md:h-[48px] flex items-center justify-center'>
                            <img src={right} alt="right.svg" className="cursor-pointer w-3 h-3 md:w-3 md:h-3" />
                        </div>
                    </div>
                </div>
                <Collectionscall />
            </div>
        </section>
    )
}

export default Collections
