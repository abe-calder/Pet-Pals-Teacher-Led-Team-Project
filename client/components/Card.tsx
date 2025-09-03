import { Pet } from '@models/pets'
import { useOwnerWithPet } from '../hooks/use-owner-with-pets.ts'
interface Props {
  key?: number
  pet: Pet
  onClick: () => void
}

// Simple starter component for the Card
// This will be fully implemented by Eilish
export default function Card({ pet, onClick }: Props) {
  const { data, isError, isPending } = useOwnerWithPet()
  //console.log(data)
  if (isPending) {
    return <h1>Loading...</h1>
  }
  if (isError) {
    {
      console.log('no go fam')
    }
    return <h1>Error</h1>
  }
  return (
    <button className="text-center p-4 border rounded shadow" onClick={onClick}>
      <h3>Pet Card Component</h3>
      <h4>{data.name}</h4>
      <p>This component will display pet information</p>
    </button>
  )
}
