import { buyAdd } from "./commands/buy-add.ts";
import { companyAdd } from "./commands/company-add.ts";
import { companySearch } from "./commands/company-search.ts";

const commands: Record<string, { usage: string; run: (args: string[]) => Promise<void> }> = {
  'company-add': {
    usage: '--name <name> --email <email> --description <text> [--website <url>]',
    run: companyAdd,
  },
  'company-search': {
    usage: '<listing-id>',
    run: companySearch,
  },
  'buy-add': {
    usage: '--content <text> --email <email> --phone <phone> --min <usd> --max <usd>',
    run: buyAdd,
  },
}

const help = Object.entries(commands)
  .map(([name, { usage }]) => `  ${name} ${usage}`)
  .join('\n')

const [name = 'help', ...args] = process.argv.slice(2)

try {
  if (name === 'help') console.log(`Commands:\n${help}`)
  else if (Object.hasOwn(commands, name)) await commands[name].run(args)
  else throw new Error(`Unknown command: ${name}\nCommands:\n${help}`)
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
}
