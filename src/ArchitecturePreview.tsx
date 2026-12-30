import type { ArchitectureConfig } from "./LearningArchitecture";

export default function ArchitecturePreview({ architecture }: { architecture: ArchitectureConfig }) {
  return (
    <div className="architecture-preview" aria-label={`${architecture.name} architecture overview`}>
      <span className="architecture-preview-label">System architecture</span>
      <div className="architecture-preview-nodes">
        {architecture.modules.map((module) => (
          <div key={module.code}>
            <span>{module.code}</span>
            <strong>{module.title}</strong>
            <small>{module.stack}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
