import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Brain,
  Code,
  GraduationCap,
  Layers,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Code,
    title: "Hands-on Projects",
    desc: "Build real-world applications as you learn",
  },
  {
    icon: Brain,
    title: "Expert Instructors",
    desc: "Learn from industry professionals",
  },
  {
    icon: Layers,
    title: "Structured Curriculum",
    desc: "From fundamentals to advanced concepts",
  },
  {
    icon: Zap,
    title: "Lifetime Access",
    desc: "Learn at your own pace, forever",
  },
];
export default function Landing() {
  return (
    <div className='min-h-screen flex flex-col justify-center bg-gray-50'>
      {/* Hero */}
      <section className='flex flex-col items-center text-center w-full py-44'>
        <div className='w-300'>
          <div className='flex flex-col items-center space-y-5'>
            <div className='bg-primary w-fit rounded-2xl p-4 shadow-lg'>
              <GraduationCap size={65} className='text-primary-foreground' />
            </div>
            <h1 className='text-6xl font-semibold'>Master Code.</h1>
            <h1 className='text-6xl font-semibold bg-linear-to-r from-primary to-[#1F90BB] bg-clip-text text-transparent'>
              Build the Future.
            </h1>
            <p className='text-muted-foreground text-lg max-w-2xl '>
              Industry-leading courses in MERN, Next.js, AI/ML, Web Development,
              and DSA. Join 80,000+ learners building their tech careers.
            </p>
            <div className='flex gap-4'>
              <Button size={"lg"}>
                Explore Course <ArrowRight />
              </Button>
              <Button
                variant={"outline"}
                size={"lg"}
                className='hover:bg-[#1F90BB] bg-transparent text-black hover:text-white'
              >
                Get Started Free
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className='bg-card/50 py-20 '>
        <div className='max-w-6xl mx-auto text-center'>
          <h1 className='text-3xl font-semibold mb-10'>Why CodeAcademy?</h1>
          <div className='grid gap-6 grid-cols-2 lg:grid-cols-4'>
            {features.map((f, i) => (
              <div
                key={i}
                className='rounded-xl border border-border bg-card p-6 text-center transition-shadow hover:shadow-(--shadow-card)'
              >
                <div className='mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10'>
                  <f.icon className='h-6 w-6 text-primary' />
                </div>
                <h3 className='mb-2 font-display text-lg font-semibold text-card-foreground'>
                  {f.title}
                </h3>
                <p className='text-sm text-muted-foreground'>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
