import { ArticleClassification } from '@/types/article';

/**
 * AI Service for article summarization and classification.
 * Uses OpenAI when OPENAI_API_KEY is available, falls back to mock responses.
 */

const hasOpenAIKey = (): boolean => {
  return !!process.env.OPENAI_API_KEY;
};

/**
 * Generate a concise summary of an article's content.
 */
export async function generateArticleSummary(articleContent: string): Promise<string> {
  if (hasOpenAIKey()) {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content:
                'Eres un asistente de noticias. Resume el siguiente artículo en máximo 2 oraciones concisas en español. Incluye los datos más relevantes.',
            },
            { role: 'user', content: articleContent },
          ],
          max_tokens: 150,
          temperature: 0.3,
        }),
      });

      const data = await response.json();
      return data.choices?.[0]?.message?.content || generateMockSummary(articleContent);
    } catch {
      return generateMockSummary(articleContent);
    }
  }

  return generateMockSummary(articleContent);
}

/**
 * Classify an article by category, tags, sentiment, and urgency.
 */
export async function classifyArticle(articleContent: string): Promise<ArticleClassification> {
  if (hasOpenAIKey()) {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: `Clasifica el siguiente artículo de noticias. Responde SOLO con JSON válido:
{
  "category": "una de: ultima-hora, politica, comunidad, deportes, sucesos, cultura, economia",
  "tags": ["array de tags relevantes"],
  "sentiment": "positive | neutral | negative",
  "urgency": "low | medium | high | breaking"
}`,
            },
            { role: 'user', content: articleContent },
          ],
          max_tokens: 200,
          temperature: 0.2,
        }),
      });

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;
      if (content) {
        return JSON.parse(content);
      }
    } catch {
      // Fall through to mock
    }
  }

  return generateMockClassification(articleContent);
}

/**
 * Generate SEO-friendly description for an article.
 */
export async function generateSEODescription(title: string, content: string): Promise<string> {
  if (hasOpenAIKey()) {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content:
                'Genera una meta descripción SEO de máximo 155 caracteres para el siguiente artículo. Debe ser atractiva y relevante.',
            },
            { role: 'user', content: `Título: ${title}\n\nContenido: ${content}` },
          ],
          max_tokens: 80,
          temperature: 0.3,
        }),
      });

      const data = await response.json();
      return data.choices?.[0]?.message?.content || title;
    } catch {
      return title;
    }
  }

  return `${title} — Lee la noticia completa en Táchira Noticias, tu fuente de información regional.`;
}

// ─── Mock Helpers ────────────────────────────────────────────

function generateMockSummary(content: string): string {
  const sentences = content.split('.').filter((s) => s.trim().length > 20);
  if (sentences.length >= 2) {
    return sentences[0].trim() + '. ' + sentences[1].trim() + '.';
  }
  return content.slice(0, 200) + '…';
}

function generateMockClassification(content: string): ArticleClassification {
  const lowerContent = content.toLowerCase();

  let category = 'comunidad';
  if (lowerContent.includes('deport') || lowerContent.includes('gol') || lowerContent.includes('equipo')) {
    category = 'deportes';
  } else if (lowerContent.includes('polít') || lowerContent.includes('gobern') || lowerContent.includes('alcald')) {
    category = 'politica';
  } else if (lowerContent.includes('suceso') || lowerContent.includes('rescate') || lowerContent.includes('accidente')) {
    category = 'sucesos';
  } else if (lowerContent.includes('cultur') || lowerContent.includes('festival') || lowerContent.includes('arte')) {
    category = 'cultura';
  } else if (lowerContent.includes('econom') || lowerContent.includes('comerci') || lowerContent.includes('empre')) {
    category = 'economia';
  }

  return {
    category,
    tags: ['Táchira', 'San Cristóbal'],
    sentiment: 'neutral',
    urgency: lowerContent.includes('urgente') || lowerContent.includes('última hora') ? 'breaking' : 'low',
  };
}
