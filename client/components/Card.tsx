import { Pet } from '@models/pets'

interface Props {
  key?: number
  pet: Pet
  onClick: () => void
}

// Simple starter component for the Card
export default function Card({ pet, onClick }: Props) {
  const handleInnerClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation()
    alert('Inner action triggered!')
  }
  return (
    <>
      <button
        className="w-[28rem] sm:w-96 md:w-[28rem] text-center p-4 shadow rounded-lg border-2 border-teal-500"
        onClick={onClick}
      >
        <h4>{pet.name}</h4>
        <p>{pet.bio}</p>
        <p>Species: {pet.species}</p>
        <p>Breed: {pet.breed}</p>
        <p>Age: {pet.age}</p>
        <p>Personality: {pet.personalityTags}</p>
        <img
          src={pet.imgUrl}
          alt="Pet"
          className="mx-auto object-scale-down border rounded"
        ></img>
        <div onClick={handleInnerClick}>
          {pet.isfavourite ? '❤️' : '🤍'}
        </div>
      </button>
    </>
  )
}
