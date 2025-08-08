import share from '../assets/icons/share.svg'
import medal from '../assets/icons/medal.svg'
import map from '../assets/images/map.png'

const Population = () => {
    return (
        <section className='container'>
            <div className='flex justify-between items-center mt-[140px] bg-gray-300 px-[30px] mb-[70px]'>
                <div className='flex justify-between'>
                    <span className='font-[500] text-[252px] text-red'>12</span>
                    <h3 className='font-normal ml-[40px] text-[28px] -mt-[90px] text-red'>Городов присутствия</h3>
                    <div className='flex flex-col'>
                    <div className='mt-[84px] flex items-center gap-18 lg:gap-8'>
                        <div>
                            <div className='w-[68px] h-[68px] rounded-[50%] bg-black flex justify-center items-center'>
                                <img src={share} alt={`${share}`} />
                            </div>
                            <span className='font-normal text-[24px] text-black'>1000</span>
                            <h5 className='font-normal text-[24px] text-gray'>работников</h5>
                        </div>
                        <div>
                        <div className='w-[68px] h-[68px] rounded-[50%] bg-black flex justify-center items-center'>
                            <img src={medal} alt={`${medal}`} />
                        </div>
                        <span className='font-normal text-[24px] text-black'>20 лет</span>
                        <h5 className='font-normal text-[24px] text-gray'>рынок</h5>
                        </div>
                    </div>
                </div>
                <div className='mt-[50px]'>
                    <img src={map} alt={`${map}.png`} />
                </div>
                    </div>
            </div>
        </section>
    )
}

export default Population
