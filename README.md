# Solana Wallet App

A minimal Next.js app to connect a Solana wallet, view your balance, and send SOL — all on Devnet.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![Solana](https://img.shields.io/badge/Solana-Devnet-9945FF?logo=solana)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss)

---

## Features

- **Connect wallet** — supports Phantom and Solflare via `@solana/wallet-adapter`
- **Live balance** — displays your SOL balance with real-time websocket updates
- **Send 0.01 SOL** — one-click transaction to a destination address on Devnet, with a Solana Explorer link on confirmation

## Tech Stack

| Layer | Library |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Wallet | [@solana/wallet-adapter](https://github.com/anza-xyz/wallet-adapter) |
| RPC | [@solana/web3.js](https://github.com/solana-labs/solana-web3.js) |

## Getting Started

### Prerequisites

- Node.js 18+
- A Solana wallet browser extension ([Phantom](https://phantom.app) or [Solflare](https://solflare.com))
- Devnet SOL — get some free from the [Solana Faucet](https://faucet.solana.com)

### Install & run

```bash
git clone https://github.com/iceywil/solana-wallet-app
cd solana-wallet-app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other commands

```bash
npm run build   # production build
npm run lint    # ESLint
```

## Project Structure

```
app/
  layout.tsx          # Root layout — mounts WalletContextProvider
  page.tsx            # Main page with connect button + wallet info
components/
  WalletContextProvider.tsx   # Solana connection + wallet adapter setup
  WalletInfo.tsx              # Address, balance, send button, tx feedback
next.config.ts        # Next.js config (Turbopack)
```

## Configuration

The app connects to **Devnet** by default. To switch to Mainnet, update the network in `components/WalletContextProvider.tsx`:

```ts
// Devnet (default)
const network = WalletAdapterNetwork.Devnet;

// Mainnet
const network = WalletAdapterNetwork.Mainnet;
```

The destination address for the send button is set in `components/WalletInfo.tsx`:

```ts
const DESTINATION_WALLET = new PublicKey("your-address-here");
```

## License

MIT
