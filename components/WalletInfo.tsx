"use client";

import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL, PublicKey, SystemProgram, Transaction } from "@solana/web3.js";
import { useCallback, useEffect, useState } from "react";

// Destination wallet for the "Send 0.01 SOL" button
const DESTINATION_WALLET = new PublicKey("7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU");

export default function WalletInfo() {
  const { connection } = useConnection();
  const { publicKey, sendTransaction, connected } = useWallet();
  const [balance, setBalance] = useState<number | null>(null);
  const [txSignature, setTxSignature] = useState<string | null>(null);
  const [txError, setTxError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const fetchBalance = useCallback(async () => {
    if (!publicKey) return;
    const lamports = await connection.getBalance(publicKey);
    setBalance(lamports / LAMPORTS_PER_SOL);
  }, [publicKey, connection]);

  useEffect(() => {
    fetchBalance();
    if (!publicKey) return;
    const id = connection.onAccountChange(publicKey, (info) => {
      setBalance(info.lamports / LAMPORTS_PER_SOL);
    });
    return () => { connection.removeAccountChangeListener(id); };
  }, [publicKey, connection, fetchBalance]);

  const sendSol = useCallback(async () => {
    if (!publicKey) return;
    setTxError(null);
    setTxSignature(null);
    setSending(true);
    try {
      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: publicKey,
          toPubkey: DESTINATION_WALLET,
          lamports: 0.01 * LAMPORTS_PER_SOL,
        })
      );
      const { blockhash } = await connection.getLatestBlockhash();
      transaction.recentBlockhash = blockhash;
      transaction.feePayer = publicKey;

      const sig = await sendTransaction(transaction, connection);
      await connection.confirmTransaction(sig, "confirmed");
      setTxSignature(sig);
      fetchBalance();
    } catch (e: unknown) {
      setTxError(e instanceof Error ? e.message : String(e));
    } finally {
      setSending(false);
    }
  }, [publicKey, connection, sendTransaction, fetchBalance]);

  if (!connected || !publicKey) return null;

  return (
    <div className="mt-8 w-full max-w-lg rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur space-y-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-purple-400">Public Address</p>
        <p className="mt-1 break-all font-mono text-sm text-white">{publicKey.toBase58()}</p>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-purple-400">Balance</p>
        <p className="mt-1 text-3xl font-bold text-white">
          {balance !== null ? `${balance.toFixed(4)} SOL` : "Loading…"}
        </p>
        <p className="text-xs text-white/40 mt-1">Devnet</p>
      </div>

      <button
        onClick={sendSol}
        disabled={sending || balance === null || balance < 0.01}
        className="w-full rounded-xl bg-purple-600 px-4 py-3 font-semibold text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {sending ? "Sending…" : "Send 0.01 SOL"}
      </button>

      {txSignature && (
        <div className="rounded-xl bg-green-900/40 p-3 text-xs">
          <p className="font-semibold text-green-400">Transaction confirmed!</p>
          <a
            href={`https://explorer.solana.com/tx/${txSignature}?cluster=devnet`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 block break-all font-mono text-green-300 underline"
          >
            {txSignature}
          </a>
        </div>
      )}

      {txError && (
        <div className="rounded-xl bg-red-900/40 p-3 text-xs">
          <p className="font-semibold text-red-400">Error</p>
          <p className="mt-1 text-red-300">{txError}</p>
        </div>
      )}
    </div>
  );
}
