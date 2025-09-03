import { useQuery } from '@tanstack/react-query'
import { getOwnerById, getPetsByOwnerId } from '../apis/owners.ts'

export default function useOwnerWithPet(id: string) {
  console.log(id)
  const query1 = useQuery({
    queryKey: ['owners-by-id', id],
    queryFn: () => getOwnerById(id),
  })

  const query2 = useQuery({
    queryKey: ['owners-pet', id],
    queryFn: () => getPetsByOwnerId(id),
  })

  return {
    owner: query1,
    pets: query2,
  }
}
