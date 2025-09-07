import { useQuery } from '@tanstack/react-query'
import { searchPets } from '@/apis/pets'

export default function usePetsSearch(criteria: {
  queryColumn: string
  queryInput: string
}) {
  return useQuery({
    queryKey: ['pets', criteria.queryColumn, criteria.queryInput],
    queryFn: () => searchPets(criteria),
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    enabled: Boolean(criteria.queryColumn && criteria.queryInput),
  })
}
