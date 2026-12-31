type GalleryImage = { file: string; caption: string; description?: string };

export const projectGalleries: Record<string, GalleryImage[]> = {
  "erp-rh": [
    { file: "erp-rh-login.webp", caption: "ERP RH · Login", description: "The login page provides access to the personal workspace." },
    { file: "erp-rh-signup.webp", caption: "ERP RH · Registration", description: "The registration form introduces account creation." },
    { file: "erp-rh-forgot-password.webp", caption: "Password reset", description: "The password reset page accepts an email address to request reset instructions." },
  ],
  "e-learning-app": [
    { file: "elearning-home.webp", caption: "R Education · Home page", description: "The landing page introduces the platform and provides access to learning levels, instructors and account pages." },
    { file: "elearning-login.webp", caption: "R Education · Login interface", description: "The login form lets learners and instructors enter their account details." },
    { file: "elearning-student-dashboard.webp", caption: "R Education · Student dashboard (demo)", description: "A preview of the student dashboard using fictional data. It displays purchased courses, available points and a shortcut to continue learning." },
  ],
  security360: [
    { file: "security360-signup.webp", caption: "COFICAB · Sign-up interface" },
  ],
  "hr-trainer": [
    { file: "hr-training-dashboard.webp", caption: "HR Training · Learner dashboard" },
    { file: "hr-training-login.webp", caption: "HR Training · Login interface" },
  ],
  "smartfactory-twin": [
    { file: "smartfactory-dashboard.webp", caption: "Industrial dashboard" },
    { file: "smartfactory-sensors.webp", caption: "Sensor management" },
    { file: "smartfactory-prediction.webp", caption: "Predictive maintenance" },
  ],
  "sympnet-cdss": [
    { file: "sympnet-mobile.webp", caption: "Mobile appointment workflow" },
    { file: "sympnet-web.webp", caption: "Web platform overview" },
    { file: "sympnet-blog.webp", caption: "Web health resources" },
  ],
};

const bundledImages = import.meta.glob<string>("./assets/projects/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

export function galleryImageUrl(file: string) {
  return bundledImages[`./assets/projects/${file}`] ?? `${import.meta.env.BASE_URL}images/projects/${file}`;
}
