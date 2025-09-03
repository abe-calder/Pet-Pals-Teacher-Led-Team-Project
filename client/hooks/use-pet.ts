import { useQuery } from '@tanstack/react-query'
import { getRandomPet } from '@/apis/pets'

export default function usePet(count: number) {
  return useQuery({
    queryKey: ['pets'],
    queryFn: async () => getRandomPet(count),
    refetchOnWindowFocus: false,
    refetchOnMount: true,
  })
}