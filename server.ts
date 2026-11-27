import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// In-memory WAV cache so repeated listens for the same sculpture are instantaneous
const narrationCache = new Map<string, Buffer>();

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/narration-audio', async (req, res) => {
    try {
      const { mediaId, text } = req.body as { mediaId?: string; text?: string };
      if (!mediaId || !text || typeof text !== 'string' || text.trim().length < 5) {
        res.status(400).json({ error: 'Identifiant et texte de narration requis.' });
        return;
      }

      const cached = narrationCache.get(mediaId);
      if (cached) {
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('X-Audio-Source', 'gemini-tts-cache');
        res.send(cached);
        return;
      }

      const ai = getAiClient();
      if (!ai) {
        res.status(503).json({
          error: 'Service de synthèse vocale Gemini indisponible, utilisation de la voix locale.',
        });
        return;
      }

      let response;
      try {
        response = await ai.models.generateContent({
          model: 'gemini-3.8-flash-lite-tts',
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: text.trim(),
                  speechMetadata: {
                    style:
                      'Voix française calme, naturelle, profonde, élégante et légèrement mystérieuse de conservateur de musée contemporain, rythme posé.',
                  },
                },
              ],
            },
          ],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Charon' },
              },
            },
          },
        });
      } catch (firstErr) {
        const msg = firstErr instanceof Error ? firstErr.message : String(firstErr);
        console.warn('Gemini TTS primary attempt failed, retrying plain text:', msg);
        response = await ai.models.generateContent({
          model: 'gemini-3.8-flash-lite-tts',
          contents: [{ role: 'user', parts: [{ text: text.trim() }] }],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Charon' },
              },
            },
          },
        });
      }

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) {
        res.status(502).json({ error: 'Réponse audio vide reçue du service TTS.' });
        return;
      }

      const wavBuffer = Buffer.from(base64Audio, 'base64');
      narrationCache.set(mediaId, wavBuffer);

      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('X-Audio-Source', 'gemini-tts');
      res.send(wavBuffer);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error('TTS error:', message);
      res.status(503).json({
        error: 'Synthèse vocale serveur indisponible pour cette clé, bascule sur la voix locale.',
      });
    }
  });

  app.post('/api/contact', (req, res) => {
    const { name, email, subject, message } = req.body as {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
    };

    if (
      !name ||
      !email ||
      !message ||
      name.trim().length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      message.trim().length < 10
    ) {
      res.status(400).json({
        error: 'Veuillez renseigner un nom, un courriel valide et un message d’au moins 10 caractères.',
      });
      return;
    }

    res.json({
      success: true,
      receivedAt: new Date().toISOString(),
      subject: subject?.trim() || 'Visite & Informations — Musée Numérique Jacques Servières',
    });
  });

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*path}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Musée Numérique Jacques Servières actif sur http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Échec du démarrage du serveur:', err);
  process.exit(1);
});
