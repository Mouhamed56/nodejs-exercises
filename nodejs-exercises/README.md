# Node.js Exercises — Checkpoint

5 exercices d'introduction à Node.js.

## Installation

```bash
npm install
```

## Exercices

| Fichier | Description | Commande |
|---|---|---|
| `hello-world.js` | Affiche "HELLO WORLD" | `node hello-world.js` |
| `server.js` | Serveur HTTP sur le port 3000 | `node server.js` puis ouvrir http://localhost:3000 |
| `file-system.js` | Crée et lit `welcome.txt` avec le module `fs` | `node file-system.js` |
| `password-generator.js` | Génère des mots de passe aléatoires | `node password-generator.js` |
| `email-sender.js` | Envoie un email avec Nodemailer | `node email-sender.js` |

## ⚠️ Configuration de l'email (exercice 5)

1. Copiez `.env.example` en `.env`
2. Remplissez vos identifiants Gmail :
   - `EMAIL_USER` : votre adresse Gmail
   - `EMAIL_PASS` : un **mot de passe d'application** Gmail (pas votre mot de passe normal)
     → Créez-le ici : https://myaccount.google.com/apppasswords
3. Lancez : `node email-sender.js`

Le fichier `.env` n'est jamais poussé sur GitHub grâce au `.gitignore`.
