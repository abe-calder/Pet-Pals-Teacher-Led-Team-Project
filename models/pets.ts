export interface PetData {
  ownerId: string
  name: string
  bio: string
  species: string
  breed: string
  age: number
  imgUrl: string
  personalityTags: string
  isfavourite: boolean
  file: unknown
}

export interface Pet extends PetData {
  id: number
  createdAt?: string
  updatedAt?: string
}

export interface PetSearchCriteria {
  species?: string
  breed?: string
}

export interface PetSuggestion {
  pet: Pet
  similarityScore: number
}
