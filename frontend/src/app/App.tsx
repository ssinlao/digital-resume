import imgBg from "../imports/ResumePageItems/f69051396e6dc296760b5b4ca6af7a2c93b302e3.png";
import imgPython from "../imports/ResumePageItems/88e06f1a6f7270eb950fbd89735644def2590ded.png";
import imgJs from "../imports/ResumePageItems/b1aa51a4271baa233c6227af840329647c4ede85.png";
import imgLang3 from "../imports/ResumePageItems/c1edd70b827c983d2611fee41c5fd8202dc57745.png";
import imgCloud from "../imports/ResumePageItems/d6f1c1ccbda3dbdc89097c7c98a348abbf79c09c.png";
import imgSoftware1 from "../imports/ResumePageItems/49075ab81a9527d04c61899b0306f1cf09e9fb96.png";
import imgSoftware2 from "../imports/ResumePageItems/f5a6152b5bd0bf19dd4fac9fae9ef191b6fea64f.png";
import imgCppLogo from "../imports/ResumePageItems/12aee1270c219b9519c8681430ebff0bfe0b72ce.png";
import imgGitHub from "../imports/ResumePageItems/631e18f03ac5f093bf61cbda1471d510d0677061.png";
import imgLinkedIn from "../imports/ResumePageItems/69f514928b9d7dccd41dfe9253f674f59980b4d7.png";

const GREEN = "#3d814f";
const DARK_GREEN = "#21512e";
const WIN_GREEN = "#43674d";

function SectionHeader({ children }: { children: string }) {
  return (
    <h2
      className="font-bold not-italic leading-none"
      style={{
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: "clamp(28px, 4vw, 48px)",
        color: GREEN,
        textShadow: "-3px 3px 0px black",
      }}
    >
      {children}
    </h2>
  );
}

function WindowIcons() {
  return (
    <div className="flex items-center gap-3 px-6 py-5">
      <div className="w-5 h-5 rounded-full bg-red-500" />
      <div className="w-5 h-5 rounded-full bg-yellow-400" />
      <div className="w-5 h-5 rounded-full bg-green-400" />
    </div>
  );
}

function HeroWindow() {
  return (
    <div
      className="rounded-3xl flex flex-col overflow-hidden"
      style={{
        background: WIN_GREEN,
        border: `8px solid ${DARK_GREEN}`,
        boxShadow: "-10px 10px 2px rgba(0,0,0,0.37)",
        position: "relative",
        top: "100px",
        left: "50px",
      }}
    >
      {/* Title bar */}
      <div
        className="shrink-0"
        style={{ background: "white", borderBottom: `6px solid ${DARK_GREEN}` }}
      >
        <WindowIcons />
      </div>
      {/* Content */}
      <div className="px-6 py-5 flex flex-col gap-3">
        <h1
          className="font-bold text-white leading-none"
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: "clamp(22px, 3.5vw, 44px)",
          }}
        >
          STELLA SINLAO
        </h1>
        <p
          className="text-white"
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: "clamp(11px, 1.4vw, 16px)",
          }}
        >
          sinlaos.403@gmail.com
        </p>
        <p
          className="text-white"
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: "clamp(11px, 1.4vw, 16px)",
          }}
        >
          Beaumont, CA, USA
        </p>
        <p
          className="text-white leading-relaxed"
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: "clamp(10px, 1.2vw, 14px)",
            maxWidth: "400px",
          }}
        >
          Early career Software Engineer and UI/UX Designer with 3+ years of
          experience building end-to-end software. Special interest in graphic
          design, data visualizations, and human-computer interaction!
        </p>
      </div>
    </div>
  );
}

function SocialsSection() {
  return (
    <div className="flex flex-col gap-5">
      <SectionHeader>SOCIALS</SectionHeader>
      <div className="flex flex-col gap-4">
        <a
          href="https://github.com/ssinlao"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-4"
        >
          <img
            src={imgGitHub}
            alt="GitHub"
            className="w-14 h-14 object-contain"
          />
          <span
            className="underline"
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "clamp(13px, 1.6vw, 22px)",
            }}
          >
            GitHub - ssinlao
          </span>
        </a>
        <a
          href="https://www.linkedin.com/in/stella-sinlao"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-4"
        >
          <img
            src={imgLinkedIn}
            alt="LinkedIn"
            className="w-14 h-14 object-contain"
          />
          <span
            className="underline"
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "clamp(13px, 1.6vw, 22px)",
            }}
          >
            LinkedIn - Stella Sinlao
          </span>
        </a>
      </div>
    </div>
  );
}

function InterestsSection() {
  const items = ["UI/UX", "Coding", "Machine Learning", "Video Editing"];
  return (
    <div className="flex flex-col gap-5">
      <SectionHeader>INTERESTS</SectionHeader>
      <ul
        className="list-disc pl-8 flex flex-col gap-1"
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: "clamp(14px, 2vw, 28px)",
        }}
      >
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function EducationSection() {
  return (
    <div className="flex flex-col gap-5">
      <SectionHeader>EDUCATION</SectionHeader>
      <div className="flex items-start gap-6">
        <img
          src={imgCppLogo}
          alt="Cal Poly Pomona"
          className="w-20 h-24 object-contain shrink-0"
        />
        <div
          className="flex flex-col gap-1"
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: "clamp(13px, 1.5vw, 20px)",
          }}
        >
          <p className="font-semibold leading-snug">
            Bachelor of Science in Computer Science and Data Science Minor
          </p>
          <p>California State Polytechnic University, Pomona</p>
          <p>GPA: 3.7/4.0</p>
          <p>Awards: Magna Cum Laude, Dean{"'"}s List</p>
        </div>
      </div>
    </div>
  );
}

function SkillIcon({ src, alt }: { src: string; alt: string }) {
  return (
    <img src={src} alt={alt} className="w-16 h-16 object-contain" />
  );
}

function SkillsSection() {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeader>SKILLS</SectionHeader>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <p
            className="font-semibold"
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "clamp(14px, 2vw, 28px)",
            }}
          >
            Programming Languages
          </p>
          <div className="flex gap-5 flex-wrap">
            <SkillIcon src={imgPython} alt="Python" />
            <SkillIcon src={imgJs} alt="JavaScript" />
            <SkillIcon src={imgLang3} alt="Language" />
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <p
            className="font-semibold"
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "clamp(14px, 2vw, 28px)",
            }}
          >
            Cloud Computing
          </p>
          <div className="flex gap-5 flex-wrap">
            <SkillIcon src={imgCloud} alt="Cloud" />
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <p
            className="font-semibold"
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "clamp(14px, 2vw, 28px)",
            }}
          >
            Software
          </p>
          <div className="flex gap-5 flex-wrap">
            <SkillIcon src={imgSoftware1} alt="Software" />
            <SkillIcon src={imgSoftware2} alt="Software" />
          </div>
        </div>
      </div>
    </div>
  );
}

function InterestBubble({ label, wide }: { label: string; wide?: boolean }) {
  return (
    <div
      className="flex items-center justify-center px-8"
      style={{
        border: "4px solid black",
        borderRadius: "60px",
        height: "64px",
        minWidth: wide ? "280px" : "180px",
        background: "white",
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: "clamp(16px, 2.5vw, 32px)",
        fontWeight: 600,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </div>
  );
}

function InterestDiagram() {
  const bubbles = ["SWE", "Data Analytics", "UI/UX"];
  const itemHeight = 72;
  const totalHeight = bubbles.length * itemHeight + (bubbles.length - 1) * 16;
  const branchY = [itemHeight / 2, itemHeight + 16 + itemHeight / 2, itemHeight * 2 + 32 + itemHeight / 2];

  return (
    <div className="relative flex items-center" style={{ minHeight: totalHeight }}>
      {/* SVG: vertical spine + horizontal branches */}
      <svg
        width="60"
        height={totalHeight}
        viewBox={`0 0 60 ${totalHeight}`}
        fill="none"
        className="shrink-0"
      >
        {/* Vertical spine */}
        <line
          x1="4" y1={branchY[0]}
          x2="4" y2={branchY[branchY.length - 1]}
          stroke="black" strokeWidth="4"
        />
        {/* Horizontal branches */}
        {branchY.map((y, i) => (
          <line key={i} x1="4" y1={y} x2="56" y2={y} stroke="black" strokeWidth="4" />
        ))}
      </svg>

      {/* Bubbles */}
      <div className="flex flex-col gap-4">
        {bubbles.map((label) => (
          <InterestBubble key={label} label={label} />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div
      className="min-h-screen w-full flex items-start justify-center py-12 px-4"
      style={{
        backgroundImage: `url(${imgBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Outer wrapper — positions paper + floating window together */}
      <div className="relative w-full max-w-4xl">
        {/* Floating hero window — top right, overlapping paper edge */}
        <div className="absolute z-10" style={{ top: "2rem", right: "-1.5rem" }}>
          <HeroWindow />
        </div>

        {/* Resume paper */}
        <div
          className="w-full flex flex-col gap-0 overflow-visible"
          style={{
            background: "white",
            border: `8px solid ${DARK_GREEN}`,
            boxShadow: "-10px 10px 0px 0px rgba(0,0,0,0.37)",
          }}
        >
          {/* Paper header */}
          <div className="px-8 pt-8 pb-4 flex flex-col gap-2">
            <p
              className="font-bold leading-none"
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: "clamp(18px, 3vw, 36px)",
                color: GREEN,
                textShadow: "-2px 2px 0px black",
                textAlign: "center",
              }}
            >
              DIGITAL RESUME
            </p>
            {/* Solid green line */}
            <div
              style={{
                height: "10px",
                background: DARK_GREEN,
                width: "100%",
                position: "absolute",
                left: "0",
                right: "0",
                top: "85px",
              }}
            />
            </div>

          <div className="px-8 pb-10 flex flex-col gap-10" style={{ paddingTop: "1.5rem" }}>
            {/* Stacked sections + diagram side by side */}
          <div className="flex flex-col md:flex-row gap-10">
            <div className="flex flex-col gap-10 flex-1">
              <SocialsSection />
              <EducationSection />
              <InterestsSection />
              <SkillsSection />
            </div>
            <div className="flex items-center justify-center md:justify-start md:pt-4">
              <InterestDiagram />
            </div>
          </div>

          {/* Dashed gray line + END */}
          <div
            style={{
              borderTop: "6px dashed #a8a8a8",
              marginTop: "1rem",
            }}
          />
          <p
            className="text-center"
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "clamp(14px, 2vw, 28px)",
              color: "#a8a8a8",
              fontWeight: 600,
            }}
          >
            END
          </p>
          </div>
        </div>
      </div>
    </div>
  );
}
