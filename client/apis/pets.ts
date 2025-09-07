import request from 'superagent'
import { Pet, PetData, PetSuggestion } from '@models/pets'

const baseUrl = '/api/v1/pets'

// Premade
export async function getRandomPet(count: number) {
  const url = `${baseUrl}/random`
  const res = await request.get(url).query({ count })
  return res.body as Pet[]
}

// Feature 5: Pet Profile Page
export async function getPetById(id: string) {
  const url = `${baseUrl}/${id}`
  const res = await request.get(url)
  return res.body as Pet
}

// Feature 2: Home Page with Pet Carousel
export async function getPets() {
  const url = `${baseUrl}/`
  const res = await request.get(url)
  console.log(res.body)
  return res.body as Pet[]
}

// Feature 3: Pet Search and Filtering
export async function searchPets(criteria: {
  queryColumn: string
  queryInput: string
}) {
  const url = `${baseUrl}/search?queryColumn=${criteria.queryColumn}&queryInput=${criteria.queryInput}`
  const res = await request.get(url)
  return res.body as Pet[]
}

// Feature 4: Favoriting Pets
export async function togglefavourite(id: number, isfavourite: boolean) {
  const url = `${baseUrl}/${id}/favourite`
  const res = await request.patch(url).send({ isfavourite })
  console.log(isfavourite)
  return res.body
}

// Feature 8: Pet Profile Management (Create and Update)
export async function addPet(pet: PetData) {
  const response = await request.post(`${baseUrl}`).send(pet)
  return response as unknown as PetData[]
}

// Feature 7: Adopt Pet
export async function adoptPetById(id: string | number) {
  const response = await request.delete(`${baseUrl}/${id}`)
  return response
}

// Feature 7: Pet Profile Management (Create and Update)
export async function updatePet(id: number, pet: PetData) {
  // TODO: Implement this function
  return
}

// Feature 8: Pet Profile Matching
export async function getMatchingPets(id: number) {
  // TODO: Implement this function
  return [] as PetSuggestion[]
}
