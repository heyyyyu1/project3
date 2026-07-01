import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataDir = path.join(__dirname, '..', 'data');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const DB_FILES = {
  users: path.join(dataDir, 'users.json'),
  resumes: path.join(dataDir, 'resumes.json'),
  skillAnalyses: path.join(dataDir, 'skillAnalyses.json'),
  roadmaps: path.join(dataDir, 'roadmaps.json'),
  progress: path.join(dataDir, 'progress.json'),
  chatHistories: path.join(dataDir, 'chatHistories.json'),
};

const initializeDB = () => {
  Object.values(DB_FILES).forEach((file) => {
    if (!fs.existsSync(file)) {
      fs.writeFileSync(file, JSON.stringify([]), 'utf8');
    }
  });
  console.log('✅ File-based database initialized');
};

const readDB = (collection) => {
  try {
    const data = fs.readFileSync(DB_FILES[collection], 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const writeDB = (collection, data) => {
  fs.writeFileSync(DB_FILES[collection], JSON.stringify(data, null, 2), 'utf8');
};

export default initializeDB;

export { readDB, writeDB };
