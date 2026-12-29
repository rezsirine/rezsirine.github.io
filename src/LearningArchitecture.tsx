import { useState } from "react";

export type ArchitectureModule = {
  code: string;
  title: string;
  stack: string;
  detail: string;
  exchange: string;
};

export type ArchitectureConfig = {
  name: string;
  action: string;
  actors: string;
  flow: string;
  modules: ArchitectureModule[];
};

const modules: ArchitectureModule[] = [
  {
    code: "01", title: "Learning interface", stack: "React · Redux",
    detail: "Students browse courses and open their learning space. Instructors manage teaching content through their own views.",
    exchange: "The interface sends requests to the API and updates its state when results arrive.",
  },
  {
    code: "02", title: "Application API", stack: "Node.js · Express",
    detail: "The API coordinates course, user, quiz and enrollment operations.",
    exchange: "It reads or writes records and returns the result to the interface.",
  },
  {
    code: "03", title: "Data layer", stack: "MongoDB · Mongoose",
    detail: "Collections hold course information, learner profiles, enrollments and quiz records.",
    exchange: "The API retrieves the documents needed for each learning workflow.",
  },
  {
    code: "04", title: "Live updates & media", stack: "Socket.IO · Cloudinary",
    detail: "Socket.IO delivers live notifications. Media storage serves course images and uploaded files.",
    exchange: "The server publishes events and references media in course responses.",
  },
];

export function ApplicationArchitecture({ architecture }: { architecture: ArchitectureConfig }) {
  const [selected, setSelected] = useState(0);
  const { modules } = architecture;
  const active = modules[selected];

  return (
    <section className="scribe-architecture learning-architecture" aria-label={`${architecture.name} application architecture`}>
      <div className="scribe-flow-header">
        <span className="eyebrow"><span>//</span> Interactive architecture</span>
        <strong>{architecture.flow}</strong>
      </div>
      <div className="scribe-flow-input">
        <small>USER ACTION</small>
        <strong>{architecture.action}</strong>
        <span>{architecture.actors}</span>
      </div>
      <div className="scribe-flow-nodes">
        {modules.map((module, index) => (
          <button
            key={module.code}
            type="button"
            className={`scribe-node learning-node ${selected === index ? "selected" : ""}`}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            style={{ animationDelay: `${index * .2}s` }}
          >
            <span>{module.code}</span>
            <strong className="learning-node-title">{module.title}</strong>
            <p className="learning-node-description">{module.detail}</p>
            <small>{module.stack}</small>
          </button>
        ))}
      </div>
      <div className="learning-node-detail" aria-live="polite">
        <span className="eyebrow"><span>{active.code}</span> {active.title}</span>
        <p>{active.exchange}</p>
      </div>
      <p className="learning-hint">Select a module to explore its role.</p>
    </section>
  );
}

export default function LearningArchitecture() {
  return <ApplicationArchitecture architecture={{
    name: "R Education",
    action: "Open a course",
    actors: "Student · Instructor",
    flow: "Interface → API → Data & services",
    modules,
  }} />;
}
