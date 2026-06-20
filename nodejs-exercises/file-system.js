// ============================================================
// EXERCICE 3 : Manipulation du système de fichiers (fs)
//
// Étape 1 : Créer "welcome.txt" contenant "Hello Node"
// Étape 2 : Lire ce fichier et afficher son contenu
// ============================================================

const fs = require('fs');

// ===== ÉTAPE 1 : Créer le fichier welcome.txt =====
fs.writeFile('welcome.txt', 'Hello Node', (err) => {
  if (err) {
    console.error("❌ Erreur lors de l'écriture :", err);
    return;
  }
  console.log("✅ Fichier 'welcome.txt' créé avec succès !");

  // ===== ÉTAPE 2 : Lire le fichier welcome.txt =====
  // On lit le fichier seulement APRÈS qu'il a été créé (callback)
  fs.readFile('welcome.txt', 'utf8', (err, data) => {
    if (err) {
      console.error("❌ Erreur lors de la lecture :", err);
      return;
    }
    console.log("📄 Contenu du fichier :", data);
  });
});
