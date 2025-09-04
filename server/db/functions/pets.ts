import db from '../connection'
import { Pet, PetData, PetSuggestion } from '@models/pets'

// Basic columns to select from the pets table
const petColumns = [
  'id',
  'name',
  'bio',
  'species',
  'breed',
  'age',
  'img_url as imgUrl',
  'personality_tags as personalityTags',
  'is_favourite as isfavourite',
  'owner_id as ownerId',
]

/**
 * Feature 5: Pet Profile Page
 * Get a pet by its ID
 */
export async function getPetById(id: number): Promise<Pet> {
  return db('pets')
    .where({ id })
    .first()
    .select(
      'id',
      'name',
      'bio',
      'species',
      'breed',
      'age',
      'img_url as imgUrl',
      'personality_tags as personalityTags',
      'is_favourite as isfavourite',
      'owner_id as ownerId',
    ) as unknown as Pet
}

/**
 * Feature 2: Home Page with Pet Carousel
 * Get random pets
 */
export async function getRandomPets(count: number) {
  const randomPets = await db('pets')
    .orderByRaw('RANDOM()')
    .limit(count)
    .select(...petColumns)
  return randomPets as Pet[]
}

/**
 * Feature 2 & 3: Home Page with Pet Carousel / Pet Search and Filtering
 * Get all pets
 */
export async function getPets() {
  return [] as Pet[]
}

/**
 * Feature 4: Favoriting Pets
 * Toggle favourite status for a pet
 */
export async function togglefavourite(id: number, isfavourite: boolean) {
  return
}

/**
 * Feature 8: Create Pet Profile
 * Add a new pet
 */
export async function addPet(petData: PetData) {
  return 0 as number
}

/**
 * Feature 9: Update Pet Profile
 * Update an existing pet
 */
export async function updatePet(id: number, petData: PetData) {
  return
}

/**
 * Feature 10: Pet Profile Matching
 * Find matching pets based on attributes
 */
export async function matchPets(id: number) {
  return [] as PetSuggestion[]
}

/**
 * Feature 3: Pet Search and Filtering
 * Search for pets by criteria
 */
export interface SearchCriteria {
  species?: string
  breed?: string
}

export async function searchPets(criteria: SearchCriteria) {
  return [] as Pet[]
}
