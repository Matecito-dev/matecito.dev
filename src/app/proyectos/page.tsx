import { Showcase } from "@/components/Showcase";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = pageMetadata("/proyectos");

export default function Page() {
  return (
    <>
      <JsonLd path="/proyectos" />
      <Showcase />
    </>
  );
}
