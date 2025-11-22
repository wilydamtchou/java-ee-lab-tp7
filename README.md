 TP Atelier 7 : Développement du module Web - Framework JSF

Objectifs pédagogiques

À l’issue de cet atelier, les participants seront capables de :
•	Comprendre le fonctionnement du Framework JSF et le modèle MVC
•	Créer des Managed Beans (Controleurs)
•	Créer des pages JSF (xhtml)

Prérequis

•	Eclipse est installé
•	Le module web est déjà créé

Tâches à réaliser

Tâche 1 : Création des Managed Beans
But : Comprendre le fonctionnement des Managed Beans
Instructions :
1.	Créer la classe Managed Bean nommée SessionMB pour gérer la session de chaque utilisateur (Authentification, déconnexion, tableau de bord)
2.	Créer la classe Managed Bean nommée UtilisateurMB pour gérer les utilisateurs de l’application (Ajouter, Modifier, Supprimer, Consulter etc.)
3.	Créer la classe Managed Bean nommée UserLogMB pour gérer le Log des opérations utilisateurs dans l’application (Purger, Supprimer, Consulter etc.)
4.	Créer la classe Managed Bean nommée ClientMB pour gérer les clients de l’application (Importer, Ajouter, Modifier, Supprimer, Consulter etc.)
5.	Créer la classe Managed Bean nommée ComptebancaireMB pour gérer les comptes bancaires de l’application (Ajouter, Modifier, Supprimer, Consulter etc.)
6.	Créer la classe Managed Bean nommée TransactionsbancaireMB pour gérer les transactions bancaires dans l’application (Ajouter, Modifier, Supprimer, Consulter, Rechercher etc.)

Tâche 2 : Création des pages JSF
But : Comprendre le fonctionnement des composants JSF
Instructions :
1.	Créer la page index.xhtml sous forme de template représentant la page d’accueil qui contient le menu et le tableau de bord
2.	Créer la page userLog.xhtml qui hérite du template index pour gérer le Log des opérations utilisateurs dans l’application
3.	Créer la page login.xhtml qui hérite du template index pour gérer l’authentification des utilisateurs
4.	Créer la page listUtilisateur.xhtml qui hérite du template index pour lister les utilisateurs
5.	Créer la page addEditUtilisateur.xhtml qui hérite du template index pour ajouter ou modifier un utilisateur
6.	Créer la page listClient.xhtml qui hérite du template index pour lister les clients
7.	Créer la page addEditClient.xhtml qui hérite du template index pour ajouter ou modifier un client
8.	Créer la page importClientsExcel.xhtml qui hérite du template index pour importer une liste de clients depuis un fichier Excel
9.	Créer la page listComptebancaire.xhtml qui hérite du template index pour lister les comptes bancaires
10.	Créer la page addEditComptebancaire.xhtml qui hérite du template index pour ajouter ou modifier un compte bancaire
11.	Créer la page listTransactionsbancaire.xhtml qui hérite du template index pour lister les transactions bancaires
12.	Créer la page addEditTransactionsbancaire.xhtml qui hérite du template index pour ajouter ou modifier une transaction bancaire
