import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Heart,
  MessageCircle,
  Users,
  Coffee,
  Bell,
  Calendar,
  Sparkles,
  ArrowLeft,
} from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
  head: () => ({
    meta: [
      { title: "ড্যাশবোর্ড — Cozy Comfort Link" },
      {
        name: "description",
        content:
          "আপনার সংযোগ, বার্তা ও কমিউনিটি কার্যকলাপের সংক্ষিপ্ত স্ট্যাটাস এক নজরে দেখুন।",
      },
    ],
  }),
});

const stats = [
  {
    icon: MessageCircle,
    label: "নতুন বার্তা",
    value: "১২",
    hint: "আজ পর্যন্ত",
  },
  {
    icon: Users,
    label: "সক্রিয় সংযোগ",
    value: "২৪",
    hint: "এই সপ্তাহে",
  },
  {
    icon: Heart,
    label: "প্রিয় মুহূর্ত",
    value: "৭",
    hint: "সংরক্ষিত",
  },
  {
    icon: Calendar,
    label: "আসন্ন আড্ডা",
    value: "৩",
    hint: "পরবর্তী ৭ দিনে",
  },
] as const;

const recentActivity = [
  { name: "নাফিসা", action: "আপনাকে একটি বার্তা পাঠিয়েছেন", time: "৫ মিনিট আগে" },
  { name: "রাহাত", action: "আপনার পোস্টে প্রতিক্রিয়া দিয়েছেন", time: "১ ঘণ্টা আগে" },
  { name: "তানিয়া", action: "নতুন সংযোগ অনুরোধ পাঠিয়েছেন", time: "৩ ঘণ্টা আগে" },
  { name: "ইমরান", action: "একটি গ্রুপ আড্ডায় আমন্ত্রণ জানিয়েছেন", time: "গতকাল" },
];

function Dashboard() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-background/70 border-b border-border">
        <div className="mx-auto max-w-6xl flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-full bg-primary flex items-center justify-center">
              <Coffee className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg tracking-tight">
              Cozy Comfort Link
            </span>
          </div>
          <Button asChild variant="ghost" size="sm" className="gap-2">
            <Link to="/">
              <ArrowLeft className="h-4 w-4" /> হোম
            </Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        {/* Greeting */}
        <section className="mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            স্বাগতম
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
            শুভ দিন, বন্ধু!
          </h1>
          <p className="text-muted-foreground">
            এক নজরে দেখে নিন আপনার সংযোগ ও কার্যকলাপের সংক্ষিপ্ত বিবরণ।
          </p>
        </section>

        {/* Stats grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((s) => (
            <Card key={s.label} className="p-5 bg-card border-border">
              <div className="flex items-center justify-between mb-3">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <s.icon className="h-5 w-5 text-primary" />
                </div>
                <span className="text-xs text-muted-foreground">{s.hint}</span>
              </div>
              <div className="text-3xl font-bold mb-1">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </Card>
          ))}
        </section>

        {/* Two-column lower section */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent activity */}
          <Card className="lg:col-span-2 p-6 bg-card border-border">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-primary" />
                <h2 className="font-semibold text-lg">সাম্প্রতিক কার্যকলাপ</h2>
              </div>
              <Button variant="ghost" size="sm">
                সব দেখুন
              </Button>
            </div>
            <ul className="space-y-4">
              {recentActivity.map((a, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0"
                >
                  <div className="h-9 w-9 rounded-full bg-accent flex items-center justify-center text-sm font-medium text-accent-foreground">
                    {a.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">
                      <span className="font-medium">{a.name}</span>{" "}
                      <span className="text-muted-foreground">{a.action}</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {a.time}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Card>

          {/* Profile / quick actions */}
          <Card className="p-6 bg-card border-border">
            <div className="flex flex-col items-center text-center mb-6">
              <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center mb-3">
                <Coffee className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold">আপনার প্রোফাইল</h3>
              <p className="text-xs text-muted-foreground mt-1">
                স্ট্যাটাস: সক্রিয়
              </p>
            </div>
            <div className="space-y-2">
              <Button className="w-full justify-start gap-2" variant="outline">
                <MessageCircle className="h-4 w-4" /> নতুন আড্ডা শুরু করুন
              </Button>
              <Button className="w-full justify-start gap-2" variant="outline">
                <Users className="h-4 w-4" /> নতুন মানুষ খুঁজুন
              </Button>
              <Button className="w-full justify-start gap-2" variant="outline">
                <Heart className="h-4 w-4" /> প্রিয় তালিকা
              </Button>
            </div>
          </Card>
        </section>
      </main>
    </div>
  );
}
