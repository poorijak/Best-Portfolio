import { worksById, type Work } from "@/feature/components/work/data/works";

export interface ImageConfig {
  position: string;
  size: string;
  aspectRatio: "aspect-video" | "aspect-square" | "aspect-[3/4]";
  layers?: "z-0" | "z-10";
}

interface WorksDetails extends Work {
  image: ImageConfig;
}

export interface TimelineEntry {
  id: string;
  year: string;
  work: WorksDetails[];
}

export const Timeline_entries: TimelineEntry[] = [
  {
    id: "entry-2026",
    year: "2026",
    work: [
      {
        ...worksById["moody"],
        image: {
          position: "top-10 -left-5 md:top-10 md:left-20",
          size: "md:w-[400px] w-[200px]",
          aspectRatio: "aspect-video",
        },
      },
      {
        ...worksById["borrow-cmm"],
        image: {
          position: "top-50 left-1/2 md:left-8/12",
          size: "w-[200px] md:w-[400px]",
          aspectRatio: "aspect-video",
          layers: "z-0",
        },
      },
      {
        ...worksById["mookrann"],
        image: {
          position: "top-[60%] left-10 md:top-1/2 md:left-90",
          size: "w-32 h-48 md:w-50 md:h-80",
          aspectRatio: "aspect-[3/4]",
          layers: "z-10",
        },
      },
    ],
  },
  {
    id: "entry-2025",
    year: "2025",
    work: [
      {
        ...worksById["way-n-go"],
        image: {
          position: "top-11/12 -left-5 md:top-2/12 md:left-100",
          size: "w-40 h-32 md:w-60 md:h-60",
          aspectRatio: "aspect-[3/4]",
          layers: "z-0",
        },
      },
      {
        ...worksById["grow-meow"],
        image: {
          position: "top-10/12 -right-5 md:left-7/12",
          size: "w-40 h-32 md:w-70 md:h-60",
          aspectRatio: "aspect-[3/4]",
          layers: "z-10",
        },
      },
      {
        ...worksById["live-mate"],
        image: {
          position: "top-1/2 right-0 md:right-0",
          size: "w-[150px] md:w-[340px]",
          layers: "z-10",
          aspectRatio: "aspect-video",
        },
      },
      {
        ...worksById["vex"],
        image: {
          position: "top-6/12 left-0 md:left-0",
          size: "w-30 h-32 md:w-60 md:h-70",
          aspectRatio: "aspect-[3/4]",
          layers: "z-0",
        },
      },
      {
        ...worksById["donezo"],
        image: {
          position: "top-45 -right-5 md:top-0 md:right-10",
          size: "w-[150px] md:w-[450px]",
          layers: "z-10",
          aspectRatio: "aspect-video",
        },
      },
      {
        ...worksById["cmm"],
        image: {
          position: "top-10 -left-5 md:top-12/12 md:right-8/12",
          size: "w-[150px] md:w-[268px]",
          layers: "z-0",
          aspectRatio: "aspect-video",
        },
      },
    ],
  },
  {
    id: "entry-2024",
    year: "2024",
    work: [
      {
        ...worksById["mex"],
        image: {
          position: "top-5/12 md:top-9/12 left-0 md:left-0",
          size: "w-40 h-32 md:w-50 md:h-60",
          aspectRatio: "aspect-[3/4]",
          layers: "z-0",
        },
      },
      {
        ...worksById["muchmedia"],
        image: {
          position: "top-9/12 right-0 md:right-10",
          size: "w-[150px] md:w-[400px]",
          aspectRatio: "aspect-video",
        },
      },
      {
        ...worksById["wire-plus"],
        image: {
          position: "top-50 right-0 md:top-50 md:right-0",
          size: "w-[150px] md:w-[350px]",
          aspectRatio: "aspect-video",
        },
      },
    ],
  },
];

export const getThreeYearRecentLabel = () =>
  Timeline_entries.slice(0, 3).map((entry) => entry.year);
export const getThreeYearRecentEntries = () => Timeline_entries.slice(0, 3);

export const getFullTimelineLabel = () =>
  Timeline_entries.map((entry) => entry.year);
export const getFullTimelineEntries = () => Timeline_entries;
