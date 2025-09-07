import express from 'express'
import * as db from '../db/functions/pets'
import multer from 'multer'

const router = express.Router()

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './public/images')
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`)
  },
})

const upload = multer({ storage: storage })

/**
 * GET /api/v1/pets/random
 * Random Page
 * Get random pets
 */
router.get('/random', async (req, res) => {
  try {
    const { count } = req.query
    const pets = await db.getRandomPets(Number(count) || 1)
    res.json(pets)
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error')
    }
    res.status(500).json({
      error: `Something went wrong.`,
    })
  }
})

/**
 * GET /api/v1/pets
 * Feature 2 & 3: Home Page with Pet Carousel
 * Get all pets (for gallery)
 */
router.get('/', async (req, res) => {
  try {
    const allPets = await db.getPets()
    res.json(allPets)
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error')
    }
    res.status(500).json({
      error: `Pets are sleeping give them a bit.`,
    })
  }
})

/**
 * GET /api/v1/pets/search
 * Feature 3: Pet Search and Filtering
 * Search for pets by various criteria
 * Note: This route must be before the /:id route to avoid conflicts
 */
router.get('/search', async (req, res) => {
  try {
    // TODO: Implement this route
    const { queryColumn, queryInput } = req.query
    console.log(queryColumn, queryInput)
    const result = await db.getPetsSearch(
      queryColumn as string,
      queryInput as string,
    )
    res.json(result)
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error')
    }
    res.status(500).json({
      error: `Something went wrong.`,
    })
  }
})

/**
 * GET /api/v1/pets/:id
 * Feature 5: Pet Profile Page
 * Get a specific pet by ID
 */
router.get('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const pet = await db.getPetById(id)

    if (!pet) {
      return res.status(404).json({ error: 'Pet not found' })
    }

    res.json(pet)
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error when grabbing pet by id.')
    }
    res.status(500).json({
      error: `Something went wrong when grabbing pet by id.`,
    })
  }
})

/**
 * GET /api/v1/pets/:id/matches
 * Feature 10: Pet Profile Matching
 * Get pets that match with a specific pet based on attributes
 * Note: This route must be before the PUT /:id route to avoid conflicts
 */
router.get('/:id/matches', async (req, res) => {
  try {
    // TODO: Implement this route with db.matchPets
    res.status(501).json({ message: 'Not implemented yet' })
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error')
    }
    res.status(500).json({
      error: `Something went wrong getting pet matches.`,
    })
  }
})

/**
 * POST /api/v1/pets
 * Feature 8: Create Pet Profile
 * Add a new pet
 */
router.post('/', upload.single('uploaded_file'), async (req, res) => {
  try {
    const {
      ownerId,
      name,
      bio,
      species,
      breed,
      age,
      personalityTags,
      isfavourite,
    } = req.body
    if (req.file) {
      const convert = {
        owner_id: ownerId,
        name,
        species,
        bio,
        breed,
        age,
        img_url: `/images/${req.file?.filename}`,
        personality_tags: personalityTags,
        is_favourite: isfavourite,
      }
      const [result] = await db.addPet(convert)

      res.status(201).json({ newPet: result, message: 'added pet' })
    } else {
      res.sendStatus(400).json('something went wrong with the image url')
    }
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error while adding Pet')
    }
    res.status(500).json({ error: 'Failed to add Pet' })
  }
})

/**
 * PUT /api/v1/pets/:id
 * Feature 9: Update Pet Profile
 * Update an existing pet
 */
router.put('/:id', async (req, res) => {
  try {
    // TODO: Implement this route with db.updatePet
    res.status(501).json({ message: 'Not implemented yet' })
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error while updating Pet')
    }
    res.status(500).json({ error: 'Failed to update Pet' })
  }
})

/**
 * PATCH /api/v1/pets/:id/favourite
 * Feature 4: Favoriting Pets
 * Toggle the favourite status of a pet
 */
router.patch('/:id/favourite', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const { isfavourite } = req.body
    await db.togglefavourite(id, isfavourite)
    res.sendStatus(204)
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message)
    } else {
      console.error('unknown error')
    }
    res.status(500).json({
      error: `Something went wrong.`,
    })
  }
})

/**
 * PATCH /api/v1/pets/:id
 * Feature 4: Adopting a Pet
 */
router.delete(`/:id`, async (req, res) => {
  try {
    const id = Number(req.params.id)
    await db.adoptPetById(id)
    res.sendStatus(204)
  } catch (error) {
    console.error(error)
    res.send('There was an error...')
  }
})

export default router
