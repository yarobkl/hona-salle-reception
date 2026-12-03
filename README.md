# HONA · Salle de réception

Site statique, sans dépendance d’exécution, pour HONA à Dammarie-les-Lys. La page reproduit la maquette en HTML/CSS responsive, sans texte intégré aux images. Les ambiances de la maquette sont provisoires et ne sont pas présentées comme des photos de la salle.

## Usage et demandes
- Servir le répertoire `dist/`. Le numéro professionnel affiché et utilisé par WhatsApp est le 07 44 79 77 73 (source fournie : profil Instagram public @salle_hona).
- Le formulaire préremplit un message WhatsApp. Le visiteur choisit lui-même de l'envoyer. Il ne consulte pas de calendrier, ne confirme aucune réservation et n'encaisse rien. L'équipe HONA confirme la disponibilité et le devis dans la conversation.
- Les trois champs restent dans le navigateur jusqu'au transfert volontaire vers WhatsApp. Ils ne sont jamais intégrés aux événements Analytics.
- Les futures vidéos pourront être ajoutées à `dist/assets/`, puis déclarées dans `cfg.videos` (src, poster et label), idéalement MP4 H.264, sans lecture automatique.

## Avant la mise en ligne publique
1. Confirmer le domaine et vérifier où pointe l'ancien domaine s'il y en a un. Préserver les URLs utiles ou poser des redirections 301 avant un changement.
2. Confirmer adresse, médias et informations légales avec HONA. Compléter les mentions légales et la politique de confidentialité (éditeur et hébergeur réels). L’aperçu n’est pas destiné à l’indexation.
3. Générer les balises de production : `node release.mjs https://votre-domaine.fr`. Vérifier (adresse, canonical, robots, sitemap et données structurées), publier, vérifier le domaine dans Search Console et soumettre `sitemap.xml`. Mettre la même URL, les mêmes coordonnées et les vraies photos sur la fiche Google Business Profile après autorisation.
4. Mettre l'ID de mesure du flux Web HONA `G-…` dans `cfg.ga4`, puis contrôler les événements en mode aperçu et en temps réel avec un consentement test. Le script Google ne se charge qu'après acceptation. Désactiver les mesures améliorées inutiles dans ce flux, notamment les interactions de formulaire et les clics sortants collectés automatiquement. Conserver les événements explicites ci-dessous.
5. Pour mesurer les réservations réelles sans ajouter de logiciel, distinguer dans un suivi HONA les demandes WhatsApp effectivement reçues, les devis envoyés et les réservations confirmées.

## Événements GA4 préparés
- `whatsapp_click` : ouverture directe de WhatsApp, hors formulaire
- `booking_whatsapp_click` : formulaire valide qui ouvre WhatsApp, **pas** un message envoyé ni une réservation
- `phone_click`, `map_click`, `venue_video_play`

Comparer le trafic organique et les clics/visites de recherche avec Search Console, puis mesurer les demandes réelles depuis le suivi HONA. Le référencement technique ne garantit pas une position Google.
