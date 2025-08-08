import circles from '../assets/icons/circles.svg'
import first from '../assets/images/firstcar.png'
import second from '../assets/images/secondcar.png'
import third from '../assets/images/thirdcar.png'
import city from '../assets/images/city.jpg'
import darkleft from '../assets/icons/darkleft.svg'
import darkright from '../assets/icons/blackright.svg'


const Herocard = () => {
    return (
        <section data-aos="fade-up">
            <div className="bg-gray-200 h-[400px] md:h-[500px] lg:h-[600px] mt-4 md:mt-8 lg:mt-[89px] relative flex flex-col lg:flex-row lg:justify-between lg:items-center overflow-hidden px-4 md:px-6 lg:px-6">
                <div className="pt-6 md:pt-8 lg:pt-[41px] z-10 max-w-full lg:max-w-[1400px] mx-auto text-center lg:text-left">
                    <button className="font-bold text-[12px] md:text-[14px] lg:text-[16px] text-white bg-red-600 px-[6px] md:px-[7px] lg:px-[8px] rounded-[25px] md:rounded-[29px] lg:rounded-[33px] py-[3px] md:py-[4px] mb-4 md:mb-5 lg:mb-6">
                        Осталось всего 10 авто!
                    </button>
                    <h1 className="font-bold pt-4 md:pt-6 lg:pt-[35px] w-full lg:w-[800px] text-[32px] md:text-[44px] lg:text-[60px] text-black leading-tight">
                        Грандиозная распродажа<br />тестового парка!
                    </h1>
                    <h4 className="font-light text-[18px] md:text-[24px] lg:text-[29px] pt-3 md:pt-4 lg:pt-[24px] text-gray-500">Узнай свою цену!</h4>
                    <div className="pt-6 md:pt-8 lg:pt-[77px]">
                        <img src={circles} alt="circles.svg" className="w-16 h-16 md:w-20 md:h-20 lg:w-auto lg:h-auto" />
                    </div>
                </div>
                <div>
                    <div className='hidden'>
                        <img src={darkleft} alt={`${darkleft}`} />
                    </div>
                    <div className='hidden'>
                        <img src={darkright} alt={`${darkright}`} />
                    </div>
                </div>
                <div className='absolute right-0'>
                    <img className='w-[1350px] h-[630px]' src={city} alt={`${city}.jpg`} />
                </div>
                <div className="relative flex-1 h-full lg:block min-w-[700px]">
                    <img
                        src={third}
                        alt="thirdcar.png"
                        className="absolute w-[110px] md:w-[200px] md:right-[6%] md:bottom-[110px] right-[50%] bottom-[68px] lg:bottom-[210px] lg:right-[210px] lg:w-[400px] z-0"
                    />
                    <img
                        src={second}
                        alt="secondcar.png"
                        className="absolute w-[137px] right-[53%] md:right-[13%] md:w-[300px] md:bottom-[60px] bottom-[41px] lg:bottom-[100px] lg:right-[270px] lg:w-[507px] z-10"
                    />
                    <img
                        src={first}
                        alt="firstcar.png"
                        className="absolute w-[212px] md:right-[25%] md:bottom-[10px] md:w-[370px] right-[58%] -bottom-[2px] lg:-bottom-[20px] lg:right-[380px] lg:w-[785px] z-20"
                    />
                </div>
            </div>

        </section>
    )
}

export default Herocard
