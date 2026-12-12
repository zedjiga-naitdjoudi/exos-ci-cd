# Exercices CI/CD - GitHub Actions

Amelia Boukri - M1 Ingénierie du Web, ESGI

Workflows dans `.github/workflows/` :

| Exercice | Fichier | Déclenchement |
|---|---|---|
| 1 - Valider un projet | `exercice-1-ci.yml` | `push` |
| 2 - Produire un artefact | `exercice-2-build.yml` | manuel (`workflow_dispatch`) |
| 3 - Build, test, déploiement | `exercice-3-pipeline.yml` | manuel, choix `staging` / `production` |

Projet Node.js minimal : `npm run build` copie `src/` dans `dist/`, `npm test` lance les tests avec `node --test`.
Les tests utilisent `dist/` s'il existe (cas de l'exercice 3, build récupéré depuis l'artefact), sinon `src/`.

Environments configurés dans Settings > Environments :
- `staging` : `API_URL=https://api-staging.example.com`
- `production` : `API_URL=https://api.example.com`, approbation obligatoire

L'historique des exécutions est visible dans l'onglet Actions.
