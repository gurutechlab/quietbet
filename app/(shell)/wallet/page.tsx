export default function WalletPage() {
  return (
    <div className="mx-auto max-w-lg space-y-4">
      <h1 className="text-xl font-semibold text-rh-text">Wallet</h1>
      <p className="text-sm text-rh-text-muted">Mock balances for demo UI only.</p>
      <div className="rounded-xl border border-rh-border bg-rh-bg-raised p-4 space-y-2 font-mono text-sm">
        <div className="flex justify-between text-rh-text">
          <span>USD</span>
          <span>$1,240.00</span>
        </div>
        <div className="flex justify-between text-rh-text-muted">
          <span>ETH</span>
          <span>0.42</span>
        </div>
        <div className="flex justify-between text-rh-text-muted">
          <span>USDC</span>
          <span>120.00</span>
        </div>
      </div>
    </div>
  );
}
