import { togglefavourite } from '@/apis/pets'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export default function useToggleFavorite() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, isfavourite }: { id: number; isfavourite: boolean }) => {
      return togglefavourite(id, isfavourite)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pets'] })
      console.log('Pet favourited')
    },
    onError: (error) => {
      console.log('Failed to favourite pet:', error)
    },
  })
}
