# Journal des modifications

## 0.13.0 · 2026-12-22

- Répondre à une invitation montre que la réponse est en cours d’envoi, puis une confirmation dans la carte, à la couleur de votre réponse
- Une réponse qui n’a pas pu être envoyée indique pourquoi dans la carte, avec un bouton pour réessayer

## 0.12.0 · 2026-12-22

- Répondez à une invitation depuis son mail : Oui, Peut-être ou Non met à jour Google Agenda sans ouvrir le navigateur
- Les comptes déjà ajoutés se reconnectent une fois pour autoriser Google Agenda, avec l’API Google Calendar activée dans le projet Google Cloud

## 0.11.4 · 2026-12-22

- Les lettres accentuées ne s’affichent plus en caractères illisibles dans les mails dont l’encodage déclaré ne correspond pas au texte

## 0.11.3 · 2026-12-17

- Les adresses web écrites en texte brut dans un mail sont maintenant des liens cliquables

## 0.11.2 · 2026-12-16

- Les suggestions de destinataires apparaissent pendant la frappe, même quand les contacts sont encore en cours de chargement
- Le nom complet d’un destinataire suggéré s’affiche au lieu d’être coupé après quelques lettres

## 0.11.1 · 2026-12-15

- Une capture d’écran collée avec Ctrl+V arrive enfin dans l’éditeur de Squadron sous Linux (nécessite Squadron 0.94.0)

## 0.11.0 · 2026-12-15

- Une capture d’écran collée ou une image déposée dans l’éditeur s’insère dans le texte, à l’endroit du curseur, et part dans le corps du mail au lieu d’une pièce jointe

## 0.10.0 · 2026-12-14

- L’éditeur de réponse reste masqué jusqu’au clic sur Répondre ; un fil avec un brouillon s’ouvre avec lui, et × le ferme sans perdre le brouillon
- Joignez des fichiers à un mail avec le trombone, en collant une capture d’écran ou en déposant des fichiers sur l’éditeur
- L’éditeur s’agrandit avec un long texte collé
- La page Gmail n’affiche plus brièvement le guide d’installation avant votre boîte

## 0.9.0 · 2026-12-14

- Un clic sur un chip Gmail affiche le fil dans une fenêtre, avec ses pièces jointes ; Ouvrir dans Gmail l’ouvre dans la page

## 0.8.1 · 2026-12-14

- Boîte de réception : un nouveau mail notifié est déjà dans la liste quand vous ouvrez le panel

## 0.8.0 · 2026-12-09

- Lier à et Mettre dans le message de : cherchez vos conversations par nom ou par projet, avec des suggestions pour le fil et un bloc repliable par projet

## 0.7.0 · 2026-12-09

- « Déplacer vers » a un champ de recherche et affiche les libellés en arbre dépliable, avec les flèches et Entrée pour en choisir un
- Cliquer un libellé dans « Déplacer vers » y déplace le fil au lieu d’ouvrir le libellé

## 0.6.0 · 2026-12-08

- Choisir si les non-lus s’affichent dans l’Overview dans la section « Où elle s’affiche » de Squadron, qui remplace « Compter dans l’Overview » : un ancien choix désactivé n’est pas repris
- Nécessite Squadron 0.84.0 ou plus récent

## 0.5.1 · 2026-12-07

- Ouvrir un mail à son début au lieu du bas du fil

## 0.5.0 · 2026-12-07

- Voir le mail que vous transférez dans une ligne repliée sous l'éditeur, un clic affiche son expéditeur, ses destinataires, son texte et ses pièces jointes

## 0.4.0 · 2026-12-07

- Transférer n'importe quel mail d'un fil avec le bouton Transférer de ce mail

## 0.3.0 · 2026-12-03

- La signature est repliée par défaut sous l'éditeur ; un clic l'affiche

## 0.2.0 · 2026-12-03

- Redimensionner l'éditeur de réponse en tirant la ligne au-dessus ; la hauteur est conservée

## 0.1.10 · 2026-12-03

- Afficher les mails du bon compte quand on change de compte pendant un chargement
- Charger un nouveau mail avant sa notification, pour qu'il soit dans la liste à l'ouverture

## 0.1.9 · 2026-12-03

- Afficher les sous-libellés sous leur libellé parent, et les replier avec la flèche à côté

## 0.1.8 · 2026-12-03

- Marquer d'un Brouillon rouge les fils qui ont une réponse ou un transfert non envoyé
- Proposer les destinataires pendant la saisie dans À, Cc et Transférer, avec leur photo : les personnes à qui vous écrivez le plus d'abord, puis votre domaine Google

## 0.1.7 · 2026-12-03

- Transférer un mail avec ses pièces jointes, et ajouter un message au-dessus
- Sélectionner plusieurs mails (case à cocher, Ctrl+clic, Maj+clic) pour les marquer lus, suivis, les archiver, déplacer ou supprimer d'un coup, depuis la barre ou le clic droit
- Trier les libellés comme Gmail : _Test en premier, sans tenir compte des accents ni de la casse, sous-libellés sous leur parent
- Garder les brouillons, signatures, largeurs de colonnes et libellés repliés d'un redémarrage à l'autre

## 0.1.6 · 2026-12-03

- Écrire un nouveau mail depuis le bouton Nouveau message
- Mettre en forme les réponses et les nouveaux mails : gras, italique, souligné, listes, liens
- Ajouter une signature à ses mails, reprise de Gmail au départ et modifiable pour chaque compte
- Replier les libellés, le panneau s'en souvient
- Tirer le bord de la navigation ou de la liste pour changer sa largeur
- Les listes, mails, libellés et miniatures d'images en cours de chargement s'affichent en squelette au lieu d'un indicateur rotatif

## 0.1.5 · 2026-12-03

- Le sélecteur de compte ne disparaît plus quand le compte a beaucoup de libellés

## 0.1.4 · 2026-12-03

- Le champ de réponse s'agrandit avec son texte
- Le brouillon de réponse et le mail ouvert sont gardés quand on quitte le panneau Gmail et qu'on y revient

## 0.1.3 · 2026-12-03

- Chaque compte est une boîte à part : plus de Tous les comptes fusionné, les libellés sont ceux du compte, et le sélecteur de compte montre les non-lus des autres

## 0.1.2 · 2026-12-03

- `gmail_attachment` donne aux agents les images et les PDF, joints à son résultat, et enregistre les autres fichiers à un chemin qu'ils peuvent lire
- Les couleurs des projets dans le menu Lancer un agent

## 0.1.1 · 2026-12-02

- Supprimer un fil n'échoue plus avec « Gmail answered 411. »

## 0.1.0 · 2026-12-02

- La page Gmail dans le menu Extensions : libellés, mails, recherche, fils affichés comme une discussion, pièces jointes, répondre et répondre à tous
- Le compteur de non-lus dans l'Overview et les notifications de nouveaux mails, tous deux facultatifs
- Les fils Gmail confiés aux agents : lancer, lier ou mettre dans mon message
- Les outils `gmail_linked`, `gmail_search`, `gmail_read` et `gmail_attachment` pour les agents
- Nécessite Squadron 0.71
