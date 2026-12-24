type GalleryImage = { file: string; caption: string };

export const projectGalleries: Record<string, GalleryImage[]> = {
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
  scribe: [
    { file: "scribe-1.webp", caption: "Causal influence graph" },
    { file: "scribe-2.webp", caption: "Counterfactual influence" },
    { file: "scribe-3.webp", caption: "Multi-agent interaction graph" },
  ],
};

export function galleryImageUrl(file: string) {
  return `${import.meta.env.BASE_URL}images/projects/${file}`;
}
