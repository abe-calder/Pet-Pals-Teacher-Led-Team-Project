import { useQuery } from '@tanstack/react-query'
import { searchPets } from '@/apis/pets'

export default function usePetsSearch(criteria: any) {
  return useQuery({
    queryKey: ['pets'],
    queryFn: () => searchPets(criteria),
    refetchOnWindowFocus: false,
    refetchOnMount: true,
  })
}



