import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="max-w-3xl text-center">

        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-600">
          Welcome to our company
        </p>

        <h1 className="text-5xl font-bold tracking-tight text-slate-900 md:text-7xl">
          Building Digital
          <span className="block text-blue-600">
            Experiences
          </span>
        </h1>

        <p className="mt-6 text-lg text-slate-600">
          We build modern websites and software solutions
          for growing businesses.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button
            size="lg"
            className="bg-blue-600 hover:bg-blue-700"
          >
            Get Started
            <ArrowRight />
          </Button>

          <Button variant="outline" size="lg">
            Our Services
          </Button>
        </div>

      </div>
    </main>
  );
}