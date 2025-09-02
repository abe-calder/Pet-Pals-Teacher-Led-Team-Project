import request from 'superagent'
import { Owner } from '../../models/owner'

const baseUrl = '/api/v1/owners'

// Feature 6: Authentication and Authorisation
export async function getOwnerById(id: string) {
  // TODO: Implement this function
  return {} as Owner
}

// Feature 6: Authentication and Authorisation
export async function getOwners() {
  // TODO: Implement this function
  return [] as Owner[]
}
