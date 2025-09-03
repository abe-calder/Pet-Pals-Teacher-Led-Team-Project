import React, { useRef } from 'react'
import Slider from 'react-slick'
import Card from './Card'
import usePets from '@/hooks/use-pets'
import { Pet } from '@models/pets'

export default function SimpleSlider() {
  const { data: pets, isPending, isError } = usePets()

  const sliderRef = useRef<Slider | null>(null)

  const handleCardClick = (pet: Pet) => {
    console.log('Woof ~ Meow', pet.name)
    //ADD CLICK THROUGH TO EACH PET
  }

  const settings = {
    dots: true,
    infinite: true,
    speed: 400,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
  }

  if (isPending) {
    return <p>Loading...</p>
  }

  if (isError) {
    return <p>An error occurred!</p>
  }

  return (
    <>
      <button
        className="absolute left-40 top-1/2 transform -translate-y-1/2 z-10 bg-gray-800 text-white p-2 rounded-full shadow-md hover:bg-[#29827F] transition"
        onClick={() => sliderRef.current?.slickPrev()}
      >
        &#10508;
      </button>
      <Slider ref={sliderRef} {...settings} className="flex justify-center">
        {pets.map((pet: Pet) => (
          <div>
            <Card pet={pet} onClick={() => handleCardClick(pet)} />
          </div>
        ))}
      </Slider>
      <button
        className="absolute right-40 top-1/2 transform -translate-y-1/2 z-10 bg-gray-800 text-white p-2 rounded-full shadow-md hover:bg-[#29827F] transition"
        onClick={() => sliderRef.current?.slickNext()}
      >
        &#10511;
      </button>
    </>
  )
}
