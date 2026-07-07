import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/navigation'
import Navbar from './Navbar'
import { heroSlides } from '../data/concerts'
import HeroSlide, { FloatingTicketCard, HeroNavButtons } from './HeroSlide'

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeSlide = heroSlides[activeIndex]

  return (
    <div className="relative min-h-screen w-full max-w-[1920px] mx-auto overflow-hidden bg-base">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation]}
        effect="fade"
        loop
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        navigation={{ prevEl: '.hero-prev', nextEl: '.hero-next' }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="h-screen w-full"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <HeroSlide slide={slide} />
          </SwiperSlide>
        ))}
      </Swiper>

      <Navbar />
      <HeroNavButtons />
      <FloatingTicketCard slide={activeSlide} />
    </div>
  )
}
