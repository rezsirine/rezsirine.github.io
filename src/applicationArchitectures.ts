import type { ArchitectureConfig } from "./LearningArchitecture";

const node = (code: string, title: string, stack: string, detail: string, exchange: string) =>
  ({ code, title, stack, detail, exchange });

export const applicationArchitectures: Record<string, ArchitectureConfig> = {
  "dar-plus": {
    name: "Dar Plus", action: "Manage a service booking", actors: "Client · Professional",
    flow: "Flutter interface → Services → Firebase",
    modules: [
      node("01", "Mobile application", "Flutter · Dart", "Clients browse services and bookings. Professionals review requests and manage their workspace.", "The interface passes user actions to the application services."),
      node("02", "Professional workflows", "Provider · Booking services", "Coordinates professional requests, booking status, conversations and location sharing.", "Changes are reflected in the relevant client and professional views."),
      node("03", "Data and events", "Cloud Firestore · Cloud Functions", "Stores application records and supports updates and notification workflows.", "Firestore streams deliver changes to the screens subscribed to the relevant records."),
      node("04", "AI assistant", "Firebase AI Logic · Gemini", "Supports conversational service discovery using available professional information.", "The assistant uses application context to present relevant service suggestions."),
    ],
  },
  "smartfactory-twin": {
    name: "SmartFactory Twin", action: "Monitor equipment", actors: "Maintenance team · Sensor streams",
    flow: "Monitoring → API → Data & models",
    modules: [
      node("01", "Monitoring dashboard", "React", "Displays equipment status, sensor readings and maintenance alerts.", "The dashboard requests current measurements and alert records from the API."),
      node("02", "Application services", "Django REST", "Coordinates equipment, work orders, inspections and maintenance reports.", "The API combines operational records with model outputs for the dashboard."),
      node("03", "Sensor data", "IoT · Inspection records", "Organizes measurements and inspection results by equipment.", "Historical and recent readings provide context for monitoring and prediction."),
      node("04", "Predictive models", "Isolation Forest · YOLO", "Analyzes abnormal readings and visual inspection findings. Remaining-life models estimate equipment degradation.", "Model outputs feed alerts and maintenance decisions through the application services."),
    ],
  },
  "sympnet-cdss": {
    name: "Sympnet-CDSS", action: "Submit symptoms", actors: "Patient · Clinician",
    flow: "Web & mobile → Clinical API → Data & AI",
    modules: [
      node("01", "Patient & clinician apps", "Mobile · Blazor", "Patients submit symptoms and manage appointments. Clinicians review consultations in the web dashboard.", "The interfaces send consultation information to the clinical services."),
      node("02", "Clinical services", "ASP.NET Core · SignalR", "Coordinates consultations, prescriptions and appointment workflows.", "Clinical services exchange structured information with the AI service and deliver live updates."),
      node("03", "Medical references", "PostgreSQL · pgvector", "Stores and retrieves indexed medical reference passages for the retrieval workflow.", "Relevant passages supply context for the AI assistant."),
      node("04", "AI assistance", "FastAPI · Llama 3 · Whisper", "Processes symptom text or voice and produces hypotheses with explanations for clinician review.", "The AI service returns structured suggestions and references to the clinical workflow."),
    ],
  },
  "erp-rh": {
    name: "ERP_RH", action: "Manage recruitment", actors: "HR team · Managers",
    flow: "HR interface → API → Data & integrations",
    modules: [
      node("01", "HR workspace", "Angular", "Presents employee, recruitment and KPI views for HR teams.", "The interface requests records and reporting data from the application API."),
      node("02", "HR services", "Spring Boot · REST", "Coordinates HR records, recruitment workflows and reporting operations.", "The API reads and writes business records and invokes external integrations."),
      node("03", "Business data", "MongoDB", "Stores employee, recruitment and other HR records used by the application.", "The backend retrieves records for forms, lists and KPI views."),
      node("04", "Recruitment integrations", "OpenAI · LinkedIn", "Assists with drafting job offers and supports publishing recruitment content.", "The backend sends the required content to the relevant service and returns the result."),
    ],
  },
  "hr-trainer": {
    name: "HR Training", action: "Open learning material", actors: "Learner · Instructor",
    flow: "Learning interface → Backend → Data & AI",
    modules: [
      node("01", "Learning workspace", "Next.js", "Provides learner, instructor and administrative views for training content.", "The interface requests courses and sends learning actions to the backend."),
      node("02", "Application services", "Node.js", "Coordinates courses, quizzes, learning activity and AI requests.", "The backend combines stored learning records with responses from AI services."),
      node("03", "Learning data", "PostgreSQL · Prisma", "Stores structured course, user and assessment records.", "Prisma connects application operations to the relational data model."),
      node("04", "AI tutor & content", "LLaMA 3 · Whisper · RAG", "Generates quiz and syllabus drafts, transcribes speech and retrieves passages from course PDFs.", "The backend returns generated content or retrieved context to the learning interface."),
    ],
  },
  security360: {
    name: "Security360", action: "Review operational KPIs", actors: "Operations team · Managers",
    flow: "Web interface → API → Records & reporting",
    modules: [
      node("01", "Operations interface", "Angular", "Displays operational forms, records and dashboard views for COFICAB teams.", "The interface sends record updates and reporting requests to the backend."),
      node("02", "Business services", "Spring Boot · REST", "Processes operational records and provides data for application views.", "The backend retrieves and updates records through its data layer."),
      node("03", "Data access", "SQL", "Organizes operational records and queries used by the application.", "Queries return the data needed for record lists and KPI summaries."),
      node("04", "KPI reporting", "Chart.js", "Visualizes operational indicators in dashboard charts.", "The frontend turns reporting results from the API into charts for users."),
    ],
  },
};
