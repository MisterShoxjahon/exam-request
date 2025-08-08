import company from '../assets/images/company.png'
import youtube from '../assets/images/youtube.png'

const Company = () => {
    return (
        <section className='container'>
            <div data-aos="fade-up" className='flex items-center flex-col mt-[108px]'>
                <h1 data-aos="fade-up" className='font-bold text-[40px] text-black'>О компании</h1>
                <h5 data-aos="fade-up" className='text-center font-normal pt-[31px] sm:w-[800px] lg:w-[844px] text-[16px] text-gray'>Мы располагаем огромной торговой площадкой более 5000 квадратных метров, у нас в наличии не менее 200 автомобилей как отечественного, так и иностранного производства. В штате автосалона «Альтера» работают настоящие профессионалы, которые знают особенности каждого конкретного автомобиля.</h5>
                <div data-aos="fade-up" className="relative w-[360px] sm:w-[680px] lg:w-[700px] pt-[43px]">
                    <img src={company} alt="company.png" className="w-full" />

                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <img src={youtube} alt="youtube.png" className="w-12 sm:w-16 md:w-20" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Company
