import React, { useRef, useState } from 'react';
import { ImagePlus, Sparkles, Trash2, ArrowLeft, ArrowRight } from 'lucide-react';
import type { HabitItem, VisionCard } from '../../core/types';
import { CARD_COLORS } from '../../core/themes';
import { compressImageFile, uid } from '../../core/imageUtils';
import './vision-board.css';

interface VisionBoardPageProps {
  cards: VisionCard[];
  onChangeCards: (next: VisionCard[]) => void;
}

export const VisionBoardPage: React.FC<VisionBoardPageProps> = ({ cards, onChangeCards }) => {
  const [quoteTitle, setQuoteTitle] = useState('');
  const [quoteSub, setQuoteSub] = useState('');
  const [accent, setAccent] = useState<HabitItem['color']>('blush');
  const [imageCaption, setImageCaption] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const addQuote = () => {
    if (!quoteTitle.trim()) return;
    onChangeCards([
      ...cards,
      {
        id: uid('vc'),
        type: 'quote',
        title: quoteTitle.trim(),
        subtitle: quoteSub.trim() || undefined,
        accent,
      },
    ]);
    setQuoteTitle('');
    setQuoteSub('');
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 900, 0.74);
      onChangeCards([
        {
          id: uid('vc'),
          type: 'image',
          title: imageCaption.trim() || file.name.replace(/\.[^.]+$/, ''),
          imageDataUrl: dataUrl,
          accent: 'lavender',
        },
        ...cards,
      ]);
      setImageCaption('');
    } catch {
      // ignore invalid file
    }
  };

  const moveCard = (index: number, delta: number) => {
    const target = index + delta;
    if (target < 0 || target >= cards.length) return;
    const copy = [...cards];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    onChangeCards(copy);
  };

  return (
    <div className="vision-page">
      <section className="glass-panel">
        <div className="panel-header">
          <div>
            <h1 className="page-title">2027 Vision Board</h1>
            <p className="page-subtitle">
              Pin photos (auto-compressed to stay ultra-light on iPhone) and affirmations that inspire your 2027.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn btn-primary" onClick={() => fileRef.current?.click()}>
              <ImagePlus size={15} /> Upload Photo
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handlePhotoUpload}
            />
          </div>
        </div>

        <div className="vision-add-row">
          <input
            className="glass-input"
            placeholder="Add an affirmation or 2027 milestone card..."
            value={quoteTitle}
            onChange={(e) => setQuoteTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addQuote()}
          />
          <input
            className="glass-input"
            placeholder="Subtitle (optional)"
            value={quoteSub}
            onChange={(e) => setQuoteSub(e.target.value)}
          />
          <select
            className="glass-select"
            style={{ width: 130 }}
            value={accent}
            onChange={(e) => setAccent(e.target.value as HabitItem['color'])}
          >
            <option value="blush">Blush</option>
            <option value="lavender">Lavender</option>
            <option value="peach">Peach</option>
            <option value="mint">Mint</option>
            <option value="sky">Sky</option>
            <option value="butter">Butter</option>
          </select>
          <button type="button" className="btn btn-glass" onClick={addQuote}>
            <Sparkles size={14} /> Pin Card
          </button>
        </div>
      </section>

      <div className="vision-grid">
        {cards.map((card, idx) => {
          const palette = CARD_COLORS[card.accent] || CARD_COLORS.blush;
          return (
            <article
              key={card.id}
              className={`vision-card vision-card--${card.type}`}
              style={card.type === 'quote' ? { background: palette.bg, borderColor: palette.border } : undefined}
            >
              {card.type === 'image' && card.imageDataUrl && (
                <img src={card.imageDataUrl} alt={card.title} className="vision-photo" />
              )}
              <div className="vision-card-body">
                <h3 className="serif-heading vision-card-title">{card.title}</h3>
                {card.subtitle && <p className="vision-card-sub">{card.subtitle}</p>}
              </div>

              <div className="vision-card-controls">
                <button
                  type="button"
                  className="icon-circle-btn"
                  onClick={() => moveCard(idx, -1)}
                  disabled={idx === 0}
                  aria-label="Move left"
                >
                  <ArrowLeft size={13} />
                </button>
                <button
                  type="button"
                  className="icon-circle-btn"
                  onClick={() => moveCard(idx, 1)}
                  disabled={idx === cards.length - 1}
                  aria-label="Move right"
                >
                  <ArrowRight size={13} />
                </button>
                <button
                  type="button"
                  className="icon-circle-btn"
                  onClick={() => onChangeCards(cards.filter((c) => c.id !== card.id))}
                  aria-label="Remove card"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
