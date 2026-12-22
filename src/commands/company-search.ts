import { post } from '../api.ts'

type Company = { id: number; name: string; email: string; website: string | null; description: string; score: number }

export const companySearch = async ([id]: string[]) => {
  const companies = (await post('/admin/search', { id: Number(id) })) as Company[]
  if (!companies.length) console.log('No matching companies')
  else console.log(companies)
}
