import { StudioPage } from "./StudioPage";

export const dynamic = "force-static";
export const metadata = {
  title: "Studio — Bertrand Rose",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <StudioPage />;
}
