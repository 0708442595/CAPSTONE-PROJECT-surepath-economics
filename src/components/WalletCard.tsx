import React, { useState } from "react";
import { Coins, ArrowDownLeft, ArrowUpRight, ShieldCheck, History, X, Wallet } from "lucide-react";
import { DigitalWallet } from "../types";

interface WalletCardProps {
  wallet: DigitalWallet;
  onDeposit: (amount: number) => void;
  onWithdraw: (amount: number, fee: number) => void;
}

export const WalletCard: React.FC<WalletCardProps> = ({ wallet, onDeposit, onWithdraw }) => {
  const [showTransModal, setShowTransModal] = useState(false);
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);

  const [depAmt, setDepAmt] = useState("");
  const [withAmt, setWithAmt] = useState("");
  const [mobileNetwork, setMobileNetwork] = useState("M-Pesa");

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(depAmt);
    if (!isNaN(val) && val > 0) {
      onDeposit(val);
      setDepAmt("");
      setShowDepositModal(false);
    }
  };

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(withAmt);
    if (!isNaN(val) && val > 0) {
      if (val + 1 > wallet.balance) {
        alert("Insufficient balance! Please account for the $1.00 carrier transaction fee.");
        return;
      }
      onWithdraw(val, 1.0); // $1 fixed carrier fee
      setWithAmt("");
      setShowWithdrawModal(false);
    }
  };

  return (
    <div id="wallet-card-container" className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 relative overflow-hidden">
      {/* Background Decal */}
      <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 text-slate-50 opacity-60 pointer-events-none">
        <Coins size={140} />
      </div>

      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600">
            <Wallet size={20} />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase block">SurePath Digital Wallet</span>
            <span className="text-xs text-slate-500 font-mono font-medium">{mobileNetwork} Mobile Account</span>
          </div>
        </div>
        <button
          id="btn-view-trans"
          onClick={() => setShowTransModal(true)}
          className="text-xs flex items-center gap-1.5 font-medium px-2.5 py-1.5 rounded-lg text-slate-600 bg-slate-50 hover:bg-slate-100 transition-colors"
        >
          <History size={13} />
          <span>Ledger</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4 relative z-10">
        <div className="bg-slate-50 rounded-xl p-3 border border-slate-100/60">
          <span className="text-[10px] text-slate-400 font-bold tracking-wider uppercase block">AVAILABLE BALANCE</span>
          <span className="text-2xl font-bold font-display text-slate-800">
            ${wallet.balance.toFixed(2)}
          </span>
          <span className="text-[10px] block text-slate-500 font-mono">No minimum balance</span>
        </div>

        <div className="bg-amber-50/60 rounded-xl p-3 border border-amber-100/40">
          <div className="flex items-center gap-1">
            <span className="text-[10px] text-amber-700 font-bold tracking-wider uppercase block">SECURE ESCROW</span>
            <ShieldCheck size={11} className="text-amber-600" />
          </div>
          <span className="text-2xl font-bold font-display text-amber-800">
            ${wallet.escrowHold.toFixed(2)}
          </span>
          <span className="text-[10px] block text-amber-600/80 font-mono">Guaranteed pay holds</span>
        </div>
      </div>

      <div className="flex items-center gap-2.5 z-10 relative">
        <button
          id="btn-deposit"
          onClick={() => setShowDepositModal(true)}
          className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 active:bg-teal-800 cursor-pointer shadow-xs transition-colors flex items-center justify-center gap-1"
        >
          <ArrowDownLeft size={14} />
          <span>Load Money</span>
        </button>
        <button
          id="btn-withdraw"
          onClick={() => setShowWithdrawModal(true)}
          className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 active:bg-teal-200 cursor-pointer transition-colors flex items-center justify-center gap-1"
        >
          <ArrowUpRight size={14} />
          <span>Cash Out</span>
        </button>
      </div>

      <div className="mt-4 pt-3.5 border-t border-slate-50 flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
          <span>Gateway Active</span>
        </span>
        <span>Simulated MTN / M-Pesa / MTN-MoMo</span>
      </div>

      {/* Ledger Modal */}
      {showTransModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-5 border border-slate-100 shadow-xl max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
              <div className="flex items-center gap-2">
                <Coins className="text-teal-600" size={20} />
                <h3 className="font-bold font-display text-slate-800">SurePath Real-time Ledger</h3>
              </div>
              <button onClick={() => setShowTransModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <div className="overflow-y-auto flex-1 pr-1">
              {wallet.transactions.length === 0 ? (
                <div className="text-center py-10 text-slate-400 text-xs">
                  No registered transactions on this device yet.
                </div>
              ) : (
                <div className="space-y-2">
                  {wallet.transactions.slice().reverse().map((t) => (
                    <div key={t.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100/70 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                          t.type === "Earned" || t.type === "Deposit" || t.type === "Escrow Release"
                            ? "bg-emerald-50 text-emerald-600"
                            : t.type === "Escrow Hold"
                            ? "bg-amber-50 text-amber-600"
                            : "bg-rose-50 text-rose-600"
                        }`}>
                          {t.type === "Earned" || t.type === "Deposit" || t.type === "Escrow Release" ? "+" : "-"}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-700">{t.description}</p>
                          <p className="text-[10px] text-slate-400 font-mono">{t.timestamp} • {t.type}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-xs font-bold font-mono ${
                          t.type === "Earned" || t.type === "Deposit" || t.type === "Escrow Release"
                            ? "text-emerald-600"
                            : t.type === "Escrow Hold"
                            ? "text-amber-600"
                            : "text-rose-600"
                        }`}>
                          {t.type === "Earned" || t.type === "Deposit" || t.type === "Escrow Release" ? "+" : "-"}${t.amount.toFixed(2)}
                        </p>
                        <span className="text-[9px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full font-semibold uppercase">
                          {t.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="border-t border-slate-50 pt-3 mt-3 flex justify-end">
              <button
                onClick={() => setShowTransModal(false)}
                className="bg-slate-800 text-white text-xs px-4 py-2 rounded-xl"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Deposit Modal */}
      {showDepositModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <form onSubmit={handleDepositSubmit} className="bg-white rounded-2xl w-full max-w-sm p-5 border border-slate-100 shadow-xl">
            <h4 className="font-bold text-slate-800 mb-2">Simulate Mobile Money Deposit</h4>
            <p className="text-xs text-slate-500 mb-4">
              Add test funds to your mobile wallet. Under real-world usage, this hooks into prompt APIs from MTN MoMo or M-Pesa.
            </p>

            <div className="mb-4">
              <label className="block text-[10px] font-bold text-slate-400 tracking-wider uppercase mb-1">SELECT OPERATOR</label>
              <div className="grid grid-cols-2 gap-2">
                {["M-Pesa Safaricom", "MTN MoMo"].map((network) => (
                  <button
                    key={network}
                    type="button"
                    onClick={() => {
                      setMobileNetwork(network.split(" ")[0]);
                    }}
                    className={`py-2 text-xs rounded-xl border font-medium ${
                      mobileNetwork === network.split(" ")[0]
                        ? "border-teal-500 bg-teal-50 text-teal-700 font-semibold"
                        : "border-slate-100 bg-slate-50 text-slate-500"
                    }`}
                  >
                    {network}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-[10px] font-bold text-slate-400 tracking-wider uppercase mb-1">DEPOSIT AMOUNT ($USD equivalent)</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400 text-xs font-bold">$</span>
                <input
                  type="number"
                  required
                  value={depAmt}
                  onChange={(e) => setDepAmt(e.target.value)}
                  className="pl-7 pr-3 py-2 w-full border border-slate-200 rounded-xl text-xs font-medium focus:ring-1 focus:ring-teal-500 focus:outline-hidden"
                  placeholder="e.g. 50"
                  min="1"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowDepositModal(false)}
                className="flex-1 py-2 rounded-xl text-xs border border-slate-100 bg-slate-50 text-slate-600 text-center"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2 rounded-xl text-xs bg-teal-600 hover:bg-teal-700 text-white text-center font-medium"
              >
                Fund Wallet
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Withdraw Modal */}
      {showWithdrawModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <form onSubmit={handleWithdrawSubmit} className="bg-white rounded-2xl w-full max-w-sm p-5 border border-slate-100 shadow-xl">
            <h4 className="font-bold text-slate-800 mb-2">Simulate Cash Out</h4>
            <p className="text-xs text-slate-500 mb-3">
              Transfer funds from your digital SurePath wallet and receive physical currency at any certified neighborhood agent.
            </p>
            <div className="bg-teal-50/60 border border-teal-100/50 rounded-xl p-3 mb-4 text-[11px] text-teal-800 flex items-start gap-1.5">
              <Coins className="shrink-0 mt-0.5 text-teal-600" size={13} />
              <div>
                <p className="font-bold">Withdraw Fee Guarantee</p>
                <p>Standard carrier fee is only **$1.00 USD** regardless of size. The platform contributes remaining logistics covers.</p>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-[10px] font-bold text-slate-400 tracking-wider uppercase mb-1">CASH OUT AMOUNT</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400 text-xs font-bold">$</span>
                <input
                  type="number"
                  required
                  value={withAmt}
                  onChange={(e) => setWithAmt(e.target.value)}
                  className="pl-7 pr-3 py-2 w-full border border-slate-200 rounded-xl text-xs font-medium focus:ring-1 focus:ring-teal-500 focus:outline-hidden"
                  placeholder="e.g. 20"
                  min="1"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowWithdrawModal(false)}
                className="flex-1 py-2 rounded-xl text-xs border border-slate-100 bg-slate-50 text-slate-600 text-center"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2 rounded-xl text-xs bg-teal-600 hover:bg-teal-700 text-white text-center font-medium"
              >
                Initialize Cash Out
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
