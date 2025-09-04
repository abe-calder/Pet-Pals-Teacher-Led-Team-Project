import express from 'express'
import { getOwnerById, getPetsByOwnerId } from '../db/functions/owners'

const router = express.Router()

router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id
    const owner = await getOwnerById(id)

    if (!owner) {
      return res.status(404).json({ error: 'Owner not found' })
    }

    res.json(owner)
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error')
    }
    res.status(500).json({ error: 'Failed to retrieve owner details' })
  }
})

router.get('/:ownerId/pets', async (req, res) => {
  try {
    const ownerId = req.params.ownerId
    const pets = await getPetsByOwnerId(ownerId)

    if (pets.length === 0) {
      return res.status(404).json({ message: 'No pets found for this owner' })
    }

    res.status(200).json(pets)
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error')
    }
    res.status(500).json({ error: 'Failed to retrieve pets' })
  }
})

export default router
