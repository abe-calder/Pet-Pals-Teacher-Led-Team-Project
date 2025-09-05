import PageTitle from '@/components/PageTitle'
import { PetData } from '../../models/pets.ts'
import useAddPet from '@/hooks/use-add-pet.ts'
import { ChangeEvent, useState } from 'react'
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
  file: undefined,
}

export default function AddingPet() {
  const addPet = useAddPet()
  const [formState, setFormState] = useState(initialState)

  function handleFileChange(evt: React.ChangeEvent<HTMLInputElement>) {
    if (evt.target.files)
      setFormState({ ...formState, file: evt.target.files[0] })
  }

  function handleChange(evt: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = evt.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  function handleChange2(evt: ChangeEvent<HTMLInputElement>) {
    const { name, checked } = evt.currentTarget
    console.log(checked, name)
    setFormState((prev) => ({ ...prev, [name]: checked }))
  }

  async function handleSubmit(evt: React.FormEvent<HTMLFormElement>) {
    evt.preventDefault()

    const formData = new FormData()
    formData.append('ownerId', formState.ownerId)
    formData.append('name', formState.name)
    formData.append('bio', formState.bio)
    formData.append('species', formState.species)
    formData.append('breed', formState.breed)
    formData.append('personalityTags', formState.personalityTags)
    formData.append('isfavourite', String(formState.isfavourite))
    formData.append('age', String(formState.age))

    if (formState.file) formData.append('uploaded_file', formState.file)
    else formData.append('imgUrl', formState.imgUrl)

    addPet.mutate(formData)
  }

  return (
    <>
      <div>
        <PageTitle title="Add New Pet" />
        <div className="text-center p-8">
          <p>This page will contain the form to add a new pet.</p>
        </div>
        <form encType="multipart/form-data" onSubmit={handleSubmit}>
          <div style={{ display: 'grid' }}>
            <label className="form-inputs">
              Which Owner?...
              <input
                style={{ paddingLeft: '1vw' }}
                type="text"
                name="ownerId"
                onChange={handleChange}
                value={formState.ownerId}
                id="ownerId"
                placeholder="owner1..."
              />
            </label>
            <input
              className="form-inputs"
              type="text"
              name="name"
              onChange={handleChange}
              value={formState.name}
              placeholder="Name..."
              id="name"
            />
            <input
              className="form-inputs"
              type="text"
              name="bio"
              onChange={handleChange}
              value={formState.bio}
              placeholder="Bio..."
              id="bio"
            />
            <input
              className="form-inputs"
              type="text"
              name="species"
              onChange={handleChange}
              value={formState.species}
              placeholder="Species..."
              id="species"
            />
            <input
              className="form-inputs"
              type="text"
              name="breed"
              onChange={handleChange}
              value={formState.breed}
              placeholder="Breed..."
              id="breed"
            />
            <label className="form-inputs">
              Age...
              <input
                style={{ paddingLeft: '1vw' }}
                type="text"
                name="age"
                onChange={handleChange}
                value={formState.age}
                placeholder="Age..."
                id="age"
              />
            </label>
            <label className="form-inputs">
              Upload Image here...
              <input
                style={{ paddingLeft: '1vw' }}
                onChange={handleFileChange}
                type="file"
                id="img-url"
              />
            </label>
            <input
              className="form-inputs"
              type="text"
              name="personalityTags"
              onChange={handleChange}
              value={formState.personalityTags}
              placeholder="Personality Tags..."
              id="personalityTags"
            />
            <label className="form-inputs">
              Are they your favourite?...
              <input
                onChange={handleChange2}
                checked={formState.isfavourite}
                type="checkbox"
                placeholder="Are they your favourite?..."
                id="isfavourite"
                name="isfavourite"
              />
            </label>
            <button type="submit">Submit</button>
          </div>
        </form>
      </div>
    </>
  )
}
