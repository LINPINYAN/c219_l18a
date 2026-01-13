// src/components/Register.jsx
import { useLocation } from 'react-router-dom';
import { useState, useMemo } from 'react';
import { diplomas } from '../data';

export default function Register() {
  const location = useLocation();
  const preselect = location.state?.preselect;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedDiploma, setSelectedDiploma] = useState(preselect?.diplomaId || '');
  const [selectedModule, setSelectedModule] = useState(preselect?.moduleId || '');
  const [submitted, setSubmitted] = useState(null);

  const modulesForDiploma = useMemo(() => {
    return diplomas.find((d) => d.id === selectedDiploma)?.modules || [];
  }, [selectedDiploma]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted({
      name,
      email,
      diploma: diplomas.find((d) => d.id === selectedDiploma)?.name || '—',
      module:
        modulesForDiploma.find((m) => m.id === selectedModule)?.name ||
        (selectedDiploma ? 'Any module in diploma' : '—'),
    });
  };

  if (submitted) {
    return (
      <div>
        <h2>Registration received</h2>
        <p><strong>Name:</strong> {submitted.name}</p>
        <p><strong>Email:</strong> {submitted.email}</p>
        <p><strong>Diploma:</strong> {submitted.diploma}</p>
        <p><strong>Module:</strong> {submitted.module}</p>
        <p>We’ll reach out with next steps. Thanks for your interest!</p>
        <button onClick={() => setSubmitted(null)}>Submit another</button>
      </div>
    );
  }

  return (
    <div>
      <h2>Register your interest</h2>
      <p>Tell us who you are and which course caught your eye.</p>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12, maxWidth: 520 }}>
        <label>
          <div>Name</div>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Your full name"
          />
        </label>

        <label>
          <div>Email</div>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="you@example.com"
          />
        </label>

        <label>
          <div>Diploma</div>
          <select
            value={selectedDiploma}
            onChange={(e) => {
              setSelectedDiploma(e.target.value);
              setSelectedModule('');
            }}
            required
          >
            <option value="" disabled>Select a diploma</option>
            {diplomas.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
        </label>

        <label>
          <div>Module (optional)</div>
          <select
            value={selectedModule}
            onChange={(e) => setSelectedModule(e.target.value)}
            disabled={!selectedDiploma}
          >
            <option value="">Any module in selected diploma</option>
            {modulesForDiploma.map((m) => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>
        </label>

        <button type="submit">Submit interest</button>
      </form>
    </div>
  );
}