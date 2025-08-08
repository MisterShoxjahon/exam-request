import Headercall from "../components/lib/sortArray.tsx/Headercall"
import Button from "../components/common/Button"
import Slider from "../components/lib/Slider"

const Carbrands = () => {
    return (
        <section data-aos="fade-up" className="container px-4 md:px-6 lg:px-8">
            <div className="flex justify-center">
            <div className="mt-6 md:mt-8 lg:mt-[36px] flex flex-col lg:flex-row lg:justify-between lg:space-x-8 space-y-6 lg:space-y-0">
                <Headercall />
                <div className="w-full lg:w-1/2">
                    <h1 className="font-extrabold text-[20px] md:text-[22px] lg:text-[24px] text-black">Быстрый подбор авто</h1>
                    <div className="mt-4 md:mt-5 lg:mt-6">
                        <div className="flex items-center justify-between pt-4 md:pt-5 lg:pt-[22px]">
                            <h5 className="font-normal text-[14px] md:text-[15px] lg:text-[16px] text-black">Цена</h5>
                            <span className="font-semibold text-[14px] md:text-[15px] lg:text-[16px] text-black">0 - 500т</span>
                        </div>
                        <div>
                        <Slider />
                        </div>
                        <div className="flex justify-between items-center pt-6 md:pt-8 lg:pt-[40px]">
                            <h4 className="font-normal text-[16px] md:text-[18px] lg:text-[20px] text-black">Тип кузова</h4>
                            <h4 className="font-normal text-[16px] md:text-[18px] lg:text-[20px] text-black">Коробка</h4>
                        </div>
                        <div className="flex justify-center pt-8 md:pt-10 lg:pt-[50px]">
                            <Button text="Показать 73" width="280px" height="50px" />
                        </div>
                    </div>
                </div>
            </div>
            </div>
        </section>
    )
}

export default Carbrands
