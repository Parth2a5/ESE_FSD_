const buildLocalRecommendation = (employees) => {
  const ranked = [...employees].sort((a, b) => b.performanceScore - a.performanceScore || b.experience - a.experience);

  return ranked.map((employee, index) => {
    const missingCore = ['Leadership', 'Communication', 'Data Analysis'].filter(
      (skill) => !employee.skills.map((item) => item.toLowerCase()).includes(skill.toLowerCase())
    );

    let promotion = 'Not ready for promotion yet';
    if (employee.performanceScore >= 85 && employee.experience >= 2) {
      promotion = 'Strong promotion candidate';
    } else if (employee.performanceScore >= 70) {
      promotion = 'Potential future promotion candidate';
    }

    return {
      rank: index + 1,
      employeeId: employee._id,
      name: employee.name,
      department: employee.department,
      performanceScore: employee.performanceScore,
      promotionRecommendation: promotion,
      trainingSuggestions: missingCore.slice(0, 2),
      feedback:
        employee.performanceScore >= 85
          ? 'Excellent performer. Assign leadership opportunities and advanced project ownership.'
          : employee.performanceScore >= 65
            ? 'Good performer. Improve consistency with focused upskilling and mentoring.'
            : 'Needs improvement. Create a structured training plan with measurable milestones.'
    };
  });
};

const buildPrompt = (employees) => `
You are an HR analytics assistant. Analyze these employee records and return strict JSON only.

Required JSON format:
{
  "summary": "short overall summary",
  "recommendations": [
    {
      "rank": 1,
      "employeeId": "id",
      "name": "employee name",
      "promotionRecommendation": "promotion decision",
      "trainingSuggestions": ["skill 1", "skill 2"],
      "feedback": "specific feedback"
    }
  ]
}

Rules:
- Rank employees by promotion readiness using performance score, experience, and skill relevance.
- High performance employees should get promotion suggestions.
- Low score employees should receive improvement feedback.
- Employees with missing skills should get skill enhancement recommendations.

Employees:
${JSON.stringify(employees, null, 2)}
`;

export const generateRecommendations = async (employees) => {
  if (!process.env.AI_API_KEY) {
    return {
      provider: 'local-fallback',
      summary: 'AI_API_KEY not configured. Returned rule-based recommendations for testing.',
      recommendations: buildLocalRecommendation(employees)
    };
  }

  const response = await fetch(process.env.AI_API_URL || 'https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.AI_API_KEY}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': process.env.FRONTEND_URL || 'http://localhost:5173',
      'X-Title': 'Employee Performance Analytics'
    },
    body: JSON.stringify({
      model: process.env.AI_MODEL || 'openai/gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'Return only valid JSON. Do not include markdown.'
        },
        {
          role: 'user',
          content: buildPrompt(employees)
        }
      ],
      temperature: 0.2
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`AI API request failed: ${errorText}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error('AI API returned an empty response');
  }

  try {
    return {
      provider: process.env.AI_API_URL || 'openai-compatible',
      ...JSON.parse(content)
    };
  } catch (error) {
    return {
      provider: process.env.AI_API_URL || 'openai-compatible',
      summary: 'AI returned text feedback instead of JSON.',
      recommendations: [],
      raw: content
    };
  }
};
