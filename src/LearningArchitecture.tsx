import { useState } from "react";

const modules = [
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

export default function LearningArchitecture() {
  const [selected, setSelected] = useState(0);
  const active = modules[selected];

  return (
    <section className="scribe-architecture learning-architecture" aria-label="R Education application architecture">
      <div className="scribe-flow-header">
        <span className="eyebrow"><span>//</span> Interactive architecture</span>
        <strong>Interface → API → Data &amp; services</strong>
      </div>
      <div className="scribe-flow-input">
        <small>USER ACTION</small>
        <strong>Open a course</strong>
        <span>Student · Instructor</span>
      </div>
      <div className="learning-flow">
        {modules.map((module, index) => (
          <button
            key={module.code}
            type="button"
            className={`scribe-node learning-node learning-node-${index} ${selected === index ? "selected" : ""}`}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            style={{ animationDelay: `${index * .2}s` }}
          >
            <span>{module.code}</span>
            <strong className="learning-node-title">{module.title}</strong>
            <small>{module.stack}</small>
          </button>
        ))}
      </div>
      <div className="learning-node-detail" aria-live="polite">
        <span className="eyebrow"><span>{active.code}</span> {active.title}</span>
        <p>{active.detail}</p>
        <p>{active.exchange}</p>
      </div>
      <p className="learning-hint">Select a module to explore its role.</p>
    </section>
  );
}
