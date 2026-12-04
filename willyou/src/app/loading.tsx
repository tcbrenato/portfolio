import { Spinner } from "@/components/ui/Spinner";

export default function Loading() {
  return (
    <div className="flex flex-1 items-center justify-center py-32">
      <Spinner label="Un instant…" />
    </div>
  );
}
