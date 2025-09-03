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
  const petsByOwner = await db('owners')
    .join('pets', 'pets.owner_id', 'owners.id')
    .where('owners.id', ownerId)
    .select(
      'pets.id as id',
      'pets.owner_id as ownerId',
      'pets.name as name',
      'pets.bio as bio',
      'pets.species as species',
      'pets.breed as breed',
      'pets.age as age',
      'pets.img_url as imgUrl',
      'pets.personality_tags as personalityTags',
      'pets.is_favourite as isFavourite',
    )
  return petsByOwner as Pet[]
}
