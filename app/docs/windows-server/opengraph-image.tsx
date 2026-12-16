import { OG_CONTENT_TYPE, OG_SIZE, renderDocOg } from "@/lib/docOg";

export const alt = "Easy DevOps docs — How Easy DevOps runs on Windows Server";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderDocOg({
    section: "Operations",
    title: "How Easy DevOps runs on Windows Server",
    path: "/docs/windows-server",
  });
}
