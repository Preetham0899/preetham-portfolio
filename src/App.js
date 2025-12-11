import React, { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const words = [
    "Mobile & Web Engineer",
    "React Native Developer",
    "React.js Engineer",
    "Full-Stack JavaScript Developer",
  ];

  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [blink, setBlink] = useState(true);
  const [reverse, setReverse] = useState(false);

  // Typewriter effect
  useEffect(() => {
    if (index === words.length) return;

    if (subIndex === words[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 700);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 50 : 120);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words]);

  // Cursor blinking
  useEffect(() => {
    const timeout = setTimeout(() => setBlink((prev) => !prev), 500);
    return () => clearTimeout(timeout);
  }, [blink]);

  return (
    <div className="app">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="logo">PK</div>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero">
        <h1 className="hero-title">
          Hi, I&apos;m <span className="highlight">Preetham</span>
        </h1>

        <h2 className="typewriter">
          {`${words[index].substring(0, subIndex)}${blink ? "|" : " "}`}
        </h2>

        <p className="hero-subtext">
          I build secure, scalable, and high-performance mobile & web applications using
          React Native, React.js, TypeScript, and modern JavaScript ecosystems.
        </p>

        <div className="hero-buttons">
          <a href="#experience" className="btn-primary">
            View Experience
          </a>
          <a href="#contact" className="btn-secondary">
            Contact Me
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I&apos;m a Mobile and Web Developer with strong expertise in React Native, React.js,
          Oracle APEX, and modern JavaScript/TypeScript. I&apos;ve worked across healthcare,
          retail, and enterprise domains, building scalable, secure, and user-friendly
          applications for both mobile and web. My experience spans front-end and back-end
          integration, API design and consumption, and working in Agile teams to ship
          production-ready features.
        </p>
        <p>
          I focus heavily on clean architecture, reusable components, and robust state
          management using tools like Redux, Redux-Saga, and modern React patterns. I&apos;ve
          set up CI/CD pipelines, integrated analytics and Crashlytics, built native
          modules for iOS and Android, and optimized apps using lazy loading, memoization,
          and performance profiling. My goal on every project is to deliver reliable,
          performant, and maintainable solutions that make a real impact for users and
          teams.
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <h2>Technical Skills</h2>
        <div className="skills-grid">
          {[
            "JavaScript (ES6+)",
            "TypeScript",
            "React Native",
            "React.js",
            "Next.js",
            "Redux",
            "Redux-Saga",
            "Redux-Thunk",
            "Zustand",
            "Context API",
            "Node.js",
            "RESTful APIs",
            "GraphQL",
            "Firebase",
            "AWS (S3, Cognito, Lambda)",
            "GCP (Firebase, Cloud Functions)",
            "MongoDB",
            "PostgreSQL",
            "SQLite",
            "Realm",
            "Jest",
            "Detox",
            "React Native Testing Library",
            "Flipper",
            "Keychain",
            "Biometric Auth (Face ID / Touch ID)",
            "SSL Pinning",
            "OAuth2.0",
            "JWT",
            "GitHub Actions",
            "Bitrise",
            "Fastlane",
            "TestFlight",
            "Google Play Console",
            "Xcode",
            "Android Studio",
          ].map((skill, i) => (
            <div key={i} className="skill-card">
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section">
        <h2>Experience</h2>

        {/* AMGEN */}
        <div className="exp-card">
          <h3>React Native Developer – Amgen</h3>
          <p className="exp-period">Atlanta, GA | June 2025 – Present</p>
          <ul>
            <li>
              Developed mobile applications for healthcare products serving both internal
              and external users.
            </li>
            <li>
              Migrated internal apps from legacy stacks to React Native, creating a
              unified and maintainable codebase.
            </li>
            <li>
              Implemented Redux for global state management and integrated Crashlytics
              for monitoring and stability.
            </li>
            <li>
              Designed app architecture including state management, modular components,
              and reusable custom hooks to boost developer productivity.
            </li>
            <li>
              Applied TypeScript for type safety and reliable refactoring across the
              codebase.
            </li>
            <li>
              Built React JS–based dashboards for researchers to analyze clinical data
              and visualize patient engagement metrics, ensuring responsive and
              accessible UI.
            </li>
            <li>
              Set up CI/CD pipelines with GitHub Actions and EAS to automate testing and
              deployment workflows.
            </li>
            <li>
              Optimized React Native performance using lazy loading, memoization, and
              bundle optimization techniques.
            </li>
            <li>
              Integrated Android biometric authentication (Fingerprint + Face Unlock) in
              compliance with healthcare security standards (HIPAA).
            </li>
            <li>
              Developed and maintained native Android modules in Kotlin, bridging with
              React Native via the Native Modules API.
            </li>
            <li>
              Implemented deep linking and Android App Links to enable seamless
              navigation from external healthcare portals into React Native screens.
            </li>
            <li>
              Wrote unit and integration tests with Jest and Detox to ensure app
              reliability across platforms.
            </li>
            <li>
              Worked with Git and GitHub workflows (branching, PR reviews, versioning)
              to maintain high code quality.
            </li>
          </ul>
          <p className="tech">
            <strong>Environment:&nbsp;</strong>
            Google Maps API, Firebase, Expo, Redux Toolkit, React Native (Android &amp;
            iOS), TypeScript, React Navigation, Axios, EAS Build, GitHub Actions, MMKV,
            Keychain storage, Lottie, Figma.
          </p>
        </div>

        {/* CONCENT */}
        <div className="exp-card">
          <h3>React Native Developer – Concent Software Solutions LLC</h3>
          <p className="exp-period">Atlanta, GA | Oct 2023 – May 2025</p>
          <ul>
            <li>
              Developed an integrated in-store shopping experience that involved product
              browsing, cart management and order tracking.
            </li>
            <li>
              Developed and maintained scalable mobile applications for both Android and
              iOS.
            </li>
            <li>
              Ensured consistent UI/UX across Android and iOS using platform-specific
              styling techniques and components.
            </li>
            <li>
              Wrote native modules for Android and iOS to access APIs not available in
              React Native.
            </li>
            <li>
              Integrated Google Maps API so that the app could utilize location-based
              offers and provide a store locator.
            </li>
            <li>
              Worked with Firebase for analytics, push notifications, logins and
              authentication.
            </li>
            <li>
              Used Redux Toolkit for state management and carefully optimized where a
              React.memo and/or pure component was necessary to limit unneeded
              re-renders.
            </li>
            <li>
              Led a team of developers and mentored junior engineers to ensure
              high-quality and consistent code delivery.
            </li>
            <li>
              Designed modular component architecture to promote code reusability and
              reduce duplication in features.
            </li>
            <li>
              Integrated TypeScript throughout the app to enable safer refactoring and
              better developer tooling.
            </li>
            <li>
              Worked closely with the design team to implement pixel-perfect UIs and
              consistent cross-platform layouts.
            </li>
            <li>
              Implemented custom hooks and reusable utilities to abstract common logic
              and simplify components.
            </li>
            <li>
              Participated in stand-ups, sprints, and cross-functional collaboration
              with QA, design, and product managers.
            </li>
            <li>
              Set up EAS Build for CI/CD with Expo and streamlined build deployment for
              both iOS and Android apps.
            </li>
            <li>
              Wrote unit tests with Jest and React Native Testing Library to ensure
              component reliability and reduce bugs.
            </li>
            <li>
              Regularly profiled and optimized performance using Flipper and React
              DevTools.
            </li>
            <li>
              Supported migration of legacy components to newer patterns with Redux
              Toolkit and functional components.
            </li>
            <li>
              Championed best practices for Git workflow, pull request reviews, and
              onboarding documents.
            </li>
          </ul>
          <p className="tech">
            <strong>Environment:&nbsp;</strong>
            AWS, Android, iOS, Redux Toolkit, Crashlytics, TypeScript, React Native,
            Firebase Auth, Firebase Storage, Analytics, Node.js, Express.js, MongoDB,
            REST APIs, GitHub Actions, EAS Build, Fastlane, Jest, React Native Testing
            Library, Detox, React.memo, useCallback, useMemo.
          </p>
        </div>

        {/* ACCENTURE */}
        <div className="exp-card">
          <h3>Application Development Associate – Accenture Pvt Ltd</h3>
          <p className="exp-period">Bangalore, India | Aug 2021 – Feb 2023</p>
          <ul>
            <li>
              Built and deployed cross-platform mobile applications using React Native,
              delivering consistent performance across iOS and Android.
            </li>
            <li>
              Integrated RESTful APIs and optimized data handling with Redux to ensure a
              seamless user experience.
            </li>
            <li>
              Collaborated with UI/UX designers and backend teams to deliver
              pixel-perfect, responsive, and scalable app features.
            </li>
            <li>
              Implemented CI/CD pipelines for automated builds and deployments,
              improving release efficiency.
            </li>
            <li>
              Performed unit testing and debugging, ensuring app stability, performance,
              and security.
            </li>
            <li>
              Enhanced app performance by applying lazy loading, memoization, and
              optimized navigation flows, reducing load times by 30%.
            </li>
          </ul>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <h2>Contact</h2>
        <p>
          Email:{" "}
          <span className="highlight">
            kaveripakupreetham@gmail.com
          </span>
        </p>
        <p>
          Phone: <span className="highlight">+1 940-424-8777</span>
        </p>

        <div className="social-links">
          <a
            href="http://linkedin.com/in/preetham-kaveripakau"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Preetham0899"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </section>
    </div>
  );
}
