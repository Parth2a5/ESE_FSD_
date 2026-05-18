import { api, getErrorMessage } from '../api.js';

export default function EmployeeList({ employees, loading, onEdit, onDeleted, onError }) {
  const remove = async (employee) => {
    const confirmed = window.confirm(`Delete ${employee.name}?`);
    if (!confirmed) return;

    try {
      await api.delete(`/employees/${employee._id}`);
      onDeleted();
    } catch (error) {
      onError(getErrorMessage(error));
    }
  };

  return (
    <section className="panel table-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Rankings</p>
          <h2>Employee List</h2>
        </div>
        <span className="count-pill">{employees.length} Records</span>
      </div>

      {loading ? (
        <div className="empty-state">Loading employees...</div>
      ) : employees.length === 0 ? (
        <div className="empty-state">No employee records found.</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Name</th>
                <th>Department</th>
                <th>Skills</th>
                <th>Score</th>
                <th>Exp.</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee, index) => (
                <tr key={employee._id}>
                  <td>{index + 1}</td>
                  <td>
                    <strong>{employee.name}</strong>
                    <span>{employee.email}</span>
                  </td>
                  <td>{employee.department}</td>
                  <td>
                    <div className="skill-list">
                      {employee.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <span className={employee.performanceScore >= 85 ? 'score high' : employee.performanceScore >= 65 ? 'score mid' : 'score low'}>
                      {employee.performanceScore}
                    </span>
                  </td>
                  <td>{employee.experience} yrs</td>
                  <td>
                    <div className="row-actions">
                      <button type="button" className="ghost-button compact" onClick={() => onEdit(employee)}>
                        Edit
                      </button>
                      <button type="button" className="danger-button compact" onClick={() => remove(employee)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
