import left from '../assets/icons/left.svg'
import right from '../assets/icons/right.svg'
import Believecall from '../components/lib/sortArray.tsx/Believecall'
import Locationscall from '../components/lib/sortArray.tsx/Locationscall'

const Beleive = () => {
    return (
        <section className='container'>
            <div data-aos="fade-up">
                <div className='flex justify-between items-center mt-[100px]'>
                    <h1 className='font-bold text-[40px] text-black'>Нам доверяют</h1>
                    <div className="lg:flex lg:items-center lg:space-x-3 hidden md:hidden">
                        <div className='bg-gray-300 w-[40px] h-[40px] md:w-[48px] md:h-[48px] flex items-center justify-center'>
                            <img src={left} alt="left.svg" className="cursor-pointer w-3 h-3" />
                        </div>
                        <div className='bg-red w-[40px] h-[40px] md:w-[48px] md:h-[48px] flex items-center justify-center'>
                            <img src={right} alt="right.svg" className="cursor-pointer w-3 h-3" />
                        </div>
                    </div>
                </div>
                <Believecall />
                <Locationscall />
            </div>
        </section>
    )
}

export default Beleive
