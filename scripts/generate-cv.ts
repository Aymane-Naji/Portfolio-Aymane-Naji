import fs from "fs"
import path from "path"

const cvContent = `
AYMANE NAJI
DÉVELOPPEUR WEB FULL STACK

CONTACT
06.51.15.15.17
najiaymane4@gmail.com
14 Rue Alandalouss, Qu Oued Elbacha, Safi
@Aymane-Naji

PROFILE
Développeur Full Stack diplômé d'un DTS (Diplôme de Technicien Spécialisé), passionné par le web et les nouvelles technologies. J'ai acquis de l'expérience avec la pile MERN Stack (MongoDB, Express.js, React, Node.js). Je suis également capable d'intégrer l'IA dans mes projets, notamment en utilisant de grands modèles de langage (LLMs) pour créer des applications plus intelligentes et interactives.

QUALITÉS
• Flexible
• Discipliné
• Polyvalent
• Créatif

COMPÉTENCES TECHNIQUES

Frontend:
HTML5, CSS3, Bootstrap, JavaScript, React.js

Backend:
PHP, Laravel, SQL, MongoDB, Python, Node.js, Express.js

Outils de collaboration:
Git, GitHub, GitLab, Jira, Docker, PostMan, Ollama, Figma, Canva

EXPERIENCES PROFESSIONNELS

OCP - Centre R&D - UM6P
Développeur Full Stack
01/03/2025 - 01/04/2025
• Développement d'un Système de gestion des stocks et des employés

PROJETS REALISES

TradeWay (05/2025)
Facilite le Trading pour les débutants (des cours, des prédictions IA...)
Technologies utilisées: React.js, SQL, Node.js, Express.js, Ollama

JobFinder (01/2025)
Facilite la recherche d'emploi (Postuler, Recruter...)
Technologies utilisées: React.js, CSS, Figma

Système de gestion des voitures de locations (04/2024)
Pour les agences de location des voitures
Technologies utilisées: Python, Tkinter, SQL, Figma

LesDS (12/2023)
Site web d'une pâtisserie
Technologies utilisées: HTML, CSS, Bootstrap

EDUCATIONS

High Tech (10/2025 - Présent)
Licence Professionnelle en Génie Informatique

ISTA NTIC SAFI (2023 - 2025)
Diplôme de Technicien Spécialisé en Développement Digital (Web Full Stack)

Nanjing Université du Post et Télécommunication (2021 - 2023)
Bachelor en Computer Science

Nanchang Université (2021)
Année du langue Chinois (HSK2)

Lycée Ibn Moulay Elhaj (2020)
Baccalauréat en SVT

LANGUES

Arabe (Langue maternelle)
Français (Avancé)
Anglais (Avancé)
Chinois (Débutant)

CERTIFICATS

HSK2 (Nanchang University) - 2021
Introduction Java (SoloLearn) - 2025
Java Intermédiaire (SoloLearn) - 2025
`

const publicDir = path.join(process.cwd(), "public")
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true })
}

// Create a simple text CV file
fs.writeFileSync(path.join(publicDir, "cv.txt"), cvContent)
console.log("CV file generated successfully at public/cv.txt")
