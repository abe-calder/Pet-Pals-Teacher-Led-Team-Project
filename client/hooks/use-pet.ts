import { useQuery } from '@tanstack/react-query'
import { getPetById } from '@/apis/pets'

export default function usePet(id: string) {
  return useQuery({
    queryKey: ['pet', id],
    queryFn: async () => getPetById(id),
    refetchOnWindowFocus: false,
    refetchOnMount: true,
  })
}
