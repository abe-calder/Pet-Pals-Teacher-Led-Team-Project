import useAdoptPetById from '@/hooks/use-adopt-pet'
import { useNavigate, useParams } from 'react-router'
export default function AdoptButton() {
  const { id } = useParams()
  const adoptPet = useAdoptPetById(id)
  const navigate = useNavigate()

  const handleDelete = async (evt: React.FormEvent) => {
    evt.preventDefault()
    await adoptPet.mutateAsync()
    navigate(`/random`)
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
