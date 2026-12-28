type GalleryImage = { file: string; caption: string };

export const projectGalleries: Record<string, GalleryImage[]> = {
  "e-learning-app": [
    { file: "elearning-login.webp", caption: "E-learning · Login interface" },
    { file: "elearning-home.webp", caption: "E-learning · CodingLab home page" },
    { file: "elearning-courses.webp", caption: "E-learning · Course catalogue" },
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

export function galleryImageUrl(file: string) {
  return `${import.meta.env.BASE_URL}images/projects/${file}`;
}
