import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

function JokeCard({ joke }) {
  const [showOriginal, setShowOriginal] = useState(false);

  return (
    <article className="flex flex-col items-center gap-4 rounded-2xl bg-slate-800 p-6 shadow-xl h-full">
      <img
        src={joke.image}
        onError={(e) => {
          if (e.currentTarget.src !== joke.icon) e.currentTarget.src = joke.icon;
        }}
        alt={joke.en}
        className="h-48 w-48 rounded-xl bg-white object-contain"
      />
      <p className="flex-1 text-center text-lg leading-relaxed">
        {showOriginal ? joke.en : joke.ca}
      </p>
      <button
        onClick={() => setShowOriginal((v) => !v)}
        className="rounded-lg border border-yellow-400 px-4 py-2 text-sm text-yellow-400 hover:bg-yellow-400 hover:text-slate-900 transition"
      >
        {showOriginal ? 'Veure en català' : 'Veure original (anglès)'}
      </button>
    </article>
  );
}

export default function JokeCarousel({ jokes }) {
  return (
    <Swiper
      modules={[Navigation, Pagination]}
      navigation
      pagination={{ clickable: true }}
      spaceBetween={24}
      slidesPerView={1.3}
      centeredSlides
      breakpoints={{
        640: { slidesPerView: 1.6 },
        1024: { slidesPerView: 2 },
      }}
      className="w-full max-w-4xl pb-12"
    >
      {jokes.map((joke) => (
        <SwiperSlide key={joke.id} className="!h-auto">
          <JokeCard joke={joke} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
