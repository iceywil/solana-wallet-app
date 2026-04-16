"use client";

import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { useWallet } from "@solana/wallet-adapter-react";
import WalletInfo from "@/components/WalletInfo";

export default function Home() {
  const { connected } = useWallet();

  return (
    <div className="flex flex-1 flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-950 via-purple-950 to-gray-950 px-4">
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-4xl font-bold text-white tracking-tight">Solana Wallet</h1>
        <p className="text-white/50 text-sm">Devnet · Connect, view balance, send SOL</p>

        <WalletMultiButton className="!bg-purple-600 hover:!bg-purple-500 !rounded-xl !font-semibold" />

        {connected && <WalletInfo />}

        {!connected && (
          <p className="mt-4 text-white/30 text-sm">Connect your wallet to get started</p>
        )}
      </div>
    </div>
  );
}
