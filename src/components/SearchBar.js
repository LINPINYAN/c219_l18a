// src/components/SearchBar.jsx
import { useEffect, useState } from 'react';

export default function SearchBar({ placeholder = 'Search diplomas or modules...', onChange }) {
  const [value, setValue] = useState('');
  useEffect(() => {
    const id = setTimeout(() => onChange?.(value.trim().toLowerCase()), 200);
    return () => clearTimeout(id);
  }, [value, onChange]);

  return (
    <div className="input-group" style={{ marginBottom: 12 }}>
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        aria-label="Search"
      />
      <button className="secondary" type="button" onClick={() => setValue('')}>Clear</button>
    </div>
  );
}