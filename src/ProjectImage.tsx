import { useState } from "react";
import { galleryImageUrl } from "./projectGalleries";

export default function ProjectImage({ file, alt, className }: { file: string; alt: string; className?: string }) {
  const [attempt, setAttempt] = useState(0);
  const publicUrl = `${import.meta.env.BASE_URL}images/projects/${file}`;

  if (attempt > 1) {
    return (
      <div className={`project-image-fallback ${className ?? ""}`}>
        <span>{alt}</span>
        <button type="button" onClick={() => setAttempt(0)}>Reload image</button>
      </div>
    );
  }

  return (
    <img
      className={className}
      src={attempt === 0 ? galleryImageUrl(file) : publicUrl}
      alt={alt}
      loading="eager"
      onError={() => setAttempt((value) => value + 1)}
    />
  );
}
