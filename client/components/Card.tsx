import { Pet } from '@models/pets'

interface Props {
  key?: number
  pet: Pet
  onClick: () => void
}

// Simple starter component for the Card
// This will be fully implemented by Eilish
export default function Card({ pet, onClick }: Props) {
  return (
    <>
      <button
        className="w-[28rem] sm:w-96 md:w-[28rem] text-center p-4 shadow rounded-lg border-2 border-teal-500"
        onClick={onClick}
      >
        <h4>{pet.name}</h4>
        <img
          src={pet.imgUrl}
          alt="Pet"
          className="mx-auto object-scale-down border rounded"
        ></img>
        <p>{pet.bio}</p>
        <p>{pet.isfavourite}</p>
      </button>
      {/* <div>
        <p>{data.map(())}</p>
      </div> */}
    </>
  )
}
