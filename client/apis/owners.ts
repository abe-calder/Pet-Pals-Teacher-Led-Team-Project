import request from 'superagent'
import { Owner } from '../../models/owner'

const baseUrl = '/api/v1/owners'

// Feature 6: Authentication and Authorisation
export async function getOwnerById(id: string) {
  // TODO: Implement this function
  return {} as Owner
}

// Feature 7: Pet Profile Management (Create and Update)
export async function getPetsByOwnerId(ownerId: string) {
  // TODO: Implement this function

  return [] as Pet[]
}
