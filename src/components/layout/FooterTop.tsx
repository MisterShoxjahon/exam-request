import phone from "../../assets/icons/phone.svg";
import clock from "../../assets/icons/timer.svg";
import location from "../../assets/icons/location.svg";
import TopLinks from "../common/TopLinks";

const FooterTop = () => {
  return (
    <div data-aos="fade-up" className="bg-black">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-5 text-white font-bold py-[20px] ">
          <a href="#katalog">Каталог авто</a>
          <a href="#drive">Авто с пробегом</a>
          <a href="#credit">Кредит и рассрочка</a>
          <a href="#program">Спецпредложения</a>
          <a href="#taxi">Такси в кредит</a>
        </div>
        <hr className="bg-white" />

        <div className="py-[40px] grid lg:grid-cols-[750px_1fr_1fr] gap-[50px] ">
          <TopLinks/>

          <div>
            <h1 className="font-bold text-[14px] text-white">
              Кредит и рассрочка
            </h1>
            <div className="flex flex-col text-gray py-[25px] gap-y-3">
              <a href="#expressCredit">Экспресс-кредит</a>
              <a href="#familyCar">Семейный автомобиль</a>
              <a href="#firstCar">Первый автомобиль</a>
              <a href="#medicalWorkers">Работникам медицины</a>
              <a href="#installment">Рассрочка</a>
              <a href="#tradeIn">Trade-in</a>
            </div>
          </div>
          <div>
            <h1 className="font-bold text-[14px] text-white">Контакты</h1>
            <div className="py-[25px]">
              <div className="flex items-center gap-2">
                <img className="px-[7px] py-[7px] rounded-full bg-red"src={phone}alt=""/>
                <div>
                  <p className="font-normal text-gray">+7 (800) 551-94-31</p>
                  <p className="font-normal text-gray">+7 (495) 292-18-67</p>
                </div>
              </div>
              <div className="flex items-center gap-2 py-[15px]">
                <img className="px-[10px] py-[10px] rounded-full bg-red" src={clock} alt="" />
                <p className="font-normal text-gray">Ежедневно с 08:00 до 21:00</p>
              </div>
              <div className="flex items-center gap-2">
                <img className="px-[10px] py-[10px] rounded-full bg-red" src={location} alt="" />
                <p className="font-normal text-gray">Россия, Москва, 38КМ МКАД, 6Бс1</p>
              </div>
              <div>
                <select className="px-[45px] py-[10px] rounded-[8px] bg-gray my-[20px]">
                    <option value="#moscow">Москва</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterTop;