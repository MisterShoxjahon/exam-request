const TopLinks = () => {
  return (
    <div className="">
            <div className="flex items-center gap-[20px]">
              <h1 className="text-white text-[14px] font-bold">Каталог авто</h1>
              <button className="text-gray font-bold">Подробнее</button>
            </div>
            <div className="grid grid-cols-2 gap-[15px] lg:grid-cols-6 py-[20px]">
              <div className="flex flex-col text-gray gap-y-3 ">
                <a href="#Kia">Kia</a>
                <a href="#Hyundai">Hyundai</a>
                <a href="#Skoda">Skoda</a>
                <a href="#Volkswagen">Volkswagen</a>
                <a href="#Toyota">Toyota</a>
                <a href="#Brilliance">Brilliance</a>
              </div>
              <div className="flex flex-col text-gray gap-y-3">
                <a href="#Changan">Changan</a>
                <a href="#Chery">Chery</a>
                <a href="#CheryExeed">CheryExeed</a>
                <a href="#Chevrolet">Chevrolet</a>
                <a href="#Citroen">Citroen</a>
                <a href="#Datsun">Datsun</a>
              </div>
              <div className="flex flex-col text-gray gap-y-3">
                <a href="#Dongfeng">Dongfeng</a>
                <a href="#DWHower">DW Hower</a>
                <a href="#FAW">FAW</a>
                <a href="#Ford">Ford</a>
                <a href="#Foton">Foton</a>
                <a href="#Geely">Geely</a>
              </div>
              <div className="flex flex-col text-gray gap-y-3">
                <a href="#GreatWall">Great Wall</a>
                <a href="#Haima">Haima</a>
                <a href="#Haval">Haval</a>
                <a href="#Honda">Honda</a>
                <a href="#JAC">JAC</a>
                <a href="#LadaLifan">Lada</a>
              </div>
              <div className="flex flex-col text-gray gap-y-3">
                <a href="#Lifan">Lifan</a>
                <a href="#Mazda">Mazda</a>
                <a href="#Mitsubishi">Mitsubishi</a>
                <a href="#Nissan">Nissan</a>
                <a href="#Opel">Opel</a>
                <a href="#Peugeot">Peugeot</a>
              </div>
              <div className="flex flex-col text-gray gap-y-3">
                <a href="#Ravon">Ravon</a>
                <a href="#Renault">Renault</a>
                <a href="#SsangYong">SsangYong</a>
                <a href="#Suzuki">Suzuki</a>
                <a href="#UAZ">UAZ</a>
                <a href="#Zotye">Zotye</a>
              </div>
            </div>
          </div>
  )
}

export default TopLinks