import AdoptButton from '@/components/AdoptButton'
import Card from '@/components/Card'
import PageTitle from '@/components/PageTitle'
import usePet from '@/hooks/use-pet'
import type { Pet } from '@models/pets'
import { useParams } from 'react-router-dom'

function Pet() {
  const { id } = useParams()
  const { data: pet, isError, isPending } = usePet(id as string)

  if (isPending) return <p>Loading...</p>
  if (isError) return <p>Pet not found</p>

  return (
    <>
      <PageTitle title="Pet" />
      <div className="justify-center flex">
        <Card
          pet={pet}
          onClick={() => {
            console.log('clicked pet!')
          }}
        />
        <AdoptButton/>
      </div>
    </>
  )
}

export default Pet
