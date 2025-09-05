import { useMutation, useQueryClient } from '@tanstack/react-query'

export default function useToggleFavorite() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (isfavourite) => {
      return 
    };
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pets'] })
      console.log('Pet favourited')
    },
    onError: (error) => {
      console.log('Failed to favourite pet:', error)
    },
  })
}