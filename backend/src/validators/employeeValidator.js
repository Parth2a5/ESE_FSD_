export const normalizeEmployeePayload = (body, partial = false) => {
  const payload = {};

  if (partial) {
    if (body.name !== undefined) payload.name = body.name?.trim();
    if (body.email !== undefined) payload.email = body.email?.trim().toLowerCase();
    if (body.department !== undefined) payload.department = body.department?.trim();
    if (body.skills !== undefined) {
      payload.skills = Array.isArray(body.skills)
        ? body.skills
        : String(body.skills || '')
            .split(',')
            .map((skill) => skill.trim())
            .filter(Boolean);
    }
    if (body.performanceScore !== undefined) payload.performanceScore = Number(body.performanceScore);
    if (body.experience !== undefined) payload.experience = Number(body.experience);
    return payload;
  }

  const skills = Array.isArray(body.skills)
    ? body.skills
    : String(body.skills || '')
        .split(',')
        .map((skill) => skill.trim())
        .filter(Boolean);

  return {
    name: body.name?.trim(),
    email: body.email?.trim().toLowerCase(),
    department: body.department?.trim(),
    skills,
    performanceScore: Number(body.performanceScore),
    experience: Number(body.experience)
  };
};

export const validateEmployeePayload = (payload, partial = false) => {
  const errors = [];

  const has = (field) => payload[field] !== undefined && payload[field] !== null && payload[field] !== '';

  if (!partial || has('name')) {
    if (!has('name') || payload.name.length < 2) errors.push('Employee name must be at least 2 characters');
  }

  if (!partial || has('email')) {
    if (!/^\S+@\S+\.\S+$/.test(payload.email || '')) errors.push('Valid email is required');
  }

  if (!partial || has('department')) {
    if (!has('department')) errors.push('Department is required');
  }

  if (!partial || has('skills')) {
    if (!Array.isArray(payload.skills) || payload.skills.length === 0) errors.push('At least one skill is required');
  }

  if (!partial || has('performanceScore')) {
    if (!Number.isFinite(payload.performanceScore) || payload.performanceScore < 0 || payload.performanceScore > 100) {
      errors.push('Performance score must be between 0 and 100');
    }
  }

  if (!partial || has('experience')) {
    if (!Number.isFinite(payload.experience) || payload.experience < 0) errors.push('Experience must be 0 or greater');
  }

  return errors;
};
