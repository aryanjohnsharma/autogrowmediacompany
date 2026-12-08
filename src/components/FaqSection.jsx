import { useId, useState } from "react";
import "./FaqSection.css";

const defaultTopics = [
  {
    name: "Overview",
    questions: [
      {
        q: "What exactly can AutoGrow help me with?",
        a: [
          "Think of AutoGrow as your content and creative partner. We help founders, businesses, and brands build and strengthen their digital presence through thoughtful strategy, creative direction, and high-quality execution.",
          "Whether it’s building a personal brand through founder-led content, developing a brand’s content presence, producing high-quality video creatives, or taking care of your ongoing content requirements, we bring the strategy and creative execution together under one roof.",
          "Our goal is to help you create meaningful content while taking the creative workload off your shoulders.",
        ],
      },
      {
        q: "Who do you typically work with?",
        a: [
          "We primarily work with founders, entrepreneurs, and business leaders looking to build their personal brand and leverage founder-led content to grow their businesses.",
          "We also work with established and growing brands, businesses, and creators who need strategic and creative support to strengthen their online presence, produce high-quality content, or execute specific creative projects.",
          "While our focus is on building long-term creative partnerships, we’re equally open to working on individual projects and specific service requirements.",
        ],
      },
    ],
  },
  {
    name: "Process",
    questions: [
      {
        q: "What if I don’t have a content strategy or know what to post?",
        a: [
          "That’s exactly where we come in. You don’t need to arrive with a content strategy, a list of ideas, or everything figured out.",
          "We’ll take the time to understand your business, goals, audience, expertise, and positioning. From there, we’ll develop a content direction tailored to you and your brand.",
          "You bring the knowledge and experience. We’ll help turn that into content worth sharing.",
        ],
      },
      {
        q: "How much of my time will this require?",
        a: [
          "Our goal is to make content creation fit into your schedule, not take over it.",
          "For ongoing content partnerships, we aim to keep your involvement to around 60 minutes a day at most, and often less, depending on the scope of work. Your time will primarily go towards sharing your ideas, recording content, and providing feedback when needed.",
          "We’ll take care of the research, planning, scripting, creative direction, editing, and the rest of the creative workload so you can focus on running your business.",
        ],
      },
      {
        q: "How do you make sure my content actually sounds like me?",
        a: [
          "This is one of the most important parts of our process.",
          "We don’t want your content to sound like every other founder or brand on the internet. Your experiences, opinions, personality, perspective, and way of communicating are what make your content unique.",
          "We’ll work closely with you to understand your vision, preferences, and creative taste. Your input helps us ensure that everything we create feels authentic to your identity and reflects how you want to be perceived.",
          "We handle the creative process, but your identity stays at the centre of it.",
        ],
      },
    ],
  },
  {
    name: "Results",
    questions: [
      {
        q: "How do you know if the content is actually working?",
        a: [
          "We don’t believe in creating content just for the sake of posting. We look at relevant performance indicators such as reach, views, watch time, engagement, shares, profile visits, and enquiries to understand what’s resonating with your audience.",
          "We continuously review performance, identify opportunities, and refine the content strategy based on what we learn.",
          "The objective isn’t simply to put out more content. It’s to create something valuable, relevant, and meaningful over time — content that earns attention, builds trust, and contributes to your growth in the long run.",
        ],
      },
      {
        q: "How do I get started with AutoGrow?",
        a: [
          "It starts with a conversation. We’ll learn about you, your business, your goals, and what you’re looking to achieve.",
          "Whether you’re looking for a long-term creative partner to manage your content operation or need support with a specific project or service, we’ll explore how we can help, understand your requirements, and work out an approach that makes sense for you.",
          "No complicated process. Just a conversation to see how we can work together.",
        ],
      },
    ],
  },
];

function Question({ q, a, open, onToggle }) {
  const id = useId();
  const paragraphs = Array.isArray(a) ? a : [a];
  return (
    <div className="dh-faq-item">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
        >
          <span>{q}</span>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 3.5v9" />
            <path d="M3.5 8h9" />
          </svg>
        </button>
      </h3>
      <div className="dh-faq-answer" id={id} role="region" inert={!open}>
        <div className="dh-faq-answer-body">
          {paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FaqSection({
  id: sectionId = "contact",
  title = "How we can help",
  text = "Common questions from founders and brands before we start working together.",
  email = "autogrowmediacompany@gmail.com",
  topics: list = defaultTopics,
}) {
  const id = useId();
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(0);

  const choose = (index) => {
    setAt(index);
    setOpen(0);
  };

  const onKeyDown = (event) => {
    const last = list.length - 1;
    const next = {
      ArrowRight: at === last ? 0 : at + 1,
      ArrowLeft: at === 0 ? last : at - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    choose(next);
    event.currentTarget.children[next].focus();
  };

  return (
    <section className="dh-faq" id={sectionId}>
      <div className="dh-faq-inner">
        <header className="dh-faq-head">
          <h2>{title}</h2>
          <p>{text}</p>
        </header>
        <div
          className="dh-faq-tabs"
          role="tablist"
          aria-label="Topics"
          style={{ "--count": list.length, "--at": at }}
          onKeyDown={onKeyDown}
        >
          {list.map((topic, index) => (
            <button
              type="button"
              role="tab"
              key={topic.name}
              id={id + "tab" + index}
              aria-controls={id + "panel"}
              aria-selected={index === at}
              tabIndex={index === at ? 0 : -1}
              onClick={() => choose(index)}
            >
              {topic.name}
            </button>
          ))}
        </div>
        <aside className="dh-faq-help">
          <p>
            <b>Not here?</b> Write to us and we’ll reply within one working day.
          </p>
          <a href={"mailto:" + email}>{email}</a>
        </aside>
        <div
          className="dh-faq-panel"
          role="tabpanel"
          id={id + "panel"}
          aria-labelledby={id + "tab" + at}
          key={at}
        >
          {list[at].questions.map((item, index) => (
            <Question
              key={item.q}
              {...item}
              open={index === open}
              onToggle={() => setOpen(index === open ? -1 : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
