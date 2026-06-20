// ============================================================
// EXERCICE 4 : Générateur de mot de passe aléatoire
// Utilise le package npm "generate-password"
// Installation : npm install generate-password
// ============================================================

const generator = require('generate-password');

// ===== FONCTION qui génère un mot de passe aléatoire =====
function genererMotDePasse() {
  const motDePasse = generator.generate({
    length: 12,          // longueur du mot de passe
    numbers: true,        // inclure des chiffres
    symbols: true,         // inclure des symboles
    uppercase: true,       // inclure des majuscules
    lowercase: true,       // inclure des minuscules
    excludeSimilarCharacters: true  // éviter les caractères ambigus (l, 1, O, 0...)
  });
  return motDePasse;
}

// ===== APPEL de la fonction et affichage =====
const monMotDePasse = genererMotDePasse();
console.log("🔐 Mot de passe généré :", monMotDePasse);

// Bonus : générer plusieurs mots de passe d'un coup
console.log("\n📋 5 mots de passe générés :");
for (let i = 1; i <= 5; i++) {
  console.log(`${i}. ${genererMotDePasse()}`);
}
