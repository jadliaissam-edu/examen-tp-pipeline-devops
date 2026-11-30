# tasks-api

API REST minimale de gestion de tâches, en Node.js et Express. Les données sont gardées en mémoire : rien à installer en plus de Node.

## Architecture

```
src/
  server.js   démarre le serveur HTTP (port PORT, 3000 par défaut)
  app.js      application Express : routes et codes HTTP
  tasks.js    logique métier : validation, création, liste, complétion, suppression
  config.js   configuration lue dans les variables d'environnement
test/
  tasks.test.js   tests unitaires de src/tasks.js
  api.test.js     tests d'API : l'application est démarrée sur un port libre
```

| Méthode | Endpoint | Réponse |
| --- | --- | --- |
| GET | `/health` | 200 `{ "status": "ok" }` |
| GET | `/tasks` | 200, tâches non terminées en premier |
| POST | `/tasks` | 201 ; 422 si `title` ou `priority` est invalide |
| PATCH | `/tasks/:id/done` | 200 ; 404 si la tâche n'existe pas |
| DELETE | `/tasks/:id` | 204 ; 401 sans `Authorization: Bearer $ADMIN_TOKEN` ; 404 |

Corps de `POST /tasks` : `{ "title": "...", "priority": "low" | "medium" | "high" }` (`medium` par défaut).

## Installer et lancer

Prérequis : Node.js 22 ou plus.

```bash
npm ci                         # installe les dépendances de package-lock.json
ADMIN_TOKEN=secret node src/server.js
curl localhost:3000/health
```

| Variable | Rôle | Défaut |
| --- | --- | --- |
| `PORT` | port d'écoute | `3000` |
| `ADMIN_TOKEN` | jeton exigé par `DELETE /tasks/:id` | voir `src/config.js` |

## Lint et tests

Les tests utilisent le test runner intégré à Node (`node:test`) : aucune bibliothèque de test à installer.

```bash
npx eslint .                                     # lint
node --test                                      # tous les fichiers test/*.test.js
node --test --experimental-test-coverage \
     --test-coverage-exclude='test/**'           # avec le rapport de coverage
node --test --test-reporter=junit \
     --test-reporter-destination=junit.xml       # rapport JUnit (pour GitLab)
```

## Docker

```bash
docker build -t tasks-api .
docker run -p 3000:3000 -e ADMIN_TOKEN=secret tasks-api
```
