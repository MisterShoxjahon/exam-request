import { useSelector } from "react-redux"
import Advertisecall from "../components/lib/sortArray.tsx/Advertisecall"

const CardPage = () => {
    const cardData = useSelector((state:any) => state.cart.value)
  return (
    <section className="cntainer">
        <div className="flex justify-center mt-[70px]">
        <h1 className="font-bold text-[40px] text-black">Корзина</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:gap-6 lg:mt-[50px]">
            {cardData.length > 0 &&
            cardData.map((item) => {
                return (
                    <Advertisecall item={item} key={item.id} />
                )
            })
            }
        </div>
    </section>
  )
}

export default CardPage
