import request from 'superagent'
import { Owner } from '../../models/owner'
import { Pet } from '@models/pets'

const baseUrl = '/api/v1/owners'

// Feature 6: Authentication and Authorisation
export async function getOwnerById(id: string) {
  // TODO: Implement this function
  console.log(id)
  const result = await request.get(`${baseUrl}/${id}`)
  return result.body as Owner
}

// Feature 7: Pet Profile Management (Create and Update)
export async function getPetsByOwnerId(ownerId: string) {
  // TODO: Implement this function
  console.log(ownerId)
  const response = await request.get(`${baseUrl}/${ownerId}/pets`)
  return response.body as Pet[]
}
