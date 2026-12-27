import React, { useState } from 'react';
import { Coins, Plus, Trash2, TrendingUp } from 'lucide-react';
import type { FinanceEntry, SavingsJar } from '../../core/types';
import { CARD_COLORS } from '../../core/themes';
import { getTodayKey, uid } from '../../core/imageUtils';
import './finances.css';

interface FinancesPageProps {
  jars: SavingsJar[];
  entries: FinanceEntry[];
  onChangeJars: (next: SavingsJar[]) => void;
  onChangeEntries: (next: FinanceEntry[]) => void;
  onCelebrate: (message: string) => void;
}

export const FinancesPage: React.FC<FinancesPageProps> = ({
  jars,
  entries,
  onChangeJars,
  onChangeEntries,
  onCelebrate,
}) => {
  const [newJarTitle, setNewJarTitle] = useState('');
  const [newJarTarget, setNewJarTarget] = useState(50000);
  const [txTitle, setTxTitle] = useState('');
  const [txAmount, setTxAmount] = useState('');
  const [txType, setTxType] = useState<FinanceEntry['type']>('saving');

  const totalSaved = jars.reduce((s, j) => s + j.savedInr, 0);
  const totalTarget = jars.reduce((s, j) => s + j.targetInr, 0);

  const addToJar = (jarId: string, delta: number) => {
    onChangeJars(
      jars.map((j) => {
        if (j.id !== jarId) return j;
        const nextSaved = Math.max(0, j.savedInr + delta);
        if (delta > 0) onCelebrate(`+₹${delta.toLocaleString('en-IN')} added to ${j.title}! 🪙`);
        return { ...j, savedInr: nextSaved };
      })
    );
  };

  const createJar = () => {
    if (!newJarTitle.trim()) return;
    const colors: Array<SavingsJar['color']> = ['mint', 'peach', 'lavender', 'butter', 'sky'];
    onChangeJars([
      ...jars,
      {
        id: uid('jar'),
        title: newJarTitle.trim(),
        icon: '🪙',
        targetInr: Math.max(1000, newJarTarget),
        savedInr: 0,
        color: colors[jars.length % colors.length],
      },
    ]);
    setNewJarTitle('');
  };

  const addEntry = () => {
    const amt = Number(txAmount);
    if (!txTitle.trim() || !amt) return;
    onChangeEntries([
      {
        id: uid('fin'),
        date: getTodayKey(),
        title: txTitle.trim(),
        amountInr: Math.abs(amt),
        type: txType,
        category: txType === 'income' ? 'Income' : txType === 'saving' ? 'Savings' : 'Expense',
      },
      ...entries,
    ]);
    setTxTitle('');
    setTxAmount('');
  };

  return (
    <div className="finances-page">
      <section className="glass-panel">
        <div className="panel-header" style={{ marginBottom: 0 }}>
          <div>
            <h1 className="page-title">Finances &amp; Savings Jars</h1>
            <p className="page-subtitle">Watch your 2027 savings jars fill up in ₹ INR and track monthly flow.</p>
          </div>
          <div className="study-total-pill">
            <Coins size={16} />
            <span className="doto-num" style={{ fontSize: '1.25rem' }}>
              ₹{totalSaved.toLocaleString('en-IN')}
            </span>
            <span>of ₹{totalTarget.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </section>

      {/* Visual Savings Jars */}
      <div className="jars-grid">
        {jars.map((jar) => {
          const pct = Math.min(100, Math.round((jar.savedInr / Math.max(1, jar.targetInr)) * 100));
          const palette = CARD_COLORS[jar.color] || CARD_COLORS.mint;
          return (
            <article
              key={jar.id}
              className="jar-card"
              style={{ background: palette.bg, borderColor: palette.border }}
            >
              <div className="jar-top">
                <strong>{jar.icon} {jar.title}</strong>
                <button
                  type="button"
                  className="icon-circle-btn"
                  onClick={() => onChangeJars(jars.filter((x) => x.id !== jar.id))}
                  aria-label="Delete jar"
                >
                  <Trash2 size={13} />
                </button>
              </div>

              <div className="jar-visual-wrap">
                <div className="jar-bottle">
                  <div className="jar-lid" />
                  <div className="jar-glass-body">
                    <div className="jar-fill" style={{ height: `${pct}%`, background: palette.accent }} />
                    <span className="doto-num jar-pct-label">{pct}%</span>
                  </div>
                </div>

                <div className="jar-numbers">
                  <div className="doto-num" style={{ fontSize: '1.4rem' }}>
                    ₹{jar.savedInr.toLocaleString('en-IN')}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                    goal ₹{jar.targetInr.toLocaleString('en-IN')}
                  </div>
                  <div className="jar-quick-btns">
                    <button type="button" className="btn btn-glass btn-sm" onClick={() => addToJar(jar.id, 1000)}>
                      +₹1k
                    </button>
                    <button type="button" className="btn btn-glass btn-sm" onClick={() => addToJar(jar.id, 5000)}>
                      +₹5k
                    </button>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => addToJar(jar.id, -1000)}>
                      -₹1k
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Add New Savings Jar + Quick Transaction Log */}
      <div className="fin-lower-grid">
        <section className="glass-panel">
          <h3 className="serif-heading" style={{ fontSize: '1.25rem', marginBottom: 12 }}>
            Add a Savings Jar
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <input
              className="glass-input"
              placeholder="Jar name (e.g. MacBook Pro Upgrade)"
              value={newJarTitle}
              onChange={(e) => setNewJarTitle(e.target.value)}
            />
            <input
              type="number"
              className="glass-input"
              placeholder="Target in ₹"
              value={newJarTarget}
              onChange={(e) => setNewJarTarget(Number(e.target.value) || 0)}
            />
            <button type="button" className="btn btn-primary" onClick={createJar}>
              <Plus size={15} /> Create Savings Jar
            </button>
          </div>
        </section>

        <section className="glass-panel">
          <h3 className="serif-heading" style={{ fontSize: '1.25rem', marginBottom: 12 }}>
            <TrendingUp size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Money Log
          </h3>
          <div className="fin-tx-form">
            <input
              className="glass-input"
              placeholder="Description (e.g. Monthly SIP, Cafe)"
              value={txTitle}
              onChange={(e) => setTxTitle(e.target.value)}
            />
            <input
              type="number"
              className="glass-input"
              placeholder="₹ Amount"
              value={txAmount}
              onChange={(e) => setTxAmount(e.target.value)}
            />
            <select
              className="glass-select"
              value={txType}
              onChange={(e) => setTxType(e.target.value as FinanceEntry['type'])}
            >
              <option value="saving">Saving</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            <button type="button" className="btn btn-primary btn-sm" onClick={addEntry}>
              Add
            </button>
          </div>

          <div className="fin-entries-list">
            {entries.slice(0, 8).map((en) => (
              <div key={en.id} className="fin-entry-row">
                <div>
                  <strong>{en.title}</strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--ink-secondary)' }}>
                    {en.date} · {en.category}
                  </div>
                </div>
                <span className={`fin-amt fin-amt--${en.type}`}>
                  {en.type === 'expense' ? '-' : '+'}₹{en.amountInr.toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
