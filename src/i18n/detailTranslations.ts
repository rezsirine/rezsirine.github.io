export const detailTranslations = `F1 · cross-validation|F1 · Validation croisée
F1 · held-out data|F1 · Données réservées
Industry 4.0|Industrie 4.0
Predictive maintenance|Maintenance prédictive
Deep learning|Apprentissage profond
Computer vision|Vision par ordinateur
Turn industrial IoT sensor streams and inspection data into an operational view that helps maintenance teams spot abnormal equipment behaviour and plan interventions early.|Transformer les flux de capteurs industriels et les inspections en une vue opérationnelle pour repérer les anomalies et anticiper les interventions.
The anomaly detector achieved an F1 score of 0.81 ± 0.08 in cross-validation and 0.69 on held-out data. The project also includes automated tests for APIs, permissions, alerts, AI readiness, and inspection workflows.|Le détecteur atteint un score F1 de 0,81 ± 0,08 en validation croisée et 0,69 sur les données réservées. Le projet inclut des tests automatisés des API, autorisations, alertes, fonctions IA et inspections.
Maintenance teams need to understand what is happening across equipment, act on alerts, and keep intervention records together. The project brings sensor monitoring, model outputs, inspection, and maintenance reporting into one workflow.|Les équipes de maintenance doivent suivre les équipements, traiter les alertes et centraliser les interventions. Le projet réunit supervision, résultats des modèles, inspections et rapports.
Monitoring|Supervision
Web dashboard for live equipment and sensor views|Tableau de bord web des équipements et capteurs en direct
Multi-level status and alert management|Gestion des états et alertes à plusieurs niveaux
Automated PDF maintenance reports|Rapports de maintenance PDF automatisés
Anomaly detection trained on the SKAB pump benchmark|Détection d’anomalies entraînée sur les pompes SKAB
Remaining useful life estimation using NASA C-MAPSS|Estimation de la durée de vie restante avec NASA C-MAPSS
Isolation Forest on MetroPT-3 and YOLO-based visual inspection|Isolation Forest sur MetroPT-3 et inspection visuelle avec YOLO
Application stack|Architecture applicative
React frontend and Django REST backend|Frontend React et backend Django REST
Docker Compose for application services|Docker Compose pour les services applicatifs
Terraform, Ansible, and Kubernetes for infrastructure and deployment|Terraform, Ansible et Kubernetes pour l’infrastructure et le déploiement
Monitoring and validation|Supervision et validation
Automated tests for APIs, permissions, alerts, AI readiness, and inspections|Tests automatisés des API, permissions, alertes, fonctions IA et inspections
Grouped cross-validation on the SKAB benchmark|Validation croisée groupée sur SKAB
F1 0.81 ± 0.08 in cross-validation and 0.69 on held-out data|F1 0,81 ± 0,08 en validation croisée et 0,69 sur les données réservées
Evaluate against realistic data|Évaluer sur des données réalistes
The anomaly detector is trained and evaluated on the SKAB pump benchmark with file-grouped cross-validation; additional analyses cover NASA C-MAPSS and MetroPT-3.|Le détecteur est entraîné et évalué sur SKAB avec validation croisée par fichier. Les analyses couvrent aussi NASA C-MAPSS et MetroPT-3.
Connect monitoring to operations|Relier supervision et opérations
Asset and sensor management, alerts, work orders, visual inspections, and audit logging bring operational workflows together.|La gestion des équipements et capteurs, les alertes, interventions, inspections et journaux réunissent les opérations.
Automate delivery and monitoring|Automatiser le déploiement et la supervision
Terraform, Ansible, and Kubernetes support infrastructure provisioning and deployment, while Grafana provides monitoring.|Terraform, Ansible et Kubernetes assurent la préparation de l’infrastructure et le déploiement. Grafana assure la supervision.
Connect patient-reported symptoms, clinical workflows, and AI-assisted analysis through web and mobile telemedicine applications for patients and doctors.|Relier les symptômes déclarés, les parcours cliniques et l’analyse IA dans des applications de télémédecine web et mobiles.
A web and mobile microservices telemedicine platform combines patient and clinical workflows with a multi-agent AI diagnostic copilot, voice transcription, and prescription checks grounded in PubMed literature.|La plateforme de télémédecine web et mobile associe microservices, parcours cliniques, copilote IA multi-agents, transcription vocale et vérification des prescriptions à partir de PubMed.
A useful clinical assistant must turn text or voice symptoms into structured hypotheses, explain its reasoning, and keep the clinician in control. SympNet separates those responsibilities across services and presents the results in a doctor-facing workflow.|Un assistant clinique transforme les symptômes écrits ou vocaux en hypothèses structurées et expliquées, sous le contrôle du médecin. SympNet répartit ces fonctions entre services et présente les résultats au médecin.
Web & mobile applications|Applications web et mobiles
Mobile access to patient telemedicine workflows|Accès mobile aux parcours patient
Web clinical dashboard for doctors and appointments|Tableau de bord clinique web pour médecins et rendez-vous
Patient symptom reporting and medical-history access|Déclaration des symptômes et accès aux antécédents
Prescription and consultation workflows|Parcours de prescription et consultation
Clinical web services|Services web cliniques
ASP.NET Core 8 API and Blazor dashboard|API ASP.NET Core 8 et tableau de bord Blazor
JWT roles for doctors and patients|Rôles JWT pour médecins et patients
SignalR real-time notifications and consultation workflows|Notifications SignalR en temps réel et parcours de consultation
AI diagnostic service|Service de diagnostic assisté par IA
FastAPI pipeline with symptom, hypothesis, validator, XAI, and confidence agents|Pipeline FastAPI avec agents symptômes, hypothèses, validation, explicabilité et confiance
Llama 3 via Groq and Whisper voice transcription|Llama 3 via Groq et transcription vocale Whisper
PubMed-informed RAG with PostgreSQL and pgvector|RAG fondé sur PubMed avec PostgreSQL et pgvector
Safety and data|Données et validation
Prescription checks against medical literature retrieved from PubMed|Vérification des prescriptions avec la littérature médicale PubMed
Multi-agent diagnostic copilot for clinical decision support|Copilote diagnostique multi-agents pour l’aide clinique
AI positioned as support for clinical teams|IA en soutien aux équipes cliniques
Separate the AI service|Séparer le service IA
A dedicated FastAPI service keeps diagnostic orchestration and model integrations independent from the web and mobile applications.|Un service FastAPI dédié sépare l’orchestration diagnostique et les modèles des applications web et mobiles.
Ground clinical assistance|Ancrer l’assistance clinique dans les sources
The RAG layer retrieves medical references, while a validation agent checks generated hypotheses before they reach the dashboard.|Le RAG retrouve les références médicales et un agent valide les hypothèses avant leur affichage.
Keep clinicians responsible|Garder le médecin décisionnaire
The system presents suggestions and explanations to support a doctor's assessment; it is not described as an autonomous diagnostic authority.|Le système propose des suggestions expliquées pour soutenir l’évaluation du médecin.
Bring core human-resources workflows, recruitment content, and KPI reporting into one role-aware application.|Réunir les processus RH, le contenu de recrutement et les indicateurs dans une application adaptée aux rôles.
The platform combines HR management with AI-assisted job-offer writing and LinkedIn publishing, while its CI pipeline includes automated quality and security checks.|La plateforme associe gestion RH, rédaction d’offres assistée par IA et publication LinkedIn. La chaîne CI inclut des contrôles automatisés.
HR dashboards and role-specific screens|Tableaux de bord RH et écrans par rôle
Interactive KPI analytics|Analyse interactive des indicateurs
Spring Boot REST API|API REST Spring Boot
Role-based access control with JWT and OAuth2|Contrôle des accès par rôle avec JWT et OAuth2
Full CRUD workflows|Parcours CRUD complets
Data and integrations|Données et intégrations
MongoDB persistence|Persistance MongoDB
OpenAI API for job-offer assistance|API OpenAI pour l’aide à la rédaction des offres
LinkedIn integration for recruitment post publishing|Intégration LinkedIn pour publier les offres
Quality and delivery|Qualité et livraison
Unit and integration tests|Tests unitaires et d’intégration
SonarQube analysis and Trivy security scanning|Analyse SonarQube et contrôle Trivy
Docker containerization and GitLab CI/CD deployment|Conteneurisation Docker et déploiement GitLab CI/CD
Role-based workflows|Parcours par rôle
Authentication and authorization are built into the application so HR capabilities can be exposed according to user roles.|L’authentification et les autorisations adaptent les fonctions RH aux rôles des utilisateurs.
Support recruitment content|Accompagner la rédaction des offres
The AI-assisted job offer flow connects generated content to LinkedIn publishing, reducing repetitive employer-branding work.|Le parcours de rédaction assistée relie le contenu généré à la publication LinkedIn.
Include quality in delivery|Intégrer la qualité à la livraison
The delivery pipeline combines application tests, static analysis, containerization, and vulnerability scanning.|La chaîne de livraison combine tests, analyse statique, conteneurisation et contrôles de vulnérabilité.
Explain how interactions between language-model agents influence a collective answer, beyond a plain text summary of the final output.|Expliquer comment les interactions entre agents de langage influencent une réponse collective.
The framework uses counterfactual simulations and dynamic causal influence graphs to make agent-to-agent effects more inspectable, and is benchmarked on medical decision-support and negotiation tasks.|Le cadre utilise des simulations contrefactuelles et des graphes causaux dynamiques pour examiner l’influence entre agents. Il est évalué sur l’aide médicale et la négociation.
In a multi-agent conversation, it is difficult to tell which contributions changed the outcome and what would have happened if an agent had acted differently. SCRIBE models those interactions and tests alternative trajectories.|Dans une conversation multi-agents, il est difficile de savoir quelles contributions ont changé le résultat. SCRIBE modélise ces interactions et teste des trajectoires alternatives.
C1 · White-box cognitive execution|C1 · Exécution cognitive en boîte blanche
Ingest a timestamped JSON ground-truth trace containing agent, event and data fields.|Importer une trace JSON horodatée avec les champs agent, événement et données.
Run seller, buyer and mediator agents through thought and action steps, recording their messages and interactions.|Exécuter les étapes de raisonnement et d’action des agents et enregistrer leurs échanges.
Use Python, Groq Llama 3.3 70B, LangChain and NetworkX to connect execution, explanation and evaluation.|Relier exécution, explication et évaluation avec Python, Groq Llama 3.3 70B, LangChain et NetworkX.
C2 · Sequential counterfactual explanation|C2 · Explication contrefactuelle séquentielle
Reconstruct the observed path from the context before a decision.|Reconstruire le chemin observé depuis le contexte précédant une décision.
Roll back to a decision point and simulate alternative actions with the LLM.|Revenir au point de décision et simuler des actions alternatives avec le LLM.
Compare real and counterfactual paths over successive steps to explain how a changed action affects the outcome.|Comparer les chemins observé et contrefactuel à chaque étape.
C3 · Dynamic causal knowledge graph|C3 · Graphe causal dynamique
Transform natural-language causal explanations into a graph for each session.|Transformer les explications causales en graphe pour chaque session.
Represent agents as nodes and causal influences as directed edges weighted by impact.|Représenter les agents par des nœuds et leurs influences par des arcs pondérés.
Use counterfactual variance and causal metrics to identify influential agents and inspect their contributions.|Utiliser la variance contrefactuelle et les métriques causales pour identifier les agents influents.
Evaluate on clinical decision-support scenarios and negotiation tasks.|Évaluer sur des scénarios d’aide clinique et de négociation.
Compare causal completeness against text-based explanation baselines.|Comparer la complétude causale à des références textuelles.
Trace influence over time|Suivre l’influence dans le temps
Dynamic graphs preserve how influence changes during a conversation rather than assigning one static score to each agent.|Les graphes dynamiques préservent l’évolution de l’influence pendant la conversation.
Test alternative trajectories|Tester les trajectoires alternatives
Counterfactual simulations explore how the group outcome changes when an agent's contribution or behaviour changes.|Les simulations explorent comment le résultat collectif change avec la contribution d’un agent.
Evaluate explanations|Évaluer les explications
The CV reports stronger causal completeness than text-based baselines without specifying a numeric score.|Le CV indique une meilleure complétude causale que les références textuelles, sans score chiffré.
Make online learning more interactive for students while helping instructors prepare and manage course material with less repetitive work.|Rendre la formation en ligne plus interactive et aider les formateurs à préparer et gérer leurs supports.
A full-stack learning platform combines AI-assisted quiz and syllabus generation, spoken access to a virtual tutor, and retrieval over PDF course materials.|La plateforme associe génération de quiz et syllabus, tuteur vocal et recherche dans les cours PDF.
Learners can struggle to get timely answers during live or asynchronous courses, while instructors spend significant time preparing syllabi and quizzes. HR Training brings learner support and instructor tools into one platform.|Les apprenants ont parfois du mal à obtenir des réponses rapidement. HR Training réunit leur assistance et les outils de préparation des formateurs.
Learning frontend|Interface de formation
Next.js application with learner and instructor experiences|Application Next.js pour apprenants et formateurs
NextAuth authentication and role-based access|Authentification NextAuth et accès par rôle
Administrative dashboard|Tableau de bord administratif
Backend and data|Backend et données
Node.js backend|Backend Node.js
PostgreSQL with Prisma ORM|PostgreSQL avec Prisma ORM
Dockerized services and CI/CD delivery|Services Docker et livraison CI/CD
AI services|Services IA
LLaMA 3 via Groq JSON mode for quiz and syllabus generation|LLaMA 3 via Groq JSON pour générer quiz et syllabus
Whisper speech recognition connected to an AI virtual tutor|Reconnaissance vocale Whisper reliée au tuteur IA
RAG engine for querying PDF course materials|Moteur RAG pour interroger les cours PDF
Generate structured learning material|Générer des supports structurés
Structured model output makes generated syllabi and quizzes easier to review and use in the learning platform.|Les sorties structurées facilitent la vérification et l’utilisation des syllabus et quiz.
Make course materials searchable|Rendre les cours interrogeables
The RAG engine retrieves information from PDF course supports, while Whisper lets learners interact verbally with the virtual tutor.|Le RAG retrouve les informations des cours PDF et Whisper permet de parler au tuteur.
Protect role-specific spaces|Adapter les espaces aux rôles
NextAuth RBAC distinguishes learner, instructor, and administrative workflows.|Les rôles NextAuth distinguent les parcours apprenant, formateur et administrateur.
Develop an online learning platform with role-based access, real-time notifications, media management, and tools for administrators.|Développer une plateforme de formation avec accès par rôle, notifications en direct, gestion des médias et outils administratifs.
The full-stack application combines React and Redux with a Node.js backend, JWT authentication, Socket.IO notifications, and Cloudinary media management.|L’application associe React, Redux, Node.js, authentification JWT, notifications Socket.IO et médias Cloudinary.
React interface|Interface React
Redux state management|Gestion d’état Redux
User-facing online learning workflows|Parcours de formation en ligne
Backend and access|Backend et accès
Node.js backend|Backend Node.js
JWT authentication|Authentification JWT
Role-based access control|Contrôle d’accès par rôle
Real-time and media|Temps réel et médias
Socket.IO notifications|Notifications Socket.IO
Cloudinary media management|Gestion des médias Cloudinary
Administration|Administration
Dashboard for user management|Tableau de bord de gestion des utilisateurs
Dashboard for course management|Tableau de bord de gestion des cours
Keep access role-aware|Adapter les accès aux rôles
JWT authentication and role-based permissions support separate user and administrator workflows.|JWT et les permissions par rôle séparent les parcours utilisateur et administrateur.
Provide real-time updates|Fournir des mises à jour en direct
Socket.IO delivers notifications as application events occur.|Socket.IO transmet les notifications lors des événements.
Centralize administration|Centraliser l’administration
The dashboard brings user and course management into the application.|Le tableau de bord réunit la gestion des utilisateurs et des cours.
Provide COFICAB teams with a secure business application and dashboards for managing operational records and monitoring KPIs.|Fournir aux équipes COFICAB une application métier et des tableaux de bord pour les dossiers et indicateurs.
The project combines secure authentication and CRUD workflows with Chart.js dashboards and SQL performance improvements.|Le projet associe authentification, opérations CRUD, tableaux de bord Chart.js et amélioration des performances SQL.
Web application|Application web
Angular frontend|Frontend Angular
Spring Boot backend|Backend Spring Boot
CRUD workflows|Parcours CRUD
Authentication and data|Authentification et données
Secure authentication|Authentification
SQL data access and query performance optimization|Accès SQL et optimisation des requêtes
Reporting and teamwork|Rapports et travail en équipe
Chart.js KPI dashboards|Tableaux de bord KPI Chart.js
Agile collaboration and code merge management|Collaboration agile et gestion des fusions
Technical documentation|Documentation technique
· from the public project repository|· depuis le dépôt public du projet
Email|E-mail
, from data and backend services to thoughtful user interfaces.|, des données et services backend aux interfaces utilisateur.
in French|en français
portfolio views|vues du portfolio
, and modern software engineering.|, et le génie logiciel moderne.
Data science & AI/ML|Science des données et IA/ML
"Applied AI"|"IA appliquée"
"Final-year internship"|"Stage de fin d’études"
CV · English|CV · Anglais
F1 0.81 ± 0.08 in cross-validation · 0.69 on held-out data|F1 0,81 ± 0,08 en validation croisée · 0,69 sur les données réservées
TEK-UP University|Université TEK-UP
National School of Computer Science (ENSI)|École Nationale des Sciences de l’Informatique (ENSI)
Higher Institute of Applied Science and Technology of Mateur|Institut Supérieur des Sciences Appliquées et de Technologie de Mateur
Hassan Hosny Abdelwaheb High School|Lycée Hassan Hosny Abdelwaheb
LARIA Research Laboratory, ENSI|Laboratoire de recherche LARIA, ENSI
Full-Stack Internship · E-Learning|Stage Full-Stack · E-learning
Clinical decision support|Aide à la décision clinique
Multi-agent AI|IA multi-agents
Human resources|Ressources humaines
Angular application|Application Angular
Multi-agent execution|Exécution multi-agents
Sequential counterfactual simulation|Simulation contrefactuelle séquentielle
Dynamic causal knowledge graph|Graphe causal dynamique
Evaluation against baselines|Évaluation face aux références
Causal inference|Inférence causale
Explainable AI|IA explicable
Multi-agent LLMs|LLM multi-agents
Live learning|Formation en direct
Course authoring|Création de cours
Role-based access|Accès par rôle
Real time|Temps réel
Media management|Gestion des médias
Enterprise software|Logiciel d’entreprise
Telemedicine|Télémédecine
Voice|Voix
Research|Recherche
Counterfactuals|Contrefactuels
Recruitment|Recrutement
Analytics|Analyse
Software Engineering Student|Étudiante en génie logiciel
Smart Systems Master's Graduate|Diplômée d’un master en systèmes intelligents
CV also available|CV également disponible
in French|en français
Email|E-mail
ERP RH · Login|ERP RH · Connexion
ERP RH · Registration|ERP RH · Inscription
Password reset|Réinitialisation du mot de passe
The login page provides access to the personal workspace.|La page de connexion donne accès à l’espace personnel.
The registration form introduces account creation.|Le formulaire permet de créer un compte.
The password reset page accepts an email address to request reset instructions.|La page de réinitialisation permet de demander les instructions par e-mail.

ERP RH · Employee management (demo)|ERP RH · Gestion des employés (démo)
ERP RH · Role management (demo)|ERP RH · Gestion des rôles (démo)
The employee workspace displays records, status and available actions using fictional data.|L’espace employés affiche les dossiers, statuts et actions avec des données fictives.
The role management workspace lists roles using fictional demonstration data.|L’espace de gestion affiche les rôles avec des données de démonstration fictives.

ERP RH · Employee dashboard · Profile (demo)|ERP RH · Tableau de bord employé · Profil (démo)
The employee profile view brings together personal information, employment details and training records using fictional data.|La vue profil réunit les informations personnelles, les détails professionnels et les formations avec des données fictives.

Reload image|Recharger l’image
Hi Sirine, ...|Bonjour Sirine, ...
Sirine Rezgui profile|Profil de Sirine Rezgui
you@company.com|vous@entreprise.com
focus:|spécialité :
seeking:|recherche :
stack:|technologies :

University project · Mobile & AI|Projet universitaire · Mobile et IA
A Flutter service marketplace connecting clients and professionals through service discovery, bookings and an AI-assisted experience.|Place de marché Flutter reliant clients et professionnels pour rechercher des services, réserver et utiliser une assistance IA.
Developed the professional workspace and booking-request workflows in a shared Flutter and Firebase project.|Développement de l’espace professionnel et du traitement des demandes dans un projet partagé Flutter et Firebase.
Worked on real-time conversations, location sharing and notifications for clients and professionals.|Travail sur les conversations en temps réel, le partage de localisation et les notifications.
Integrated the mobile experience with Firestore data and contributed to testing and iterative delivery alongside the client-side modules.|Intégration des données Firestore dans l’application mobile et contribution aux tests et livraisons avec les modules client.
Dar Plus · Admin login|Dar Plus · Connexion administrateur
Dar Plus · Login on a narrow screen|Dar Plus · Connexion sur écran mobile
Dar Plus · Admin dashboard|Dar Plus · Tableau de bord administrateur
The administrator sign-in opens the Dar Plus management console.|La connexion administrateur donne accès à la console de gestion Dar Plus.
The responsive sign-in layout viewed at mobile width.|La page de connexion adaptée à la largeur d’un écran mobile.
The dashboard summarizes clients, professionals, interventions and platform activity.|Le tableau de bord synthétise les clients, les professionnels, les interventions et l’activité de la plateforme.
Dar Plus · Mobile onboarding|Dar Plus · Accueil mobile
An onboarding preview of the Dar Plus mobile application.|Aperçu de l’accueil de l’application mobile Dar Plus.
Manage a service booking|Gérer une réservation de service
Client · Professional|Client · Professionnel
Flutter interface → Services → Firebase|Interface Flutter → Services → Firebase
Mobile application|Application mobile
Clients browse services and bookings. Professionals review requests and manage their workspace.|Les clients consultent les services et réservations. Les professionnels traitent les demandes et gèrent leur espace.
The interface passes user actions to the application services.|L’interface transmet les actions aux services applicatifs.
Professional workflows|Parcours professionnels
Coordinates professional requests, booking status, conversations and location sharing.|Coordonne les demandes, statuts de réservation, conversations et partage de localisation.
Changes are reflected in the relevant client and professional views.|Les changements apparaissent dans les vues client et professionnel concernées.
Data and events|Données et événements
Stores application records and supports updates and notification workflows.|Stocke les données applicatives et accompagne les mises à jour et notifications.
Firestore streams deliver changes to the screens subscribed to the relevant records.|Les flux Firestore transmettent les changements aux écrans concernés.
AI assistant|Assistant IA
Supports conversational service discovery using available professional information.|Aide à rechercher des services par conversation à partir des informations professionnelles disponibles.
The assistant uses application context to present relevant service suggestions.|L’assistant utilise le contexte de l’application pour proposer des services pertinents.
Build a service marketplace that connects clients and professionals while making booking requests and follow-up easier to manage.|Créer une place de marché qui relie clients et professionnels et facilite le suivi des réservations.
The university team project brings mobile service discovery, professional booking workflows and AI assistance into one Flutter application.|Ce projet universitaire réunit recherche de services, gestion des réservations professionnelles et assistance IA dans une application Flutter.
Mobile|Mobile
Multi-role|Multi-rôle
Generative AI|IA générative
Client and professional workflows need to stay coordinated as a booking changes. My focus was the professional workspace and the communication, location and notification features around it.|Les parcours client et professionnel doivent rester synchronisés lors des changements de réservation. Mon travail porte sur l’espace professionnel et les fonctions de communication, localisation et notification.
Separate client and professional workflows|Séparer les parcours client et professionnel
The team divided modules between the client experience and the professional workspace, with shared data models and services.|L’équipe a réparti les modules entre parcours client et espace professionnel avec des modèles et services partagés.
Follow booking changes in real time|Suivre les réservations en temps réel
Firestore streams connect request updates to the professional interface and the corresponding booking views.|Les flux Firestore relient les mises à jour des demandes aux interfaces concernées.
Keep the AI assistant grounded in available services|Ancrer l’assistant IA dans les services disponibles
The assistant uses professional and service information to make relevant recommendations within the shared platform.|L’assistant utilise les informations sur les professionnels et services pour proposer des recommandations pertinentes.
`;
