import { useSelector } from "react-redux"
import Advertisecall from "../components/lib/sortArray.tsx/Advertisecall"


const LikePage = () => {
    const likeData = useSelector((state:any) => state.like.value)

  return (
    <section className="container">
        <div className="flex justify-center mt-[70px]">
        <h1 className="font-bold text-[40px] text-black">Избранные</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:gap-6 lg: mt-[50px]">
            {likeData.length > 0 ? (
                likeData.map((item: any) => {
                    return (
                        <Advertisecall item={item} key={item.id} />
                    )
                })
            ) : (
                <div className="col-span-full text-center py-10">
                    <h2 className="text-xl font-semibold text-gray-600">Нет избранных товаров</h2>
                    <p className="text-gray-500 mt-2">Добавьте товары в избранное</p>
                </div>
            )}
        </div>
    </section>
  )
}

export default LikePage
