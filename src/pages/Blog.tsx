import right from '../assets/icons/right.svg'
import left from '../assets/icons/left.svg'
import Blogcall from '../components/lib/sortArray.tsx/Blogcall'

const Blog = () => {
  return (
    <section className="container">
      <div data-aos="fade-up" className='mt-[115px]'>
        <div className='flex justify-between items-center'>
          <div className="flex items-center space-x-3">
            <h2 className="font-bold text-[40px] text-black">Блог</h2>
            <div className="mt-[8px]">
              <button className="font-normal text-[14px] text-white bg-red py-[4px] px-[24px] rounded-[11px]">Все статьи</button>
            </div>
          </div>
          <div className="lg:flex lg:items-center lg:space-x-3 hidden md:hidden">
            <div className='bg-gray-300 w-[40px] h-[40px] md:w-[48px] md:h-[48px] flex items-center justify-center'>
              <img src={left} alt="left.svg" className="cursor-pointer w-3 h-3" />
            </div>
            <div className='bg-red w-[40px] h-[40px] md:w-[48px] md:h-[48px] flex items-center justify-center'>
              <img src={right} alt="right.svg" className="cursor-pointer w-3 h-3" />
            </div>
          </div>
        </div>
        <Blogcall />
      </div>
    </section>
  )
}

export default Blog
