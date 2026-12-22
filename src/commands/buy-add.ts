import { parseArgs } from 'node:util'
import { post } from '../api.ts'

export const buyAdd = async (args: string[]) => {
  const { values } = parseArgs({
    args,
    options: {
      content: { type: 'string' },
      email: { type: 'string' },
      phone: { type: 'string' },
      min: { type: 'string' },
      max: { type: 'string' },
    },
  })
  const { min, max, ...listing } = values

  const { id } = (await post('/buy', { ...listing, budget_min: Number(min), budget_max: Number(max) })) as { id: number }
  console.log(`Listing added, id: ${id}`)
}
