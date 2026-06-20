// ============================================================
// EXERCICE 2 : Créer un serveur HTTP
// Le serveur écoute sur le port 3000 et répond avec un message HTML
// ============================================================

// Module "http" intégré à Node.js, pas besoin de l'installer
const http = require('http');

const PORT = 3000;

// Création du serveur
const server = http.createServer((req, res) => {
  // Définir le type de contenu de la réponse
  res.writeHead(200, { 'Content-Type': 'text/html' });
  // Envoyer la réponse au client
  res.end('<h1>Hello Node !!!!</h1>\n');
});

// Démarrer le serveur sur le port 3000
server.listen(PORT, () => {
  console.log(`✅ Serveur démarré : http://localhost:${PORT}`);
});
