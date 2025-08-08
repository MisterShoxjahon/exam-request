import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import Herocard from './Herocard';

export default () => {
  return (
    <Swiper
      spaceBetween={50}
      slidesPerView={1}
      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
      loop={true}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      modules={[Autoplay]}>
      <SwiperSlide><Herocard/></SwiperSlide>
      <SwiperSlide><Herocard/></SwiperSlide>
      <SwiperSlide><Herocard/></SwiperSlide>
      <SwiperSlide><Herocard/></SwiperSlide>
    </Swiper>
  );
};