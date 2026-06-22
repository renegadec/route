<p align="center">
  <br>
  <strong>Route</strong>
  <br>
  <em>Payments for African businesses.</em>
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#built-with">Built with</a> •
  <a href="#getting-started">Getting started</a> •
  <a href="#api">API</a> •
  <a href="#design">Design</a>
</p>

---

Route helps African businesses accept payments from anyone, anywhere. Create an invoice, share a link, get settled in EcoCash, bank transfer, or USD.

You focus on your business. We handle the payments.

---

## Features

- **Invoice-based payments** — Create invoices and share payment links. Customers pay in minutes, no account needed.
- **Multiple settlement options** — Get paid via EcoCash, bank transfer, or USD wallet. However works for you.
- **Developer API** — REST API with simple API key auth. Create invoices, check status, build custom integrations.
- **Merchant dashboard** — Real-time stats, invoice management, payment tracking.
- **Hosted checkout** — Clean, branded payment page for your customers.
- **SI 99 compliant** — Built within Zimbabwe's VASP regulatory framework.

## Built with

| | |
|---|---|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v4 + Inter |
| **Database** | PostgreSQL (Prisma ORM) |
| **Payments** | x402 protocol (Polygon USDT) |
| **Auth** | API key-based |

## Color palette

```
Primary  #1b1b3a  Deep indigo
Accent   #c8913e  Warm gold
Surface  #f5f5fa  Purple-tinted light
Border   #e2e2ec  Subtle gray
Muted    #8b8ca7  Soft purple-gray
```

## Getting started

```bash
# Clone
git clone https://github.com/renegadec/route.git
cd route

# Install
npm install

# Set up your database
cp .env.example .env.local
# Edit DATABASE_URL and auth credentials

# Run migrations
npx prisma migrate dev

# Start
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── signup/               # Merchant registration
│   ├── signin/               # Sign in
│   ├── dashboard/
│   │   ├── page.tsx          # Stats overview
│   │   ├── invoices/         # Invoice list
│   │   └── settings/         # API key config + docs
│   ├── checkout/[id]/        # Customer payment page
│   └── api/
│       ├── merchants/        # POST /api/merchants
│       ├── invoices/         # GET/POST /api/invoices
│       ├── dashboard/        # GET /api/dashboard/stats
│       └── x402/             # POST /api/x402, /api/x402/settle
├── lib/
│   ├── prisma.ts
│   ├── api-keys.ts
│   └── x402.ts
└── prisma/
    └── schema.prisma
```

## API

All endpoints require an API key in the `Authorization: Bearer ***` header.

```bash
# Create an invoice
curl -X POST https://route.co.zw/api/invoices \
  -H "Authorization: Bearer route_***" \
  -H "Content-Type: application/json" \
  -d '{"amount": 20.00, "description": "Consulting fee"}'

# Response
{
  "invoice": {
    "id": "inv_abc123",
    "amount": 20.00,
    "status": "pending",
    "checkoutUrl": "https://route.co.zw/checkout/inv_abc123"
  }
}
```

```bash
# List invoices
curl https://route.co.zw/api/invoices \
  -H "Authorization: Bearer route_***"

# Get invoice status
curl https://route.co.zw/api/invoices/inv_abc123 \
  -H "Authorization: Bearer route_***"
```

## Design

Route's UI is inspired by:

- **Mercury** — Clean B2B fintech design, deep indigo palette, premium whitespace
- **Stripe** — Ambient depth effects, developer-first clarity
- **Paystack** — African fintech execution, approachable tone
- **Plaid** — Product catalog layout, API infrastructure presentation

Font: Inter. Accent colors: deep indigo with warm gold highlights.

---

<p align="center">
  <sub>Built for African businesses.</sub>
</p>
