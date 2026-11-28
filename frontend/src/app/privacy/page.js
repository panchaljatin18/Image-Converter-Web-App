import PrivacyHeader from "@/sections/PrivacyPage/PrivacyHeader";
import PrivacyContent from "@/sections/PrivacyPage/PrivacyContent";
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  title: "Privacy Policy | ConvertGalaxy",
  description: "Read ConvertGalaxy's privacy policy. Understand how we handle your data — standard image processing happens entirely in your browser and images are never uploaded to our servers.",
  canonicalPath: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div style={{ paddingTop: "80px" }}>
      <PrivacyHeader />
      <PrivacyContent />
    </div>
  );
}
