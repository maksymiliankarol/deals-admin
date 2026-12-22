import { parseArgs } from 'node:util'
import { post } from '../api.ts'

export const companyAdd = async (args: string[]) => {
  const { values } = parseArgs({
    args,
    options: {
      name: { type: 'string' },
      email: { type: 'string' },
      website: { type: 'string' },
      description: { type: 'string' },
    },
  })

  const { id } = (await post('/admin/companies', values)) as { id: number }
  console.log(`Company added, id: ${id}`)
}
