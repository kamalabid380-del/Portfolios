const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const express = require('express');
const FILE = path.join(__dirname, 'data', 'users.json');
const SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const load = () => { try { return JSON.parse(fs.readFileSync(FILE)); } catch (e) { if (e.code === 'ENOENT') return []; throw e; } };
const hash = (pw, salt) => crypto.scryptSync(pw, salt, 64).toString('hex');
const sign = v => crypto.createHmac('sha256', SECRET).update(v).digest('hex');
const cookie = (res, value, age) => res.setHeader('Set-Cookie', `session=${value}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${age}`);
const login = (res, name) => { const v = Buffer.from(name).toString('hex'); cookie(res, `${v}.${sign(v)}`, 604800); res.redirect('/'); };

const router = express.Router();
router.use(express.urlencoded({ extended: false }));
router.use((req, res, next) => {
  const m = /session=([0-9a-f]+)\.([0-9a-f]+)/.exec(req.headers.cookie || '');
  if (m && m[2] === sign(m[1])) res.locals.user = Buffer.from(m[1], 'hex').toString();
  next();
});
router.get('/login/', (req, res) => res.render('auth.html', { mode: 'Login' }));
router.get('/register/', (req, res) => res.render('auth.html', { mode: 'Register' }));
router.post('/register/', (req, res) => {
  const name = String(req.body.username || '').trim(), pw = String(req.body.password || '');
  const fail = error => res.status(400).render('auth.html', { mode: 'Register', error });
  if (name.length < 3 || name.length > 30 || pw.length < 8) return fail('Username needs 3 to 30 characters and password at least 8.');
  const users = load();
  if (users.some(u => u.name.toLowerCase() === name.toLowerCase())) return fail('This username is already taken.');
  const salt = crypto.randomBytes(16).toString('hex');
  users.push({ name, salt, hash: hash(pw, salt) });
  try { fs.writeFileSync(FILE, JSON.stringify(users)); }
  catch { return fail('Registration needs a database on this server.'); }
  login(res, name);
});
router.post('/login/', (req, res) => {
  const u = load().find(u => u.name === String(req.body.username || '').trim());
  if (!u || hash(String(req.body.password || ''), u.salt) !== u.hash)
    return res.status(401).render('auth.html', { mode: 'Login', error: 'Wrong username or password.' });
  login(res, u.name);
});
router.post('/logout/', (req, res) => { cookie(res, '', 0); res.redirect('/'); });
module.exports = router;
