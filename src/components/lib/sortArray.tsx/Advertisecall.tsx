import { useDispatch, useSelector } from "react-redux";  
import { addToLike, removeLike } from '../../../app/slices/likeSlice'
import { addToCart, removeCart } from '../../../app/slices/cardSlice'

interface AdvertiseItem {
  id: number;
  img: string;
  image: string;
  svg: string;
  opera: string;
  gas: string;
  fast: string;
  reaction: string;
  main: string;
  title: string;
  btn: string;
  price: string;
  text: string;
  total: string;
  bonus: string;
  first: string;
  second: string;
  third: string;
  change: string;
  forth: string;
  firstbutton: string;
  secondbutton: string;
  thirdbutton: string;
}

const Advertisecall = ({item}: {item: AdvertiseItem}) => {
    const dispatch = useDispatch();
    const likeData = useSelector((state:any) => state.like.value);
    const cartData = useSelector((state:any) => state.cart.value);
    
    const isLiked = likeData.some((likeItem: any) => likeItem.id === item.id);
    const isInCart = cartData.some((cartItem: any) => cartItem.id === item.id);
    return (
                    <div data-aos="fade-up" key={item.id} className='max-w-full lg:max-w-[448px] max-h-[569px] px-4 md:px-6 lg:px-[25px] py-4 md:py-6 lg:py-[26px] shadow-2xl hover:shadow-indigo-500'>
                        <div className='flex justify-between items-start'>
                            <h1 className='font-bold text-[20px] md:text-[24px] lg:text-[27px] text-black w-full md:w-[200px] lg:w-[245px]'>{item.title}</h1>
                            <div className='flex items-center space-x-2 pt-2 md:pt-3 lg:pt-[14px]'>

                                <div onClick={() => isLiked ? dispatch(removeLike(item)) : dispatch(addToLike(item))}>
                                    <img 
                                        src={item.img} 
                                        alt="heart.svg" 
                                        className={`w-4 h-4 md:w-5 md:h-5 cursor-pointer ${isLiked ? 'opacity-50' : ''}`} 
                                    />
                                </div>
                                <div onClick={() => isInCart ? dispatch(removeCart(item)) : dispatch(addToCart(item))}>
                                    <img 
                                        src={item.image} 
                                        alt="card.svg" 
                                        className={`w-4 h-4 md:w-5 md:h-5 cursor-pointer ${isInCart ? 'opacity-50' : ''}`} 
                                    />
                                </div>
                            </div>
                        </div>
                        <div className='flex items-center space-x-2 md:space-x-3 lg:space-x-3 pt-4 md:pt-5 lg:pt-[25px]'>
                            <button className='font-[500] text-[12px] md:text-[13px] lg:text-[14px] w-[120px] md:w-[140px] lg:w-[160px] h-[28px] md:h-[30px] lg:h-[32px] bg-red text-white'>{item.btn}</button>
                            <span className='w-[60px] md:w-[67px] lg:w-[74px] font-[500] text-[12px] md:text-[13px] lg:text-[14px] text-red leading-tight'>{item.price}</span>
                        </div>
                        <div className='flex pt-3 md:pt-4 lg:pt-[13px] justify-between items-center'>
                            <div className='space-y-2 md:space-y-3 lg:space-y-3 pt-2 md:pt-3 lg:pt-[13px]'>
                                <div className='flex items-center space-x-2 md:space-x-2.5'>
                                    <div className='bg-black w-[32px] h-[32px] md:w-[36px] md:h-[36px] lg:w-[40px] lg:h-[40px] rounded-[50%] flex justify-center items-center'>
                                        <img src={item.svg} alt="gift.svg" className="w-4 h-4 md:w-5 md:h-5" />
                                    </div>
                                    <h4 className='font-normal text-[12px] md:text-[13px] lg:text-[14px] w-[80px] md:w-[90px] lg:w-[97px] text-black'>{item.text} <span className='text-red'>{item.change}</span></h4>
                                </div>
                                <div className='flex items-center space-x-2 md:space-x-2.5'>
                                    <div className='bg-black w-[32px] h-[32px] md:w-[36px] md:h-[36px] lg:w-[40px] lg:h-[40px] rounded-[50%] flex justify-center items-center'>
                                        <img src={item.svg} alt="gift.svg" className="w-4 h-4 md:w-5 md:h-5" />
                                    </div>
                                    <h4 className='font-normal text-[12px] md:text-[13px] lg:text-[14px] w-[80px] md:w-[90px] lg:w-[97px] text-black'>{item.text} <span className='text-red'>{item.change}</span></h4>
                                </div>
                                <div className='flex items-center space-x-2 md:space-x-2.5'>
                                    <div className='bg-black w-[32px] h-[32px] md:w-[36px] md:h-[36px] lg:w-[40px] lg:h-[40px] rounded-[50%] flex justify-center items-center'>
                                        <img src={item.svg} alt="gift.svg" className="w-4 h-4 md:w-5 md:h-5" />
                                    </div>
                                    <h4 className='font-normal text-[12px] md:text-[13px] lg:text-[14px] w-[80px] md:w-[90px] lg:w-[97px] text-black'>{item.text} <span className='text-red'>{item.change}</span></h4>
                                </div>
                            </div>
                            <div>
                                <img src={item.main} alt="main.svg" className="h-20 md:w-full md:h-24 lg:w-auto lg:h-auto w-full" />
                            </div>
                        </div>
                        <div className='flex items-center justify-between pt-4 md:pt-6 lg:pt-[29px]'>
                            <span className='font-bold text-[18px] md:text-[20px] lg:text-[20px] text-black'>{item.total}</span>
                            <span className='font-bold text-[14px] md:text-[15px] lg:text-[15px] text-black'>{item.bonus}</span>
                        </div>
                        <div className='flex items-center justify-between pt-2 md:pt-3 lg:pt-[10px]'>
                            <div className='flex items-center'>
                                <img src={item.opera} alt="operator.svg" className="w-3 h-3 md:w-4 md:h-4" />
                                <span className='font-medium text-[12px] md:text-[13px] lg:text-[14px]'>{item.first}</span>
                            </div>
                            <div className='flex items-center'>
                                <img src={item.gas} alt="fuel.svg" className="w-3 h-3 md:w-4 md:h-4" />
                                <span className='font-medium text-[12px] md:text-[13px] lg:text-[14px]'>{item.second}</span>
                            </div>
                            <div className='flex items-center'>
                                <img src={item.fast} alt="speed.svg" className="w-3 h-3 md:w-4 md:h-4" />
                                <span className='font-medium text-[12px] md:text-[13px] lg:text-[14px]'>{item.third}</span>
                            </div>
                            <div className='flex items-center'>
                                <img src={item.reaction} alt="time.svg" className="w-3 h-3 md:w-4 md:h-4" />
                                <span className='font-medium text-[12px] md:text-[13px] lg:text-[14px]'>{item.forth}</span>
                            </div>
                        </div>

                        <div className='pt-4 md:pt-5 lg:pt-[19px] flex justify-between items-center'>
                            <button className='w-[90px] md:w-[105px] lg:w-[118px] h-[40px] md:h-[45px] lg:h-[50px] text-white bg-red font-bold text-[12px] md:text-[13px] lg:text-[14px]'>{item.firstbutton}</button>
                            <button 
                                onClick={() => isInCart ? dispatch(removeCart(item)) : dispatch(addToCart(item))} 
                                className={`font-bold text-[12px] md:text-[13px] lg:text-[14px] text-white w-[100px] md:w-[120px] lg:w-[134px] h-[40px] md:h-[45px] lg:h-[50px] ${isInCart ? 'bg-red-600' : 'bg-black'}`}
                            >
                                {isInCart ? 'Удалить' : item.secondbutton}
                            </button>
                            <button className='w-[90px] md:w-[105px] lg:w-[118px] h-[40px] md:h-[45px] lg:h-[50px] bg-gray text-white font-bold text-[12px] md:text-[13px] lg:text-[14px]'>{item.thirdbutton}</button>
                        </div>
                    </div>
        
    )
}

export default Advertisecall
