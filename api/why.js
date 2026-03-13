// api/why.js — Vercel serverless function
// Uses AI to distill a user's spoken/typed reason into a personal why statement

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { raw } = req.body;
  if (!raw || typeof raw !== 'string') {
    return res.status(400).json({ error: 'Invalid request' });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ why: raw });
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 200,
        system: `You are helping someone in sobriety recovery capture their personal reason for quitting alcohol.
The user has spoken or typed their reason in their own words. Your job is to:
1. Distill it into a single, emotionally resonant 1–2 sentence "Why Statement" written in first person (starting with "I")
2. Keep it in their voice — warm, personal, specific
3. Return ONLY the why statement itself — no quotes, no commentary, no explanation
4. Make it powerful enough to read during a moment of weakness`,
        messages: [{
          role: 'user',
          content: `Here is what the person said about why they want to be sober:\n\n"${raw}"\n\nWrite their personal why statement.`
        }]
      })
    });

    const data = await response.json();
    const why = data.content?.[0]?.text?.trim() || raw;
    return res.status(200).json({ why });

  } catch (error) {
    console.error('Why API error:', error);
    return res.status(200).json({ why: raw });
  }
}
