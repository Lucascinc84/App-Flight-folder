# Flight Folder

Application web pour préparer le dossier de vol (Flight Planning Folder) sur tablette.
Étape 1 : écran Init, Cover, Documents, Safety equipment, décision, plan de vol OACI, export PDF.

- Les modèles PDF de l'école ne sont PAS dans ce dépôt : ils se chargent une fois dans l'onglet Réglages et restent sur l'appareil.
- Aucune donnée personnelle ni identifiant dans ce dépôt. Tout est stocké localement dans le navigateur.
- Outil d'aide à la préparation : chaque valeur se vérifie sur les sources officielles avant le vol.

## Mise en ligne (GitHub Pages)
1. Créer un dépôt public, par exemple `flight-folder`.
2. « Add file » > « Upload files » : déposer tous les fichiers de ce dossier.
3. Settings > Pages > « Deploy from a branch », branche `main`, dossier `/ (root)`.
4. Ouvrir `https://<pseudo>.github.io/flight-folder/` sur l'iPad, puis Partager > « Sur l'écran d'accueil ».
5. Dans l'app : Réglages > charger le Flight Planning Folder v2.0 (17 pages) et le formulaire de plan de vol.

Mise à jour : remplacer les fichiers et augmenter `VERSION` dans `sw.js`.
`pdf-lib.min.js` : bibliothèque pdf-lib 1.17.1 (licence MIT).
