import PageTitle from '@/components/PageTitle'
import { PetData } from '../../models/pets.ts'

// Initial state based on database fields
const initialState: PetData = {
  ownerId: 'owner1',
  name: '',
  bio: '',
  species: '',
  breed: '',
  age: 0,
  imgUrl: '',
  personalityTags: '',
  isfavourite: false,
}

export default function AddingPet() {
  return (
    <>
      <div>
        <PageTitle title="Add New Pet" />
        <div className="text-center p-8">
          <p>This page will contain the form to add a new pet.</p>
        </div>
        <div>
          
        </div>
      </div>
    </>
  )
}
