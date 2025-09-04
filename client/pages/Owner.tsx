import Card from '@/components/Card'
import PageTitle from '@/components/PageTitle'
import { useParams } from 'react-router-dom'
import useOwnerWithPet from '@/hooks/use-owner-with-pets'

function Owner() {
  const { ownerId } = useParams()
  const { owner, pets } = useOwnerWithPet(ownerId as string)

  if (owner.isLoading || pets.isLoading) {
    return <p>...Loading</p>
  }
  if (owner.isError || pets.isError) {
    console.log('Whoops, error')
    return <p>Error{owner.error?.message || pets.error?.message}</p>
  }
  return (
    <>
      <PageTitle title="Owner's Pets" />
      <div>
        <h1>{owner.data?.name}</h1>
        <h2>{owner.data?.email}</h2>
        {owner.data?.profileImage && (
          <img
            style={{ width: '15%' }}
            src={owner.data.profileImage}
            alt="profile-image"
          />
        )}
      </div>
      {pets.data?.map((pet) => (
        <Card
          key={pet.id}
          pet={pet}
          onClick={function (): void {
            throw new Error('Function not implemented.')
          }}
        />
      ))}
    </>
  )
}

export default Owner
