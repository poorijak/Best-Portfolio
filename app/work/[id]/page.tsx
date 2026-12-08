import { notFound } from "next/navigation";
import { works, worksById } from "@/feature/components/work/data/works";
import WorkDetail from "@/feature/components/work/work-detail";

export function generateStaticParams() {
  return works.map(({ id }) => ({ id }));
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const work = Object.hasOwn(worksById, id) ? worksById[id] : undefined;
  if (!work) notFound();
  const index = works.findIndex((item) => item.id === id);
  return (
    <WorkDetail
      key={id}
      work={work}
      previous={works[(index - 1 + works.length) % works.length]}
      next={works[(index + 1) % works.length]}
    />
  );
}
