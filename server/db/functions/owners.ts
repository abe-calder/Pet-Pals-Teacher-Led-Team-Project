import db from '../connection'
import { Owner } from '../../../models/owner'
import { Pet } from '@models/pets'

/**
 * Get owner by ID
 */
export async function getOwnerById(id: string): Promise<Owner> {
  const owner = await db('owners')
    .where({ id })
    .select('id', 'name', 'email', 'profile_image as profileImage')
    .first()

  return owner
}

/**
 * TODO: Get pets by owner ID
 */
export async function getPetsByOwnerId(ownerId: string) {
  return [] as Pet[]
}
