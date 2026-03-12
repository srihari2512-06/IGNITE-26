import { DemoOne } from "@/components/ui/demo";

export const metadata = {
  title: "Component Demo",
};

export default function DemoPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <DemoOne />
    </div>
  );
}
