import Card from '@/components/Card'
import PageTitle from '@/components/PageTitle'
import usePetsSearch from '@/hooks/use-pets-search'
import { useState } from 'react'
import { preview } from 'vite'

// This is a starter component for the Gallery feature
export default function Gallery() {
  const [formData, setFormData] = useState({
    queryColumn: 'name',
    queryInput: '',
  })
  const [searchData, setSearchData] = useState({
    queryColumn: '',
    queryInput: '',
  })
  const { data: pets, isPending, isError } = usePetsSearch(searchData)

  const handleSubmit = (evt: React.FormEvent<HTMLFormElement>) => {
    evt.preventDefault()
    setSearchData(formData)
    setFormData((prev) => ({ ...prev, queryInput: '' }))
  }

  function handleChange(
    evt: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { name, value } = evt.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <>
      <div>
        <PageTitle title="Pet Gallery" />
        <div className="text-center p-8">
          <div>
            <form onSubmit={handleSubmit} className="flex justify-center gap-5">
              <label htmlFor="queryColumn">Filter by: </label>
              <select
                id="queryColumn"
                name="queryColumn"
                value={formData.queryColumn}
                onChange={handleChange}
              >
                <option value="name">Name</option>
                <option value="bio">Bio</option>
                <option value="isFavorited">Favorites</option>
              </select>
              <label htmlFor="queryInput">Value: </label>
              <input
                id="queryInput"
                name="queryInput"
                type="text"
                value={formData.queryInput}
                onChange={handleChange}
              ></input>
              <button type="submit">Search</button>
            </form>
          </div>
          {isError || !pets?.length ? (
            <p className="mt-5">No pets found</p>
          ) : isPending ? (
            ''
          ) : (
            <div className="flex mt-10 justify-center gap-5">
              {pets.map((pet) => (
                <Card
                  key={pet.id}
                  pet={pet}
                  onClick={function (): void {
                    throw new Error('Function not implemented.')
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
