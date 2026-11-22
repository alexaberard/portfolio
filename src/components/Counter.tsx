import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Counter({ initial = 0 }: { initial?: number }) {
  const [count, setCount] = useState(initial);

  return (
    <div className="flex items-center gap-4 rounded-xl border bg-card p-6 text-card-foreground">
      <Button variant="outline" size="icon" onClick={() => setCount((c) => c - 1)}>
        -
      </Button>
      <p className="min-w-24 text-center text-2xl tabular-nums">Count: {count}</p>
      <Button variant="outline" size="icon" onClick={() => setCount((c) => c + 1)}>
        +
      </Button>
    </div>
  );
}
