import { useEffect, useState } from 'react';
import { api, getErrorMessage } from '../api.js';

const initialForm = {
  name: '',
  email: '',
  department: '',
  skills: '',
  performanceScore: '',
  experience: ''
};

export default function EmployeeForm({ employee, onSaved, onCancel }) {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (employee) {
      setForm({
        name: employee.name,
        email: employee.email,
        department: employee.department,
        skills: employee.skills.join(', '),
        performanceScore: employee.performanceScore,
        experience: employee.experience
      });
    } else {
      setForm(initialForm);
    }
  }, [employee]);

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage('');

    const payload = {
      ...form,
      skills: form.skills.split(',').map((skill) => skill.trim()).filter(Boolean),
      performanceScore: Number(form.performanceScore),
      experience: Number(form.experience)
    };

    try {
      if (employee) {
        await api.patch(`/employees/${employee._id}`, payload);
        setMessage('Employee updated successfully');
      } else {
        await api.post('/employees', payload);
        setMessage('Employee stored successfully');
      }
      setForm(initialForm);
      onSaved();
    } catch (error) {
      setMessage(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Employee Registration</p>
          <h2>{employee ? 'Update Employee' : 'Add Employee'}</h2>
        </div>
        {employee && (
          <button type="button" className="ghost-button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>

      <form className="form-stack" onSubmit={submit}>
        <label>
          Employee Name
          <input name="name" value={form.name} onChange={updateField} placeholder="Aman Verma" required />
        </label>
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={updateField} placeholder="aman@gmail.com" required />
        </label>
        <label>
          Department
          <input name="department" value={form.department} onChange={updateField} placeholder="Development" required />
        </label>
        <label>
          Skills
          <input name="skills" value={form.skills} onChange={updateField} placeholder="React, Node.js, MongoDB" required />
        </label>
        <div className="two-column">
          <label>
            Performance Score
            <input
              name="performanceScore"
              type="number"
              min="0"
              max="100"
              value={form.performanceScore}
              onChange={updateField}
              required
            />
          </label>
          <label>
            Experience
            <input name="experience" type="number" min="0" value={form.experience} onChange={updateField} required />
          </label>
        </div>
        {message && <div className="notice">{message}</div>}
        <button type="submit" className="primary-button" disabled={saving}>
          {saving ? 'Saving...' : employee ? 'Update Employee' : 'Add Employee'}
        </button>
      </form>
    </section>
  );
}
