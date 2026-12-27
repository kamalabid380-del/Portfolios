const express = require('express');
const nunjucks = require('nunjucks');
const path = require('path');
const projects = require('./data/projects.json');

const app = express();
nunjucks.configure(path.join(__dirname, 'views'), { express: app, autoescape: true });
app.use(express.static(path.join(__dirname, 'public')));
app.use(require('./auth'));
app.get('/blogs/', (req, res) => res.render('blogs.html', { posts: require('./data/posts.json') }));

app.get('/', (req, res) => res.render('home.html', { projects }));

app.get('/work/', (req, res) => {
  const skill = req.query.skill;
  const list = skill ? projects.filter(p => p.skills.includes(skill)) : projects;
  const skills = ["Social Media Marketing", "3D Logo Design"];
  res.render('work.html', { projects: list, skills, skill });
});

app.get('/work/:slug/', (req, res, next) => {
  const project = projects.find(p => p.slug === req.params.slug);
  if (!project) return next();
  res.render('project.html', { project });
});

app.get('/contact/', (req, res) => res.render('contact.html'));
app.use((req, res) => res.status(404).render('404.html'));

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`http://localhost:${port}`));
}
module.exports = app;
