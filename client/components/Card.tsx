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
    <button className="text-center p-4 border rounded shadow" onClick={onClick}>
      <h3>Pet Card Component</h3>
      <h4>{pet.name}</h4>
      <p>This component will display pet information</p>
    </button>
  )
}
