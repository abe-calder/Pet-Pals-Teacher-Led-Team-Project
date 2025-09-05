import PageTitle from '@/components/PageTitle'
import usePetsSearch from '@/hooks/use-pets-search'

// This is a starter component for the Gallery feature
export default function Gallery() {
  const handleSubmit = () => {}

  return (
    <>
      <div>
        <PageTitle title="Pet Gallery" />
        <div className="text-center p-8">
          <p>This page will display a gallery of all pets.</p>
          <div>
            <form onSubmit={handleSubmit}>
              <label>Filter by: </label>
              <select>
                <option value="name">Name</option>
                <option value="bio">Bio</option>
                <option value="isFavorited">Favorites</option>
              </select>
              <label>Search: </label>
              <input></input>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
