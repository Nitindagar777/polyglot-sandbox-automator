
import express from 'express';
import { exec } from 'child_process';
import fs from 'fs';
import path from 'path';
import Redis from 'ioredis';

const app = express();
const redis = new Redis("redis://redis:6379");

app.use(express.json());

app.post('/execute', async (req, res) => {
  const { language, code } = req.body;

  if (!['python', 'node'].includes(language)) {
    return res.status(400).json({ error: "Invalid language" });
  }

  const cacheKey = `${language}:${code}`;
  const cached = await redis.get(cacheKey);
  if (cached) return res.json({ output: cached, cached: true });

  const ext = language === 'python' ? 'py' : 'js';
  const filename = `temp_${Date.now()}.${ext}`;
  const filepath = path.join('/tmp', filename);

  fs.writeFileSync(filepath, code);

  const image = language === 'python' ? 'python-runner' : 'node-runner';

  const cmd = `docker run --rm -v /tmp:/app --memory=256m --cpus=0.5 ${image} ${filename}`;

  exec(cmd, async (err, stdout, stderr) => {
    fs.unlinkSync(filepath);

    if (err) return res.json({ error: stderr });

    await redis.set(cacheKey, stdout, "EX", 60);
    res.json({ output: stdout });
  });
});

app.listen(3000, () => console.log("Server running"));
