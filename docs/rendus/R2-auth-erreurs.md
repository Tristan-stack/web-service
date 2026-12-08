# R2 : authentification, autorisation et format d'erreur

08/12/2026 · Réservation de chambres · Karim Fayez Hannaallah, Tristan Gerber, Paul Mehr, Seifeldin Kamel, Jeremy Deveney

## 1. Authentification : des jetons JWT

Connexion par `POST /v1/auth/tokens` (email et mot de passe) : l'API renvoie un JWT de 15 min, envoyé à chaque requête dans `Authorization: Bearer`. Un refresh token en cookie httpOnly le renouvelle (`POST /v1/auth/refresh`) ; aucun jeton dans le localStorage, exposé au XSS. La serrure obtient un JWT de 10 min avec `clientId` et `clientSecret` (client credentials d'OAuth 2.0).

Pourquoi : l'API reste sans état et sert aussi bien un navigateur qu'une serrure. Écartés : Basic Auth (identifiants à chaque requête), clé d'API (n'identifie pas un utilisateur), sessions (état stocké côté serveur).

Limite : un jeton volé reste valable jusqu'à son expiration. Compensation : durées courtes, refresh token, mots de passe hachés avec bcrypt, limite de tentatives (429). Mise en œuvre au R5.

## 2. Autorisation : RBAC + ownership + ABAC

RBAC pour les routes : écrire sur les chambres demande le rôle `manager` (`requireRole('manager')`). Ownership pour les objets : un `guest` ne voit, n'annule et ne paie que ses réservations. ABAC pour la serrure : un code n'ouvre que la chambre de sa réservation, de 14 h à 11 h. 401 sans jeton valide, 403 sans le droit.

Limite : un contrôle de propriétaire oublié sur une route expose les données d'un autre client. Compensation : des tests d'accès refusé au R5.

| Ressource | `guest` | `manager` | `admin` | serrure |
| --- | --- | --- | --- | --- |
| Chambres | lire | lire, créer, modifier, supprimer | lire | non |
| Réservations, paiements, code | les siennes | toutes : lire, clôturer | non | non |
| Utilisateurs | son profil | son profil | lister, changer un rôle sauf le sien | non |
| Serrures, tentatives | non | lister, installer | non | ses tentatives |

## 3. Erreurs : RFC 7807 partout

Un seul middleware produit toutes les erreurs en `application/problem+json` (`type`, `title`, `status`, `detail`, `instance`, plus `errors` en validation). 400 : requête fausse à elle seule (capacité 0, prix « abc », `id` envoyé, JSON ou identifiant mal formé). 409 : conflit avec une ressource existante (numéro de chambre déjà pris). 422 : requête valide refusée par une règle de l'établissement (3 personnes dans une `single`, admin qui change son propre rôle). 404 : ressource introuvable.

Limite : un message trop précis renseigne un attaquant. Compensation : une erreur imprévue renvoie un 500 générique, sans détail technique.

```json
{
  "type": "https://api.example.com/errors/business-rule-violation",
  "title": "Règle métier non respectée",
  "status": 422,
  "detail": "Une chambre single accueille au plus 1 personne(s), capacité demandée : 3",
  "instance": "/v1/rooms"
}
```
