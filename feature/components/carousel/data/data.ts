export interface WorkCarouselProps {
  type: "xl" | "lg" | "md" | "vertical";
  path: string;
  showPreview: boolean;
}

export const workCarousel: WorkCarouselProps[] = [
  {
    type: "lg",
    path: "/works/cmm/cmm-mainImage.webp",
    showPreview: true,
  },
  {
    type: "md",
    path: "/works/donezo/donezo-mainImage.webp",
    showPreview: false,
  },
  {
    type: "xl",
    path: "/works/grow-meow/grow-meow-mainImage.webp",
    showPreview: false,
  },
  {
    type: "vertical",
    path: "/works/live-mate/live-mate-mainImage.webp",
    showPreview: true,
  },
  {
    type: "lg",
    path: "/works/mex/mex-mainImage.webp",
    showPreview: true,
  },
  {
    type: "md",
    path: "/works/muchmedia/muchmedia-mainImage.webp",
    showPreview: true,
  },
  {
    type: "xl",
    path: "/works/vex/vex-mainImage.webp",
    showPreview: true,
  },
  {
    type: "vertical",
    path: "/works/way-n-go/way-n-go-mainImage.webp",
    showPreview: true,
  },
  {
    type: "lg",
    path: "/works/wire-plus/wire-plus-mainImage.webp",
    showPreview: false,
  },
];
