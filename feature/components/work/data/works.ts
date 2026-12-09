export interface Work {
  id: string;
  name: string;
  category: string;
  mainImage: string;
  mainImageSize: [width: number, height: number];
  alt: string;
  selected: boolean;
  recommendation?: boolean;
  link?: string;
  otherImage?: { src: string; width: number; height: number }[];
  description: string;
}

export const works: Work[] = [
  {
    id: "gpf",
    name: "Gpf Daily Challenge | Government Pension Fund (GPF)",
    category: "FRONTEND | INTERNSHIP",
    link: "https://www.gpf.or.th/thai2019/7News/main.php?page=8&id=2019&group=1&menu=news&lang=th",
    mainImage: "/works/gpf/gpf-mainImage.webp",
    mainImageSize: [6000, 4500],
    otherImage: [
      { src: "/works/gpf/gpf-1.png", width: 820, height: 1778 },
      { src: "/works/gpf/gpf-2.png", width: 820, height: 1778 },
      { src: "/works/gpf/gpf-3.png", width: 820, height: 1778 },
      { src: "/works/gpf/gpf-4.png", width: 820, height: 1778 },
    ],
    alt: "GPF Daily Challenge",
    selected: false,
    description: `Developed a gamified web application for GPF using <b>NextJs</b>, <b>Tailwind CSS</b>, and <b>HeroUI</b>.
Structured the application with reusable components.
Integrated <b>REST APIs</b> to display and update player data.`,
  },
  {
    id: "borrow-cmm",
    name: "Borrow Equiment/Lab CMM",
    category: "FULLSTACK",
    mainImage: "/works/borrow-cmm/borrow-cmm-mainImage.webp",
    mainImageSize: [3000, 2000],
    otherImage: [
      { src: "/works/borrow-cmm/borrow-cmm-1.webp", width: 4800, height: 2520 },
      { src: "/works/borrow-cmm/borrow-cmm-2.png", width: 1910, height: 926 },
      { src: "/works/borrow-cmm/borrow-cmm-3.png", width: 1894, height: 923 },
      { src: "/works/borrow-cmm/borrow-cmm-4.webp", width: 3680, height: 2760 },
    ],
    alt: "Borrow Equiment/Lab CMM",
    recommendation: true,
    selected: true,
    link: "https://borrow-web-dev.bbxst-hub.dev/",
    description: `Built an equipment borrowing and laboratory booking platform using <b>NextJS</b>, <b>NestJS</b>, and <b>PostgreSQL</b>. 
    Used <b>Redis</b> caching for frequently accessed equipment, category, course, and user data to reduce repeated database queries. 
    Used <b>BullMQ</b> to process background jobs, including document processing, without blocking API requests. 
    Used <b>Socket.IO</b> to push request, equipment, and document updates to users in real time. 
    Developed a RAG chatbot using <b>Jina embeddings</b> to retrieve relevant information from equipment documents and manuals, and <b>DeepSeek</b> to generate responses grounded in the retrieved content. \n`,
  },
  {
    id: "moody",
    name: "Moody",
    category: "MOBILE DEVELOP",
    mainImage: "/works/moody/moody-mainImage.webp",
    mainImageSize: [4320, 5400],
    link: "https://github.com/poorijak/Moody",
    alt: "Moody",
    selected: true,
    description: `Built Moody, a mobile mood-tracking app using <b>Flutter</b> and <b>Dart</b> that lets users log one mood per day and review their emotional history.
Used <b>Hive</b> to store mood entries locally by date, allowing users to access their history offline.
Built a weekly mood overview and a monthly calendar using <b>TableCalendar</b>, with color-coded icons to make past entries easy to scan.
Implemented a shake-to-open shortcut using accelerometer data from <b>sensors_plus</b> for quick access to the mood entry screen.
Used <b>GetX</b> for state management and navigation, and <b>SharedPreferences</b> to remember when users completed onboarding.`,
  },

  {
    id: "mookrann",
    name: "Moo Krann",
    category: "FRONTEND",
    mainImage: "/works/mookrann/mookrann-mainImage.webp",
    mainImageSize: [6000, 4500],
    link: "https://moo-kran.vercel.app/",
    selected: true,
    alt: "Moo Krann",
    description: `Built an interactive Songkran web experience using <b>Next.js</b>, <b>TypeScript</b>, and <b>Tailwind CSS</b>, allowing users to take part in a virtual Buddha bathing ceremony and submit blessings.
Implemented a multi-step form with <b>React Hook Form</b> and <b>Zod</b>, and stored submissions in <b>Google Sheets</b> through <b>Next.js Server Actions</b>.
Used <b>GSAP</b> to animate scene transitions and card reveals, and <b>html2canvas-pro</b> to export collectible cards as PNG images.
Aggregated submissions by province and built a leaderboard with a nationwide top-three podium, regional maps, and ranked lists.`,
  },
  {
    id: "way-n-go",
    name: "WayNGo",
    category: "UX / UI DESIGN",
    mainImage: "/works/way-n-go/way-n-go-mainImage.webp",
    mainImageSize: [6000, 4500],
    alt: "WayNGo",
    link: "https://www.figma.com/design/n0aGuMB2DpDBuQfpwI7YU3/WaynGO-Present?node-id=0-1&t=PhDxaPEyxOCm4oq2-1",
    description: "",
    selected: true,
  },
  {
    id: "grow-meow",
    name: "Grow Meow",
    category: "UX / UI DESIGN",
    mainImage: "/works/grow-meow/grow-meow-mainImage.webp",
    mainImageSize: [1500, 1125],
    selected: true,
    alt: "Grow Meow",
    link: "https://www.figma.com/design/k6anYEb9BfBMSWZtXKTAYB/GrowMeow-Present?t=PhDxaPEyxOCm4oq2-1",
    description: `Participated in a UX/UI design competition organized by the Bangkok ACM SIGCHI Chapter, focused on increasing OTOP product sales for local communities
Designed a concept application to support the Huathale community, transforming water hyacinth into value-added products targeting the youth market
Created a product showcase featuring multiple water hyacinth–based items and a customization feature for woven baskets based on customer preferences
Focused on UX/UI design to enhance product value, strengthen community identity, and expand market opportunities
Received the Creative Award for the application “GrowMeow”, designed using <b>Figma</b> to support community sales and learning in Nakhon Ratchasima`,
  },
  {
    id: "live-mate",
    name: "Live mate",
    category: "UX / UI DESIGN",
    mainImage: "/works/live-mate/live-mate-mainImage.webp",
    link: "https://www.figma.com/design/peZ2XIJHlnVeRcsqjzz6wY/LiveMate-Present?t=PhDxaPEyxOCm4oq2-1",
    mainImageSize: [1508, 1133],
    alt: "Live mate",
    selected: false,
    description: "",
  },
  {
    id: "vex",
    name: "Vex E-Commerce",
    category: "FULLSTACK",
    mainImage: "/works/vex/vex-mainImage.webp",
    mainImageSize: [3680, 2760],
    link: "https://github.com/poorijak/Vex-E-commerce",
    alt: "Vex E-Commerce",
    selected: true,
    description: `Developed a streetwear e-commerce website with an end-to-end (E2E) development process
Designed the website from low-fidelity wireframes to high-fidelity designs
Built both customer and admin systems using <b>ASP.NET Core MVC</b>
Styled the application using <b>Tailwind CSS</b> for a clean and responsive UI
Used <b>Catbox</b> as an object cloud storage service for media assets
Deployed the application on <b>Microsoft Azure</b>`,
  },
  {
    id: "donezo",
    name: "Donezo Todo Management",
    category: "FULLSTACK",
    mainImage: "/works/donezo/donezo-mainImage.webp",
    mainImageSize: [3420, 1916],
    alt: "Donezo Todo Management",
    link: "https://donez0.vercel.app/",
    selected: false,
    description: `Developed Donezo, a full-stack todo web application
Implemented features to add and delete tasks
Built login and registration using social providers such as <b>Google</b> and <b>GitHub</b> with <b>Better Auth</b>
Developed the application using <b>Next.js</b> and <b>Hono.js</b>
Used <b>PostgreSQL</b> for data storage
Deployed the application on <b>Vercel</b> with <b>NeonDB</b> as the cloud database`,
  },
  {
    id: "cmm",
    name: "Portfolio Application Ui",
    category: "UX / UI DESIGN",
    mainImage: "/works/cmm/cmm-mainImage.webp",
    mainImageSize: [720, 540],
    alt: "Portfolio Application Ui",
    selected: false,
    description: "",
  },
  {
    id: "mex",
    name: "Movie Explorer",
    category: "FRONTEND",
    mainImage: "/works/mex/mex-mainImage.webp",
    mainImageSize: [4500, 3000],
    alt: "Movie Explorer",
    selected: false,
    link: "https://github.com/poorijak/Vex-E-commerce",
    description: `Developed a movie search web application using <b>Next.js</b>
Designed the UI with <b>Framer</b> and implemented interactive animations using <b>Framer Motion</b>
Fetched and displayed movie data from the <b>IMDb API</b>
Focused on creating a smooth and engaging interactive web experience`,
  },
  {
    id: "muchmedia",
    name: "MuchMedia",
    category: "FRONTEND",
    mainImage: "/works/muchmedia/muchmedia-mainImage.webp",
    mainImageSize: [6000, 4500],
    alt: "MuchMedia",
    link: "https://much-media.vercel.app/",
    selected: false,
    description: `Developed the MechMedia website, a multimedia platform built with <b>Next.js</b>, as a team-based second-year final project
Designed the UI/UX and developed the navbar and Our Team sections
Implemented interactive web animations using <b>Framer Motion</b>`,
  },
  {
    id: "wire-plus",
    name: "Wire+",
    category: "UX / UI DESIGN",
    mainImage: "/works/wire-plus/wire-plus-mainImage.webp",
    mainImageSize: [1500, 1125],
    alt: "Wire+",
    selected: false,
    description: `Participated in a UX/UI design competition organized by the Bangkok ACM SIGCHI Chapter, focused on accessible design for users with disabilities
Designed a concept application that helps seniors find companions for outdoor activities, including a ride request feature
Focused on color blindness accessibility, adapting the app’s color scheme to support different types of color vision deficiency
Applied inclusive design principles to ensure the interface is usable and clear for both disabled and non-disabled users`,
  },
];

export const worksById: Record<string, Work> = Object.fromEntries(
  works.map((work) => [work.id, work]),
);
