import { useState, useEffect } from 'react';

export default function PriceRangeFilter({ min, max, value, onChange }) {
  const [range, setRange] = useState([min, max]);

  useEffect(() => {
    setRange(value);
  }, [value]);

  const handleChange = (index, rawValue) => {
    const num = Number(rawValue);
    const updated = [...range];
    if (index === 0) {
      updated[0] = Math.min(num, range[1]);
    } else {
      updated[1] = Math.max(num, range[0]);
    }
    setRange(updated);
    onChange(updated);
  };

  if (min === max) return null;

  return (
    <div className="p-3 rounded-3 mb-3 bg-white border" style={{ borderColor: 'rgba(213,169,167,0.4)' }}>
      <h6 className="font-serif fw-semibold mb-3">Price Range</h6>
      <div className="d-flex justify-content-between fw-semibold small mb-2" style={{ color: 'var(--elzora-burgundy)' }}>
        <span>₹{range[0].toLocaleString('en-IN')}</span>
        <span>₹{range[1].toLocaleString('en-IN')}</span>
      </div>

      <div className="range-container">
        <div className="range-track-bg" />
        <input
          type="range"
          min={min}
          max={max}
          value={range[0]}
          onChange={(e) => handleChange(0, e.target.value)}
        />
        <input
          type="range"
          min={min}
          max={max}
          value={range[1]}
          onChange={(e) => handleChange(1, e.target.value)}
        />
      </div>

      <div className="d-flex justify-content-between text-muted" style={{ fontSize: '0.75rem' }}>
        <span>Min: ₹{min.toLocaleString('en-IN')}</span>
        <span>Max: ₹{max.toLocaleString('en-IN')}</span>
      </div>
    </div>
  );
}