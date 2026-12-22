# Running Deals for manufacturing machines

Realistically, in the first months this is a **hands-on operator job**, not a hands-off platform. Sellers only pay if buyers are there, so most of your day goes into finding buyers.

## Daily routine (about 2 to 3 hours)

1. **Find demand (about 1 hour).** Look where buyers already ask: LinkedIn posts, machinery forums, wanted ads, tender boards and Facebook groups. Message them: "Want me to put this in front of 50 dealers for free?" At first you write the brief together with them, including budget and location. Aim for 3 to 5 good listings a day.
2. **Check quality (20 minutes).** Review new listings: realistic budget, enough detail, working email and phone. Fix or remove weak ones.
3. **Tell sellers (30 minutes).** Sellers won't search daily, so you email dealers and refurbishers a short summary: "This week: two buyers want 5-axis machining centers, budgets $60k to $120k." Actual contact details stay locked until they unlock.
4. **Payments and support (15 minutes).** Check Stripe, refunds and seller questions.

## Weekly

Review listings, unlocks and revenue, and ask a few sellers whether the leads were real. The key number is the share of listings that get unlocked within 7 days. If it's low, the problem is either lead quality or seller awareness, and the feedback will tell you which.

## Code this suggests

A small admin tool to list, edit and delete listings, and an automatic weekly seller digest, so you don't write the emails by hand.

## Caution

Machinery buying cycles can be long, so 7 days may be too short for some requests. Watch whether buyers repost.

# Basic usage

Requires Node 24+ and pnpm. Run `pnpm install`, then set `API_URL` and `ADMIN_KEY` in `.env.production` (prod) and `.env` (dev).

```bash
# List commands
pnpm commands

# Add a company
pnpm company-add --name "Acme" --email sales@acme.com --description "Used CNC machines and servicing"

# Find companies matching a buyer listing (by listing ID)
pnpm company-search 12

# Add buyer listing
pnpm buy-add --content "Looking for a used 5 axis machiinig center"
```

`--website https://acme.com` is optional for `company-add`.

Commands run on prod. Add `:dev` (for example `pnpm company-search:dev 12`) to use your local `deals-api`.
