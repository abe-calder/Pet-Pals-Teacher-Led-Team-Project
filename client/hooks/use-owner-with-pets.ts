import { useQuery } from '@tanstack/react-query'

export default function useOwnerWithPet() {
  // const {
  //   data: userPets,
  //   isLoading: isUserPetsLoading,
  //   isError: isUserPetsError,
  // } =
  useQuery({
    queryKey: ['owners-pet'],
    queryFn: () => placeholder(),
    refetchOnWindowFocus: false,
    refetchOnMount: true,
  })
  // const {
  //   data: owner,
  //   isLoading: ownerIsLoading,
  //   isError: ownerIsError,
  // } =
  useQuery({
    queryKey: ['owners-by-id'],
    queryFn: () => placeholder(),
    refetchOnWindowFocus: false,
    refetchOnMount: true,
  })
}
