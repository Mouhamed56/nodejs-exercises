// ============================================================
// EXERCICE 5 : Envoyer un email avec Nodemailer
// Installation : npm install nodemailer
//
// ⚠️ IMPORTANT — SÉCURITÉ :
// Ne JAMAIS écrire votre mot de passe Gmail en clair dans le code.
// Utilisez un "Mot de passe d'application" Gmail (App Password) :
// https://myaccount.google.com/apppasswords
//
// PS de l'énoncé : "N'oubliez pas de supprimer vos informations
// personnelles avant de les télécharger sur GitHub"
// → Ici, on utilise des variables d'environnement (process.env)
//   pour ne JAMAIS exposer le mot de passe dans le code source.
// ============================================================

const nodemailer = require('nodemailer');

// ===== CONFIGURATION DU TRANSPORTEUR (Gmail) =====
// Les identifiants viennent du fichier .env (jamais committé sur GitHub)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,   // votre adresse Gmail
    pass: process.env.EMAIL_PASS    // mot de passe d'application Gmail
  }
});

// ===== CONTENU DE L'EMAIL =====
const mailOptions = {
  from: process.env.EMAIL_USER,
  to: process.env.EMAIL_USER,       // on s'envoie l'email à soi-même
  subject: 'Test Node.js - Nodemailer ✔',
  text: 'Bonjour, ceci est un email de test envoyé avec Nodemailer depuis Node.js !'
};

// ===== ENVOI DE L'EMAIL =====
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error("❌ Erreur lors de l'envoi :", error.message);
    return;
  }
  console.log("✅ Email envoyé avec succès !");
  console.log("📧 Réponse du serveur :", info.response);
});
