import React, { useRef } from 'react'
import Slider from 'react-slick'
import Card from './Card'

export default function SimpleSlider() {
  const sliderRef = useRef<Slider | null>(null)

  const settings = {
    dots: true,
    infinite: true,
    speed: 400,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
  }
  return (
    <>
      <button
        className="absolute left-40 top-1/2 transform -translate-y-1/2 z-10 bg-gray-800 text-white p-2 rounded-full shadow-md hover:bg-[#29827F] transition"
        onClick={() => sliderRef.current?.slickPrev()}
      >
        &#10508;
      </button>
      <Slider ref={sliderRef} {...settings}>
        <div>
          <h3>1</h3>
        </div>
        <div>
          <h3>2</h3>
        </div>
        <div>
          <h3>3</h3>
        </div>
        <div>
          <h3>4</h3>
        </div>
        <div>
          <h3>5</h3>
        </div>
        <div>
          <h3>6</h3>
        </div>
      </Slider>
      <button
        className="absolute right-40 top-1/2 transform -translate-y-1/2 z-10 bg-gray-800 text-white p-2 rounded-full shadow-md hover:bg-gray-700 transition"
        onClick={() => sliderRef.current?.slickNext()}
      >
        &#10511;
      </button>
    </>
  )
}
