# PetPals - Pet Profile Directory

A social platform for pet owners to showcase their pets, browse pet collections, and connect with fellow pet enthusiasts.

## Project Overview

PetPals is a full-stack application that allows users to:
- Browse pet profiles
- View random pets
- Create and manage pet profiles
- View pets by owner
- favourite pets they like
- And more!

## Setup

### 0. Cloning and installation

- [ ] Clone this repo, navigate to it, install packages, and start the server with `npm run dev`
  <details style="padding-left: 2em">
    <summary>Tip</summary>

    You may also want to start a new branch
    ```sh
    cd PetPals
    npm i
    git checkout -b <branchname>
    npm run dev
    ```
  </details>

<details>
  <summary>More about using <code>npm</code> vs <code>npx</code></summary>

  - When running knex, run `npm run knex <command>`, e.g. `npm run knex migrate:latest` rather than using `npx`
</details>

---

## Building Blocks
---

### 1. Our tech stack

#### Core

- React, React Query, React Router
- Tailwind CSS, PostCSS
- Express, SuperAgent
- Knex, SQLite3
- Vite, TypeScript

#### Testing

- Vitest
- Testing Library 
- Supertest 
- Nock 

#### With extras from

- FontAwesome
- RadixUI, Headless UI React, Heroicons

#### Styling Utilities

The project includes a modernized styling setup with:
- Enhanced Tailwind configuration with additional animations and utilities
- Component classes for common UI elements (.card, .btn, .input)
- A modern CSS reset for better cross-browser consistency
- Noctis color theme variables

#### Recommended Extensions

- Tailwind CSS IntelliSense
- PostCSS Language Support
- ESLint
- Prettier

### 2. Our DB Schema

```dbml
Table pets {
  id integer [pk]
  owner_id string [ref: > owners.id]
  name string
  bio text
  species string
  breed string
  age integer
  img_url text
  personality_tags text
  is_favourite boolean
  created_at timestamp
  updated_at timestamp
}

Table owners {
  id string [pk]
  name string
  email string
  profile_image text
  created_at timestamp
  updated_at timestamp
}
```

## API Routes

### Pets API

| Endpoint | Method | Description | Feature |
|----------|--------|-------------|------|
| `/api/v1/pets/random` | GET | Get random pets | Premade |
| `/api/v1/pets` | GET | Retrieves a list of pets for the homepage | Feature 2 |
| `/api/v1/pets/search` | GET | Search pets by various criteria | Feature 3 |
| `/api/v1/pets/:id` | GET | Get a specific pet by ID | Feature 5 |
| `/api/v1/pets` | POST | Add a new pet | Feature 8 |
| `/api/v1/pets/:id` | PUT | Updates an existing pet's details | Feature 9 |
| `/api/v1/pets/:id/favourite` | PATCH | Toggle favourite status of a pet | Feature 4 |
| `/api/v1/pets/:id` | DELETE | Retrieves pets matching a specific pet | Feature 7 |

### Owners API

| Endpoint | Method | Description |  Feature |
|----------|--------|-------------|------|
| `/api/v1/owners/:id` | GET | Get a specific owner profile | Feature 6 |
| `/api/v1/owners/:id/pets` | GET | Get all pets for an owner | Feature 6 |

## MVP Features

1. **Feature 1: Pet Card Component**
   - Build reusable Pet Card component displaying pet info
   - Ensure responsiveness for mobile/desktop screens
   - Integrate with dynamic data from APIs

2. **Feature 2: Home Page with Pet Carousel**
   - Implement database function `getPets()` to fetch pet list
   - Create `/api/v1/pets` GET route to retrieve pets
   - Build Home Page UI with Pet Carousel using Card component

3. **Feature 3: Pet Search and Filtering**
   - Update `getPets()` to handle filtering by query parameters
   - Modify `/api/v1/pets` to accept filtering parameters
   - Build Search/Filter UI with dropdowns/checkboxes

4. **Feature 4: Favoriting Pets**
   - Implement `toggleFavorite()` in database functions
   - Create PATCH route at `/api/v1/pets/:id/favourite`
   - Add favorite button to pet cards on homepage

5. **Feature 5: Pet Profile Page**
   - Implement `getPetById()` for retrieving pet by ID
   - Create `/api/v1/pets/:id` route for pet details
   - Build Pet Profile page using the Card component

6. **Feature 6: Authentication (Login & Logout)**
   - Implement user login and logout functionality
   - Implement `getPetsByOwnerId()` and `getOwnerById()` for retrieving pets and owner by ID
   - Create `/api/v1/owners/:id/pets` and `/api/v1/owners/:id` routes for pet and owner details
   - Build Owner Profile page

7. **Feature 7: Adopt Pet**
   - Implement `adoptPetById()` in database functions
   - Create DELETE route at `/api/v1/pets/:id`
   - Add "Adopt Pet" button in Pet Profile page with confirmation modal

8. **Feature 8: Create Pet Profile**
   - **Backend Tasks:**  
     - Implement `addPet()` function  
     - Create POST route at `/api/v1/pets`  

   - **Frontend Tasks:**  
     - Build "Add Pet" form with validation  
     - Implement image upload functionality  

## Stretch Features

9. **Feature 9: Update Pet Profile**
   - **Backend Tasks:**  
     - Implement `updatePet()` function  
     - Create PUT route at `/api/v1/pets/:id`  

   - **Frontend Tasks:**  
     - Build "Edit Pet" form with pre-filled data  
     - Implement image upload functionality  

10. **Feature 10: Pet Profile Matching**
    - Implement `matchPets()` function using similarity algorithm
    - Create `/api/v1/pets/:id/matches` route for fetching matches
    - Display matched pets on pet profile page

## Implemented

### Random Pet Discovery (Premade)
- Feature to discover random pets
- UI for exploring random pet profiles
- API endpoint for random pet selection

### Owner Profiles (Todo)
- Owner profile pages showing all owner's pets
- Navigation between owners and their pets
- Owner data management and API endpoints

---

## Snippets 🗓️

These are small snippets of code that may help you out. Note that this is not an exhaustive list, and you may need to mix and match concepts.

### Component

#### Fetch from Component

<details>
  <summary>Code:</summary>

```ts
// component.tsx
const { data: fruits, isLoading, isError } = useQuery({
  queryKey: ['fruits'], 
  queryFn: getFruits
})

if (isError) {
  return (/* ... */)
}

if (isLoading) {
  return (/* ... */)
}

return (/* ... */)
```

</details>

---

### API Client

#### Get Request

<details>
  <summary>Code:</summary>

```ts
// apis/fruits.ts
async function getFruits() {
  const response = await request
    .get('/api/v1/fruits')

  return response.body.fruits as Fruit[]
}
```

</details>

---

### Hooks

#### Get Request

<details>
  <summary>Code:</summary>

```ts
// hooks/use-fruits.ts
export default function useFruits() {
  return useQuery({
    queryKey: ['fruits'],
    queryFn: getFruits,
    refetchOnWindowFocus: false,
    refetchOnMount: true,
  })
}
```

</details>

---

### Express Routes

#### Getting Data (server-side)

<details>
  <summary>Code:</summary>

```ts
// server/routes/fruits.ts
router.get('/', (req, res) => {
  try {
    const fruits = await db.getFruits(userId)
    if(!fruits){
      res.status(400)
      return
    }

    // ...
    res.status(200).json({fruits})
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
```

</details>

---

### Database/Knex

#### Database Join

<details>
  <summary>Code:</summary>

```ts
// server/db/fuctions/reviews.ts
async function getFruits() {
  //         table 1
  const result =  (
    db('fruits')
      //     table 2     column 1     column 2
      .join('comments', 'fruits.id', 'comments.fruit_id')
      .select(
        // make sure column names end up being unique
        'fruits.id',
        'fruits.name',
        'fruits.color',
        'fruits.taste',
        'comments.tasteRating',
        'comments.textureRating',
        'comments.content'
      )
  )
  return result as FruitWithComment[]
}
```

</details>