import { Widget1 } from "@/app/components/widgets/widget1";
import { Widget2 } from "@/app/components/widgets/widget2";

export default function Home() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center p-3 gap-4 flex-wrap">
      <div className="flex flex-col items-center">
        <p className="text-gray-500 mb-3 font-mono text-sm hidden">Widget 1 (Default)</p>
        <Widget1 />
      </div>

      <div className="flex flex-col items-center">
        <p className="text-gray-500 mb-3 font-mono text-sm hidden">Widget 2 (Active States)</p>
        <Widget2 />
      </div>
    </main>
  );
}