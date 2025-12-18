const docs = require('../data/docs.json');

function retrieveDocs(query) {
  const q = query.toLowerCase();
  const matches = docs.filter(d => 
    d.title.toLowerCase().includes(q) ||
    d.content.toLowerCase().includes(q)
  );

  return matches.length ? matches : [docs[0]];
}

module.exports = { retrieveDocs };
