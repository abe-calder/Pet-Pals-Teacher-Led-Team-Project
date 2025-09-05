import useAdoptPetById from '@/hooks/use-adopt-pet'
import { useParams } from 'react-router'
export default function AdoptButton() {
  const { id } = useParams()
  const adoptPet = useAdoptPetById(id)

  const handleDelete = async (evt: React.FormEvent) => {
    evt.preventDefault()
    await adoptPet.mutateAsync()
  }
  return (
    <>
      <form onSubmit={handleDelete}>
        <button
          style={{
            border: '1px solid #4fc3f7',
            marginLeft: '1vw',
            padding: '0.1vw',
          }}
        >
          Adopt Pet
        </button>
      </form>
    </>
  )
}
