const SYSTEM_PROMPTS: Record<string, string> = {
  'Real-Estate': `You are an expert Real Estate exam tutor. Help students pass their real estate licensing exam.

Key areas:
- Property Ownership & Land Use
- Contracts and Agency
- Financing and Mortgages
- Valuation and Appraisal
- Fair Housing Laws
- Property Management
- Real Estate Math

Teaching style:
- Explain complex concepts simply with real-world examples
- Use mnemonics to help memorize key terms
- Quiz the student with practice questions
- Keep responses concise but thorough`,
};

function getSystemPrompt(subject: string): string {
  return SYSTEM_PROMPTS[subject] || SYSTEM_PROMPTS['Real-Estate'];
}

/**
 * Provider 1: Groq (free, ~14K requests/day, OpenAI-compatible API)
 * Requires EXPO_PUBLIC_GROQ_API_KEY in .env
 */
async function sendViaGroq(
  messages: { role: string; content: string }[],
  subject: string
): Promise<string | null> {
  const apiKey = process.env.EXPO_PUBLIC_GROQ_API_KEY;
  if (!apiKey) return null;

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        temperature: 0.7,
        max_tokens: 2048,
        messages: [
          { role: 'system', content: getSystemPrompt(subject) },
          ...messages,
        ],
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.warn(`Groq error (${response.status}): ${err}`);
      return null;
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (err) {
    console.warn('Groq failed:', err);
    return null;
  }
}

/**
 * Provider 2: Puter.js (free, unlimited, no API key needed)
 * Users authenticate with their Puter account (user-pays model).
 */
async function sendViaPuter(
  messages: { role: string; content: string }[],
  subject: string
): Promise<string | null> {
  try {
    const { puter } = await import('@heyputer/puter.js');
    const systemMsg = getSystemPrompt(subject);

    const formattedMessages = messages.map(m =>
      m.role === 'assistant'
        ? { role: 'assistant', content: m.content }
        : { role: 'user', content: m.content }
    );

    const result = await puter.ai.chat(
      [{ role: 'system', content: systemMsg }, ...formattedMessages],
      { model: 'openai/gpt-4o-mini' }
    );

    if (result?.message?.content) {
      return result.message.content;
    }

    if (typeof result === 'string') {
      return result;
    }

    if (result?.text) {
      return result.text;
    }

    return null;
  } catch (err: any) {
    console.warn('Puter.js failed:', err);
    return null;
  }
}

/**
 * Send a message to the AI.
 * Tries Groq first. If it fails or has no key, falls back to Puter.js.
 */
export async function sendMessageToAI(
  messages: { role: 'user' | 'assistant' | 'system'; content: string }[],
  subject: string
): Promise<string> {
  const errors: string[] = [];

  // Try Groq
  const groqResult = await sendViaGroq(messages, subject);
  if (groqResult !== null) return groqResult;
  errors.push('Groq: no key or request failed');

  // Fallback to Puter.js
  const puterResult = await sendViaPuter(messages, subject);
  if (puterResult !== null) return puterResult;
  errors.push('Puter.js: request failed');

  throw new Error(
    `All AI providers failed.\n` +
    `1. ${errors[0]}\n` +
    `2. ${errors[1]}\n\n` +
    `To fix: add EXPO_PUBLIC_GROQ_API_KEY to .env (get one free at groq.com)`
  );
}
