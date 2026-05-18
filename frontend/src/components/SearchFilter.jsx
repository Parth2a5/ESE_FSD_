import { useState } from 'react';

export default function SearchFilter({ filters, onSearch }) {
  const [localFilters, setLocalFilters] = useState(filters);

  const updateField = (event) => {
    setLocalFilters((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = (event) => {
    event.preventDefault();
    onSearch(localFilters);
  };

  const reset = () => {
    const empty = { department: '', skill: '', minScore: '', minExperience: '' };
    setLocalFilters(empty);
    onSearch(empty);
  };

  return (
    <form className="filter-bar" onSubmit={submit}>
      <input name="department" value={localFilters.department} onChange={updateField} placeholder="Department" />
      <input name="skill" value={localFilters.skill} onChange={updateField} placeholder="Skill" />
      <input name="minScore" type="number" min="0" max="100" value={localFilters.minScore} onChange={updateField} placeholder="Min score" />
      <input
        name="minExperience"
        type="number"
        min="0"
        value={localFilters.minExperience}
        onChange={updateField}
        placeholder="Min exp."
      />
      <button type="submit" className="primary-button compact">Search</button>
      <button type="button" className="ghost-button compact" onClick={reset}>Reset</button>
    </form>
  );
}
