import Card from '@/components/Card'
import PageTitle from '@/components/PageTitle'
import type { Pet } from '@models/pets'
import { useParams } from 'react-router-dom'

// Example pet data that matches the new Pet model structure
// This can be used as a reference when developing the Card component
const examplePet: Pet = {
  id: 1,
  ownerId: 'owner1',
  name: 'Sir Whiskers',
  bio: 'A cat who loves to chase laser pointers and naps on keyboards.',
  species: 'Cat',
  breed: 'Maine Coon',
  age: 3,
  imgUrl: '/images/SirWhiskers.png',
  personalityTags: 'playful,lazy,curious',
  isfavourite: false,
}

function Pet() {
  const { ownerId } = useParams()

  // TODO: Load correct pet

  return (
    <>
      <PageTitle title="Pet" />
      <div className="justify-center flex">
        <Card
          pet={examplePet}
          onClick={() => {
            console.log('clicked pet!')
          }}
        />
      </div>
    </>
  )
}

export default Pet
