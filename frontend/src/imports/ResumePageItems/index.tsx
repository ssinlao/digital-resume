import imgWindowsXpWallpaper1 from "./f69051396e6dc296760b5b4ca6af7a2c93b302e3.png";
import imgImage4 from "./88e06f1a6f7270eb950fbd89735644def2590ded.png";
import imgImage3 from "./b1aa51a4271baa233c6227af840329647c4ede85.png";
import imgImage7 from "./c1edd70b827c983d2611fee41c5fd8202dc57745.png";
import imgImage9 from "./d6f1c1ccbda3dbdc89097c7c98a348abbf79c09c.png";
import imgImage6 from "./49075ab81a9527d04c61899b0306f1cf09e9fb96.png";
import imgImage8 from "./f5a6152b5bd0bf19dd4fac9fae9ef191b6fea64f.png";
import imgCppLogo from "./12aee1270c219b9519c8681430ebff0bfe0b72ce.png";
import imgImage1 from "./631e18f03ac5f093bf61cbda1471d510d0677061.png";
import imgImage2 from "./69f514928b9d7dccd41dfe9253f674f59980b4d7.png";

function SweBubble() {
  return (
    <div className="absolute contents left-0 top-0" data-name="swe bubble">
      <div className="absolute bg-white border-5 border-black border-solid h-[105px] left-0 rounded-[60px] top-0 w-[337px]" />
      <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:SemiBold',sans-serif] leading-[normal] left-0 not-italic text-[48px] text-black top-0 whitespace-nowrap">SWE</p>
    </div>
  );
}

function DataAnalyticsBubble() {
  return (
    <div className="absolute contents left-0 top-0" data-name="data analytics bubble">
      <div className="absolute bg-white border-5 border-black border-solid h-[105px] left-0 rounded-[60px] top-0 w-[489px]" />
      <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:SemiBold',sans-serif] leading-[normal] left-0 not-italic text-[48px] text-black top-0 whitespace-nowrap">Data Analytics</p>
    </div>
  );
}

function UiUxBubble() {
  return (
    <div className="absolute contents left-0 top-0" data-name="ui ux bubble">
      <div className="absolute bg-white border-5 border-black border-solid h-[105px] left-0 rounded-[60px] top-0 w-[337px]" />
      <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:SemiBold',sans-serif] leading-[normal] left-0 not-italic text-[48px] text-black top-0 whitespace-nowrap">UI/UX</p>
    </div>
  );
}

function InterestDiagram() {
  return (
    <div className="absolute contents left-0 top-0" data-name="interest diagram">
      <SweBubble />
      <DataAnalyticsBubble />
      <UiUxBubble />
      <div className="absolute flex h-[130px] items-center justify-center left-0 top-0 w-0">
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[130px]">
            <div className="absolute inset-[-5px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 130 5">
                <line id="Line 2" stroke="var(--stroke-0, black)" strokeWidth="5" x2="130" y1="2.5" y2="2.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[135px] items-center justify-center left-0 top-0 w-0">
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[135px]">
            <div className="absolute inset-[-5px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 135 5">
                <line id="Line 3" stroke="var(--stroke-0, black)" strokeWidth="5" x2="135" y1="2.5" y2="2.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[35px] items-center relative shrink-0">
      <div className="relative shrink-0 size-[100px]" data-name="image 4">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
      </div>
      <div className="relative shrink-0 size-[100px]" data-name="image 3">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage3} />
      </div>
      <div className="relative shrink-0 size-[100px]" data-name="image 7">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage7} />
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[18px] items-start relative shrink-0 w-[605px]">
      <p className="[word-break:break-word] font-['IBM_Plex_Mono:SemiBold',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[48px] text-black w-[min-content]">Programming Languages</p>
      <Frame3 />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <div className="relative shrink-0 size-[100px]" data-name="image 9">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage9} />
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[18px] items-start relative shrink-0 w-[432px]">
      <p className="[word-break:break-word] font-['IBM_Plex_Mono:SemiBold',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[48px] text-black w-[min-content]">Cloud Computing</p>
      <Frame />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <div className="relative shrink-0 size-[100px]" data-name="image 6">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6} />
      </div>
      <div className="relative shrink-0 size-[100px]" data-name="image 8">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage8} />
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[18px] items-start relative shrink-0 w-[235px]">
      <p className="[word-break:break-word] font-['IBM_Plex_Mono:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[48px] text-black w-full">Software</p>
      <Frame5 />
    </div>
  );
}

function SkillsSection() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[30px] items-start left-0 top-0 w-[683px]" data-name="Skills section">
      <p className="[word-break:break-word] font-['IBM_Plex_Mono:Bold',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[#3d814f] text-[64px] text-shadow-[-4px_4px_0px_black] w-[min-content]">SKILLS</p>
      <Frame4 />
      <Frame2 />
      <Frame1 />
    </div>
  );
}

function Body() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[normal] not-italic relative shrink-0 text-[32px] text-black w-[1190px]" data-name="body">
      <p className="font-['IBM_Plex_Mono:SemiBold',sans-serif] relative shrink-0 w-full">Bachelor of Science in Computer Science and Data Science Minor</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] relative shrink-0 w-full">California State Polytechnic University, Pomona</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] relative shrink-0 w-full">GPA: 3.7/4.0</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] relative shrink-0 w-full">Awards: Magna Cum Laude, Dean’s List</p>
    </div>
  );
}

function SchoolInfo() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="school info">
      <div className="h-[166px] relative shrink-0 w-[135px]" data-name="cpp logo">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgCppLogo} />
      </div>
      <Body />
    </div>
  );
}

function EducationSection() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[30px] items-start left-0 top-0 w-[1363px]" data-name="Education Section">
      <p className="[word-break:break-word] font-['IBM_Plex_Mono:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#3d814f] text-[64px] text-shadow-[-4px_4px_0px_black] w-full">EDUCATION</p>
      <SchoolInfo />
    </div>
  );
}

function InterestsSection() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[30px] items-start left-0 not-italic top-0 w-[519px]" data-name="Interests Section">
      <p className="font-['IBM_Plex_Mono:Bold',sans-serif] leading-[normal] relative shrink-0 text-[#3d814f] text-[64px] text-shadow-[-4px_4px_0px_black] w-full">INTERESTS</p>
      <ul className="block font-['IBM_Plex_Mono:Regular',sans-serif] h-[248px] leading-[0] list-disc relative shrink-0 text-[48px] text-black w-full">
        <li className="mb-0 ms-[72px]">
          <span className="leading-[normal]">UI/UX</span>
        </li>
        <li className="mb-0 ms-[72px]">
          <span className="leading-[normal]">Coding</span>
        </li>
        <li className="mb-0 ms-[72px]">
          <span className="leading-[normal]">Machine Learning</span>
        </li>
        <li className="ms-[72px]">
          <span className="leading-[normal]">Video Editing</span>
        </li>
      </ul>
    </div>
  );
}

function GitHub() {
  return (
    <div className="content-stretch flex gap-[23px] items-center relative shrink-0" data-name="GitHub">
      <div className="relative shrink-0 size-[80px]" data-name="image 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
      <a className="[word-break:break-word] block font-['IBM_Plex_Mono:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[32px] text-black whitespace-nowrap" href="https://github.com/ssinlao" target="_blank">
        <p className="[text-underline-position:from-font] cursor-pointer decoration-from-font decoration-solid leading-[normal] underline">GitHub - ssinlao</p>
      </a>
    </div>
  );
}

function LinkedIn() {
  return (
    <div className="content-stretch flex gap-[23px] items-center relative shrink-0 w-full" data-name="LinkedIn">
      <div className="relative shrink-0 size-[80px]" data-name="image 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
      </div>
      <a className="[word-break:break-word] block font-['IBM_Plex_Mono:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[32px] text-black whitespace-nowrap" href="https://www.linkedin.com/in/stella-sinlao" target="_blank">
        <p className="[text-underline-position:from-font] cursor-pointer decoration-from-font decoration-solid leading-[normal] underline">LinkedIn - Stella Sinlao</p>
      </a>
    </div>
  );
}

function Socials() {
  return (
    <div className="content-stretch flex flex-col gap-[25px] items-start relative shrink-0 w-full" data-name="Socials">
      <GitHub />
      <LinkedIn />
    </div>
  );
}

function SocialsSection() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[30px] items-start left-0 top-0 w-[564px]" data-name="Socials Section">
      <p className="[word-break:break-word] font-['IBM_Plex_Mono:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#3d814f] text-[64px] text-shadow-[-4px_4px_0px_black] w-full">SOCIALS</p>
      <Socials />
    </div>
  );
}

function WindowIcons() {
  return (
    <div className="col-1 h-[30px] ml-[28px] mt-[26px] relative row-1 w-[112px]" data-name="window icons">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 112 30">
        <g id="window icons">
          <circle cx="15" cy="15" fill="var(--fill-0, #FF0000)" id="Ellipse 1" r="15" />
          <circle cx="56" cy="15" fill="var(--fill-0, #FFEA00)" id="Ellipse 2" r="15" />
          <circle cx="97" cy="15" fill="var(--fill-0, #2BFF00)" id="Ellipse 3" r="15" />
        </g>
      </svg>
    </div>
  );
}

function Header() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="header">
      <div className="bg-white border-10 border-[#21512e] border-solid col-1 h-[81.645px] ml-0 mt-0 relative rounded-tl-[30px] rounded-tr-[30px] row-1 w-[1023px]" />
      <WindowIcons />
    </div>
  );
}

function Info() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[20px] items-start leading-[normal] not-italic relative shrink-0 text-white w-[908px]" data-name="info">
      <p className="font-['IBM_Plex_Mono:Bold',sans-serif] min-w-full relative shrink-0 text-[96px] w-[min-content]">STELLA SINLAO</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] min-w-full relative shrink-0 text-[36px] w-[min-content]">sinlaos.403@gmail.com</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] min-w-full relative shrink-0 text-[36px] w-[min-content]">Beaumont, CA, USA</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] h-[285px] relative shrink-0 text-[36px] w-[880px]">Early career Software Engineer and UI/UX Designer with 3+ years of experience building end-to-end software. Special interest in graphic design, data visualizations, and human-computer interaction!</p>
    </div>
  );
}

function WindowSection() {
  return (
    <div className="absolute bg-[#43674d] content-stretch drop-shadow-[-12px_12px_2.5px_rgba(0,0,0,0.37)] flex flex-col gap-[20px] h-[722px] items-center left-0 pb-[56px] rounded-[30px] top-0 w-[1023px]" data-name="window section">
      <div aria-hidden className="absolute border-10 border-[#21512e] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Header />
      <Info />
    </div>
  );
}

export default function ResumePageItems() {
  return (
    <div className="contents relative size-full" data-name="resume page items">
      <div className="absolute h-[2523px] left-0 top-0 w-[4036px]" data-name="windows xp wallpaper 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgWindowsXpWallpaper1} />
      </div>
      <div className="absolute bg-white border-10 border-[#21512e] border-solid h-[2320px] left-0 shadow-[-12px_12px_0px_0px_rgba(0,0,0,0.37)] top-0 w-[1683px]" />
      <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:SemiBold',sans-serif] leading-[normal] left-0 not-italic text-[#a8a8a8] text-[48px] top-0 whitespace-nowrap">END</p>
      <p className="[word-break:break-word] absolute font-['IBM_Plex_Mono:Bold',sans-serif] leading-[normal] left-0 not-italic text-[#3d814f] text-[64px] text-shadow-[-4px_4px_0px_black] top-0 whitespace-nowrap">DIGITAL RESUME</p>
      <div className="absolute h-0 left-0 top-0 w-[1683px]">
        <div className="absolute inset-[-10px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1683 10">
            <line id="Line 1" stroke="var(--stroke-0, #21512E)" strokeWidth="10" x2="1683" y1="5" y2="5" />
          </svg>
        </div>
      </div>
      <div className="absolute h-0 left-0 top-0 w-[1663px]">
        <div className="absolute inset-[-10px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1663 10">
            <line id="Line 4" stroke="var(--stroke-0, #A8A8A8)" strokeDasharray="20 20" strokeWidth="10" x2="1663" y1="5" y2="5" />
          </svg>
        </div>
      </div>
      <InterestDiagram />
      <SkillsSection />
      <EducationSection />
      <InterestsSection />
      <SocialsSection />
      <WindowSection />
    </div>
  );
}