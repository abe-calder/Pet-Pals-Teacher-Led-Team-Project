import useToggleFavorite from '@/hooks/use-toggle-favorite'
import { Pet, PetData } from '@models/pets'

interface Props {
  key?: number
  pet: PetData & { id?: number}
  onClick: () => void
}

// Simple starter component for the Card
export default function Card({ pet, onClick }: Props) {
  const isfavouriteMutation = useToggleFavorite()
  
  const handleInnerClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation()
    isfavouriteMutation.mutate({ id: pet.id, isfavourite: !pet.isfavourite })
  }
  
  return (
    <>
      <div
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onClick?.()
        }}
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
        <button className="text-3xl" onClick={handleInnerClick}>
          {pet.isfavourite ? '❤️' : '🤍'}
        </button>
      </div>
    </>
  )
}
