import { adoptPetById } from "@/apis/pets";
import { useMutation, useQueryClient } from '@tanstack/react-query'

export default function useAdoptPetById(id: number) {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: async () => {
      adoptPetById(id)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adopt-pet'] })
    },
  })

  return mutation
}

// export default function useAdoptPet() {
//   return useAdoptPetById(adoptPetById)
// }

