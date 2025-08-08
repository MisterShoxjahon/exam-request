import yandexmark from '../../assets/icons/yandexmark.svg'

const FooterMiddle = () => {
  return (
    <div data-aos="fade-up" className='bg-[#1B1B1B]'>
        <div className="container">
        <div className='flex flex-col lg:flex-row items-center justify-between py-10 gap-6 lg:gap-0'>
  <div className='text-center lg:text-left'>
    <h1 className='text-lg font-bold text-white'>
      © 2021 Автосалон "ABC AUTO". Официальный дилер
    </h1>
    <div className='flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2 sm:gap-6 mt-2'>
      <p className='text-sm text-gray underline cursor-pointer'>Политика конфиденциальности</p>
      <p className='text-sm text-gray underline cursor-pointer'>Пользовательское соглашение</p>
    </div>
  </div>

  <div className='text-sm text-gray max-w-xl text-center lg:text-left'>
    Обращаем Ваше внимание на то, что данный интернет-сайт носит исключительно информационный характер и ни при каких условиях не является публичной офертой, определяемой положениями Статьи 437 Гражданского кодекса Российской Федерации.
  </div>

  <div className='mt-4 lg:mt-0'>
    <img src={yandexmark} alt="Yandex Market Logo" className='max-w-[120px] w-full h-auto' />
  </div>
</div>

        </div>
    </div>
  )
}

export default FooterMiddle