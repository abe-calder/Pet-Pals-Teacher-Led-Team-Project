import { MutationFunction } from '@tanstack/react-query'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { addPet } from '@/apis/pets.ts'



export function useAddPetMutation<TData = unknown, TVariables = unknown>(
  mutationFn: MutationFunction<TData, TVariables>,
) {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['addPets'] })
    },
  })

  return mutation
}

export default function useAddPet() {
  return useAddPetMutation(addPet)
}
