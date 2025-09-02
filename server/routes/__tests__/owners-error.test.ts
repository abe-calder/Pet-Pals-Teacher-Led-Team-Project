import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest'
import request from 'supertest'
import { StatusCodes } from 'http-status-codes'
import server from '../../server.ts'
import * as db from '../../db/functions/pets.ts'
import connection from '../../db/connection.ts'

vi.mock('../../db/functions/pets.ts')

beforeAll(async () => {
  vi.spyOn(console, 'log').mockImplementation(() => {})
  await connection.migrate.latest()
})

afterAll(async () => {
  vi.restoreAllMocks()
  await connection.destroy()
})

describe('GET /owners', () => {
  it.todo('returns an error when the db fails')
})

describe('GET /owners/:id', () => {
  it.todo('returns an error when the db fails')
})
