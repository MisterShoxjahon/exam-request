import left from '../assets/icons/left.svg'
import right from '../assets/icons/right.svg'
import Partnercall from '../components/lib/sortArray.tsx/Partnercall'

const Partners = () => {
    return (
        <section className="container px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
            <div className='mt-[122px]'>
                <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-6'>
                    <h1 className="font-bold text-2xl sm:text-3xl lg:text-[40px] text-black leading-tight">Банки-партнеры</h1>
                    <div className="md:hidden hidden lg:flex lg:items-center lg:justify-between lg:space-x-3">
                        <div className='bg-gray-300 w-[40px] h-[40px] md:w-[48px] md:h-[48px] flex items-center justify-center rounded-lg cursor-pointer hover:bg-gray-400 transition-colors duration-200'>
                            <img src={left} alt="left.svg" className="cursor-pointer w-3 h-3" />
                        </div>
                        <div className='bg-red w-[40px] h-[40px] md:w-[48px] md:h-[48px] flex items-center justify-center rounded-lg cursor-pointer hover:opacity-80 transition-opacity duration-200'>
                            <img src={right} alt="right.svg" className="cursor-pointer w-3 h-3" />
                        </div>
                    </div>
                </div>
                <Partnercall />
            </div>
        </section>
    )
}

export default Partners
