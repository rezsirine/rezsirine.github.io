export type ProjectDetailContent = {
  objective?: string;
  impact?: string;
  tags?: string[];
  metrics?: { value: string; label: string; note?: string }[];
  codeStats?: { language: string; lines: string }[];
  challenge?: string;
  architecture?: { title: string; items: string[] }[];
  architectureFlow?: string[];
  decisions?: { title: string; description: string }[];
  features?: string[];
};
export const projectDetails: Record<string, ProjectDetailContent> = {
  "dar-plus": {
    objective: "Build a service marketplace that connects clients and professionals while making booking requests and follow-up easier to manage.",
    impact: "The university team project brings mobile service discovery, professional booking workflows and AI assistance into one Flutter application.",
    tags: ["Mobile", "Flutter", "Firebase", "Multi-role", "Generative AI"],
    challenge: "Client and professional workflows need to stay coordinated as a booking changes. My focus was the professional workspace and the communication, location and notification features around it.",
    decisions: [
      { title: "Separate client and professional workflows", description: "The team divided modules between the client experience and the professional workspace, with shared data models and services." },
      { title: "Follow booking changes in real time", description: "Firestore streams connect request updates to the professional interface and the corresponding booking views." },
      { title: "Keep the AI assistant grounded in available services", description: "The assistant uses professional and service information to make relevant recommendations within the shared platform." },
    ],
  },
  "smartfactory-twin": {
    objective: "Turn industrial IoT sensor streams and inspection data into an operational view that helps maintenance teams spot abnormal equipment behaviour and plan interventions early.",
    impact: "The anomaly detector achieved an F1 score of 0.81 ± 0.08 in cross-validation and 0.69 on held-out data. The project also includes automated tests for APIs, permissions, alerts, AI readiness, and inspection workflows.",
    metrics: [
      { value: "0.81 ± 0.08", label: "F1 · cross-validation" },
      { value: "0.69", label: "F1 · held-out data" },
    ],
    tags: ["Industry 4.0", "Predictive maintenance", "IoT", "Deep learning", "Computer vision"],
    challenge: "Maintenance teams need to understand what is happening across equipment, act on alerts, and keep intervention records together. The project brings sensor monitoring, model outputs, inspection, and maintenance reporting into one workflow.",
    architecture: [
      { title: "Monitoring", items: ["Web dashboard for live equipment and sensor views", "Multi-level status and alert management", "Automated PDF maintenance reports"] },
      { title: "Predictive models", items: ["Anomaly detection trained on the SKAB pump benchmark", "Remaining useful life estimation using NASA C-MAPSS", "Isolation Forest on MetroPT-3 and YOLO-based visual inspection"] },
      { title: "Application stack", items: ["React frontend and Django REST backend", "Docker Compose for application services", "Terraform, Ansible, and Kubernetes for infrastructure and deployment"] },
      { title: "Monitoring and validation", items: ["Automated tests for APIs, permissions, alerts, AI readiness, and inspections", "Grouped cross-validation on the SKAB benchmark", "F1 0.81 ± 0.08 in cross-validation and 0.69 on held-out data"] },
    ],
    decisions: [
      { title: "Evaluate against realistic data", description: "The anomaly detector is trained and evaluated on the SKAB pump benchmark with file-grouped cross-validation; additional analyses cover NASA C-MAPSS and MetroPT-3." },
      { title: "Connect monitoring to operations", description: "Asset and sensor management, alerts, work orders, visual inspections, and audit logging bring operational workflows together." },
      { title: "Automate delivery and monitoring", description: "Terraform, Ansible, and Kubernetes support infrastructure provisioning and deployment, while Grafana provides monitoring." },
    ],
  },
  "sympnet-cdss": {
    objective: "Connect patient-reported symptoms, clinical workflows, and AI-assisted analysis through web and mobile telemedicine applications for patients and doctors.",
    impact: "A web and mobile microservices telemedicine platform combines patient and clinical workflows with a multi-agent AI diagnostic copilot, voice transcription, and prescription checks grounded in PubMed literature.",
    tags: ["Web", "Mobile", "Telemedicine", "Clinical decision support", "Multi-agent AI", "RAG", "Voice"],
    challenge: "A useful clinical assistant must turn text or voice symptoms into structured hypotheses, explain its reasoning, and keep the clinician in control. SympNet separates those responsibilities across services and presents the results in a doctor-facing workflow.",
    architecture: [
      { title: "Web & mobile applications", items: ["Mobile access to patient telemedicine workflows", "Web clinical dashboard for doctors and appointments", "Patient symptom reporting and medical-history access", "Prescription and consultation workflows"] },
      { title: "Clinical web services", items: ["ASP.NET Core 8 API and Blazor dashboard", "JWT roles for doctors and patients", "SignalR real-time notifications and consultation workflows"] },
      { title: "AI diagnostic service", items: ["FastAPI pipeline with symptom, hypothesis, validator, XAI, and confidence agents", "Llama 3 via Groq and Whisper voice transcription", "PubMed-informed RAG with PostgreSQL and pgvector"] },
      { title: "Safety and data", items: ["Prescription checks against medical literature retrieved from PubMed", "Multi-agent diagnostic copilot for clinical decision support", "AI positioned as support for clinical teams"] },
    ],
    decisions: [
      { title: "Separate the AI service", description: "A dedicated FastAPI service keeps diagnostic orchestration and model integrations independent from the web and mobile applications." },
      { title: "Ground clinical assistance", description: "The RAG layer retrieves medical references, while a validation agent checks generated hypotheses before they reach the dashboard." },
      { title: "Keep clinicians responsible", description: "The system presents suggestions and explanations to support a doctor's assessment; it is not described as an autonomous diagnostic authority." },
    ],
  },
  "erp-rh": {
    objective: "Bring core human-resources workflows, recruitment content, and KPI reporting into one role-aware application.",
    impact: "The platform combines HR management with AI-assisted job-offer writing and LinkedIn publishing, while its CI pipeline includes automated quality and security checks.",
    tags: ["Human resources", "ERP", "Recruitment", "Analytics", "DevOps"],
    architecture: [
      { title: "Frontend", items: ["Angular application", "HR dashboards and role-specific screens", "Interactive KPI analytics"] },
      { title: "Backend", items: ["Spring Boot REST API", "Role-based access control with JWT and OAuth2", "Full CRUD workflows"] },
      { title: "Data and integrations", items: ["MongoDB persistence", "OpenAI API for job-offer assistance", "LinkedIn integration for recruitment post publishing"] },
      { title: "Quality and delivery", items: ["Unit and integration tests", "SonarQube analysis and Trivy security scanning", "Docker containerization and GitLab CI/CD deployment"] },
    ],
    decisions: [
      { title: "Role-based workflows", description: "Authentication and authorization are built into the application so HR capabilities can be exposed according to user roles." },
      { title: "Support recruitment content", description: "The AI-assisted job offer flow connects generated content to LinkedIn publishing, reducing repetitive employer-branding work." },
      { title: "Include quality in delivery", description: "The delivery pipeline combines application tests, static analysis, containerization, and vulnerability scanning." },
    ],
  },
  scribe: {
    architectureFlow: ["Timestamped JSON trace", "Multi-agent execution", "Sequential counterfactual simulation", "Dynamic causal knowledge graph", "Evaluation against baselines"],
    objective: "Explain how interactions between language-model agents influence a collective answer, beyond a plain text summary of the final output.",
    impact: "The framework uses counterfactual simulations and dynamic causal influence graphs to make agent-to-agent effects more inspectable, and is benchmarked on medical decision-support and negotiation tasks.",
    tags: ["Research", "Causal inference", "Explainable AI", "Multi-agent LLMs", "Counterfactuals"],
    challenge: "In a multi-agent conversation, it is difficult to tell which contributions changed the outcome and what would have happened if an agent had acted differently. SCRIBE models those interactions and tests alternative trajectories.",
    architecture: [
      { title: "C1 · White-box cognitive execution", items: ["Ingest a timestamped JSON ground-truth trace containing agent, event and data fields.", "Run seller, buyer and mediator agents through thought and action steps, recording their messages and interactions.", "Use Python, Groq Llama 3.3 70B, LangChain and NetworkX to connect execution, explanation and evaluation."] },
      { title: "C2 · Sequential counterfactual explanation", items: ["Reconstruct the observed path from the context before a decision.", "Roll back to a decision point and simulate alternative actions with the LLM.", "Compare real and counterfactual paths over successive steps to explain how a changed action affects the outcome."] },
      { title: "C3 · Dynamic causal knowledge graph", items: ["Transform natural-language causal explanations into a graph for each session.", "Represent agents as nodes and causal influences as directed edges weighted by impact.", "Use counterfactual variance and causal metrics to identify influential agents and inspect their contributions."] },
      { title: "Evaluation", items: ["Evaluate on clinical decision-support scenarios and negotiation tasks.", "Compare causal completeness against text-based explanation baselines."] },
    ],
    decisions: [
      { title: "Trace influence over time", description: "Dynamic graphs preserve how influence changes during a conversation rather than assigning one static score to each agent." },
      { title: "Test alternative trajectories", description: "Counterfactual simulations explore how the group outcome changes when an agent's contribution or behaviour changes." },
      { title: "Evaluate explanations", description: "The CV reports stronger causal completeness than text-based baselines without specifying a numeric score." },
    ],
  },
  "hr-trainer": {
    objective: "Make online learning more interactive for students while helping instructors prepare and manage course material with less repetitive work.",
    impact: "A full-stack learning platform combines AI-assisted quiz and syllabus generation, spoken access to a virtual tutor, and retrieval over PDF course materials.",
    tags: ["EdTech", "Generative AI", "Live learning", "RAG", "Course authoring"],
    challenge: "Learners can struggle to get timely answers during live or asynchronous courses, while instructors spend significant time preparing syllabi and quizzes. HR Training brings learner support and instructor tools into one platform.",
    architecture: [
      { title: "Learning frontend", items: ["Next.js application with learner and instructor experiences", "NextAuth authentication and role-based access", "Administrative dashboard"] },
      { title: "Backend and data", items: ["Node.js backend", "PostgreSQL with Prisma ORM", "Dockerized services and CI/CD delivery"] },
      { title: "AI services", items: ["LLaMA 3 via Groq JSON mode for quiz and syllabus generation", "Whisper speech recognition connected to an AI virtual tutor", "RAG engine for querying PDF course materials"] },
    ],
    decisions: [
      { title: "Generate structured learning material", description: "Structured model output makes generated syllabi and quizzes easier to review and use in the learning platform." },
      { title: "Make course materials searchable", description: "The RAG engine retrieves information from PDF course supports, while Whisper lets learners interact verbally with the virtual tutor." },
      { title: "Protect role-specific spaces", description: "NextAuth RBAC distinguishes learner, instructor, and administrative workflows." },
    ],
  },
  "e-learning-app": {
    objective: "Develop an online learning platform with role-based access, real-time notifications, media management, and tools for administrators.",
    impact: "The full-stack application combines React and Redux with a Node.js backend, JWT authentication, Socket.IO notifications, and Cloudinary media management.",
    tags: ["E-learning", "Full-stack", "Role-based access", "Real time", "Media management"],
    architecture: [
      { title: "Frontend", items: ["React interface", "Redux state management", "User-facing online learning workflows"] },
      { title: "Backend and access", items: ["Node.js backend", "JWT authentication", "Role-based access control"] },
      { title: "Real-time and media", items: ["Socket.IO notifications", "Cloudinary media management"] },
      { title: "Administration", items: ["Dashboard for user management", "Dashboard for course management"] },
    ],
    decisions: [
      { title: "Keep access role-aware", description: "JWT authentication and role-based permissions support separate user and administrator workflows." },
      { title: "Provide real-time updates", description: "Socket.IO delivers notifications as application events occur." },
      { title: "Centralize administration", description: "The dashboard brings user and course management into the application." },
    ],
  },
  security360: {
    objective: "Provide COFICAB teams with a secure business application and dashboards for managing operational records and monitoring KPIs.",
    impact: "The project combines secure authentication and CRUD workflows with Chart.js dashboards and SQL performance improvements.",
    tags: ["Enterprise software", "Security", "Analytics", "Dashboard", "SQL"],
    architecture: [
      { title: "Web application", items: ["Angular frontend", "Spring Boot backend", "CRUD workflows"] },
      { title: "Authentication and data", items: ["Secure authentication", "SQL data access and query performance optimization"] },
      { title: "Reporting and teamwork", items: ["Chart.js KPI dashboards", "Agile collaboration and code merge management", "Technical documentation"] },
    ],
  },
};
