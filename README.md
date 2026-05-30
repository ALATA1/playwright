# 🧪 Playwright Automation Project - Conserto Skills App
------------------
## 📌 Description
------------------

Ce projet contient des tests automatisés E2E utilisant **Playwright (JavaScript)** pour tester l'application Conserto Skills App.

---
-----------------------------
## 🚀 Installation du projet
-----------------------------
npm init playwright@latest

---------------------------------------------------------------------------------------
Informations des étapes à suivre : 
Lorsque vous vous le demandez, choisissez / confirmez :
TypeScript ou JavaScript (par défaut : TypeScript)
Nom du dossier Tests (par défaut : , ou s’il existe déjà)testse2etests
Ajouter un flux de travail GitHub Actions (recommandé pour CI)
Installer les navigateurs Playwright (par défaut : oui)
Vous pouvez relancer la commande plus tard ; elle ne remplace pas les tests existants.
---------------------------------------------------------------------------------------

------------------------------------------
## 🚀 Utilisation de l’extension VS Code :
------------------------------------------
(Ctrl+Shift+X or Cmd+Shift+X) and search for "Playwright".
- Playwright Test for VSCode.


-------------------------------
## 🚀 Quelques actions utiles : 
-------------------------------
Voici les actions les plus populaires des dramaturges. Pour la liste complète, consultez la section API du localisateur.
Actions	                  Descriptions
locator.check()	          Cochez la case d’entrée
locator.click()	          Cliquez sur l’élément
locator.uncheck()	      Décochez la case d’entrée
locator.hover()	          Survolez l’élément avec la souris
locator.fill()	          Remplissez le champ du formulaire, entrez le texte
locator.focus()	          Focalisez l’élément
locator.press()	          Appuyez sur une touche unique
locator.setInputFiles()	  Choisissez les fichiers à télécharger
locator.selectOption()	  Sélectionnez l’option dans le menu déroulant

----------------------------------
## 🚀 Quelques Assertions utiles : 
----------------------------------
Voici les affirmations asynchrones les plus populaires. Pour la liste complète, voir le guide des assertions :

Assertion	                        Description
expect(locator).toBeChecked()	    La case à cocher est cochée
expect(locator).toBeEnabled()	    Le contrôle est activé
expect(locator).toBeVisible()	    L’élément est visible
expect(locator).toContainText()	    L’élément contient du texte
expect(locator).toHaveAttribute()	L’élément a un attribut
expect(locator).toHaveCount()	    La liste des éléments a donné la longueur
expect(locator).toHaveText()	    L’élément correspond au texte
expect(locator).toHaveValue()	    L’élément d’entrée a une valeur
expect(page).toHaveTitle()	        Page a un titre
expect(page).toHaveURL()	        La page a une URL








### 1.0 Installer les dépendances


----------------------------------
## 1.1. Mise à jour du dramaturges
----------------------------------
npm install -D @playwright/test@latest
npx playwright install --with-deps

-----------------------------------------
## 1.2. Vérifiez votre version installée
-----------------------------------------
npx playwright --version

------------------------------------
## 2. Installer Playwright browsers
------------------------------------
npx playwright install

-----------------------------
## 3.0 Lancer tous les tests
-----------------------------
npx playwright test

------------------------------------
## 3.1 Lancer un fichier spécifique
------------------------------------
npx playwright test tests/login.spec.js

-------------------------------------------------------------
## 3.2 Lancer un fichier spécifique en mode visible ou debug
-------------------------------------------------------------
npx playwright test tests/login.spec.js --headed
npx playwright test tests/login.spec.js --debug

-------------------------------------------------
## 3.3 Lancer en mode UI - interface utilisateur
-------------------------------------------------
npx playwright test --ui

----------------------------
## 3.4 Lancer en mode debug
----------------------------
npx playwright test --debug


----------------------------
## 4.0  Structure du projet
----------------------------
tests/        → Cas de test
pages/        → Page Object Model (POM)
data/         → Données de test (users, datasets)
config/       → Configuration (baseURL, env)

--------------------------------------------------
## 4.1  Configuration - URL de base définie dans :
--------------------------------------------------
config/environment.js

----------------------------------------------
## 4.2  Rapports - Après exécution des tests :
----------------------------------------------
npx playwright show-report

------------------------------------
## 4.3  Bonnes pratiques utilisées :
------------------------------------
Page Object Model (POM)
Séparation des données de test
Steps (test.step)
Sélecteurs Playwright (getByRole)
Structure scalable

--------------------------
## 4.4  Badge Playwright :
--------------------------
```markdown
![Playwright](https://img.shields.io/badge/Playwright-E2E-green)

---------------------------------------
## 4.5  Commandes CI Jenkins ## CI/CD :
---------------------------------------
Tests exécutés via Jenkins pipeline.

-----------------------------------------
## 5  🚀 Comment le créer package.json ?
-----------------------------------------
npm init -y

-----------------------------------------
## 5.1  Exécuter tous les tests avec npm
-----------------------------------------
npm test

-------------------------------------------
## 5.2  Exécuter login uniquement avec npm
-------------------------------------------
npm run test:login


```bash
npm install