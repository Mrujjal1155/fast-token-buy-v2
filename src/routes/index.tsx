import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, Sparkles, Users, Coffee, MessageCircle, Shield, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Cozy Comfort Link — উষ্ণতা ও সংযোগের একটি আশ্রয়" },
      { name: "description", content: "Cozy Comfort Link এমন একটি প্ল্যাটফর্ম যেখানে আপনি বিশ্বস্ত মানুষের সাথে যুক্ত হয়ে মানসিক প্রশান্তি ও আন্তরিক সঙ্গ খুঁজে পাবেন।" },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-background/70 border-b border-border">
        <div className="mx-auto max-w-6xl flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-full bg-primary flex items-center justify-center">
              <Coffee className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg tracking-tight">Cozy Comfort Link</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition">ফিচার</a>
            <a href="#how" className="hover:text-foreground transition">কীভাবে কাজ করে</a>
            <Link to="/dashboard" className="hover:text-foreground transition">ড্যাশবোর্ড</Link>
          </nav>
          <Button asChild size="sm">
            <Link to="/dashboard">শুরু করুন</Link>
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 -left-20 h-72 w-72 rounded-full bg-accent/40 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        </div>
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground mb-6">
              <Sparkles className="h-3.5 w-3.5" />
              উষ্ণতার নতুন ঠিকানা
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-6">
              একটু কথা, একটু সঙ্গ —<br />
              <span className="text-primary">কোজি কম্ফোর্ট</span> এ।
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              নিঃসঙ্গতার দিনে, কঠিন রাতে, কিংবা শুধুই একটু আন্তরিক আড্ডার জন্য — বিশ্বস্ত মানুষের সাথে যুক্ত হোন এক নিরাপদ পরিবেশে।
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" className="gap-2">
                ফ্রিতে যোগ দিন <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline">
                আরও জানুন
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="h-8 w-8 rounded-full border-2 border-background bg-accent" />
                ))}
              </div>
              <span>১০,০০০+ মানুষ যুক্ত হয়েছেন</span>
            </div>
          </div>
          <div className="relative">
            <Card className="p-6 rotate-2 shadow-xl bg-card">
              <div className="flex items-start gap-3 mb-4">
                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Coffee className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">নাফিসা</p>
                  <p className="text-xs text-muted-foreground">এক কাপ চায়ের সঙ্গী খুঁজছি ☕</p>
                </div>
              </div>
              <p className="text-sm text-foreground/80">"আজ বৃষ্টির বিকেল, কেউ কি গল্প করবেন?"</p>
            </Card>
            <Card className="p-6 -rotate-3 shadow-xl bg-card mt-6 ml-12">
              <div className="flex items-start gap-3 mb-2">
                <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 text-accent-foreground" />
                </div>
                <div>
                  <p className="font-medium text-sm">রাহাত</p>
                  <p className="text-xs text-muted-foreground">নিঃশব্দ শোনার সঙ্গী</p>
                </div>
              </div>
              <p className="text-sm text-foreground/80">"মন খারাপ থাকলে নিঃসংকোচে বলুন।"</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">কেন Cozy Comfort Link?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">আমরা প্রযুক্তি দিয়ে মানুষকে কাছাকাছি আনি, দূরে ঠেলে দিই না।</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Shield, title: "নিরাপদ পরিবেশ", desc: "যাচাইকৃত ব্যবহারকারী ও মডারেশন — আপনার গোপনীয়তা সুরক্ষিত।" },
            { icon: Heart, title: "আন্তরিক সংযোগ", desc: "সমমনা মানুষের সাথে অর্থপূর্ণ কথোপকথন গড়ে তুলুন।" },
            { icon: Users, title: "সহায়ক কমিউনিটি", desc: "ছোট ছোট গ্রুপে যুক্ত হয়ে নিজের জায়গা খুঁজে নিন।" },
          ].map((f, i) => (
            <Card key={i} className="p-7 hover:shadow-lg transition bg-card border-border">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <f.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* How */}
      <section id="how" className="bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">তিন ধাপে শুরু করুন</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { n: "০১", t: "প্রোফাইল বানান", d: "নিজের পছন্দ ও আগ্রহ শেয়ার করুন।" },
              { n: "০২", t: "মানুষ খুঁজুন", d: "এমন কাউকে বেছে নিন যার সাথে সুর মেলে।" },
              { n: "০৩", t: "কথা বলুন", d: "চ্যাট, কল বা ভয়েস নোটে যুক্ত হোন।" },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl font-bold text-primary/30 mb-3">{s.n}</div>
                <h3 className="font-semibold text-xl mb-2">{s.t}</h3>
                <p className="text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="community" className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">আজই একটি নতুন বন্ধুত্ব শুরু হোক।</h2>
        <p className="text-lg text-muted-foreground mb-8">আপনার জন্য কেউ অপেক্ষা করছে — শুধু একটি "হ্যালো" এর দূরত্বে।</p>
        <Button size="lg" className="gap-2">
          ফ্রিতে অ্যাকাউন্ট খুলুন <ArrowRight className="h-4 w-4" />
        </Button>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Heart className="h-4 w-4 text-primary" fill="currentColor" />
            <span>© ২০২৬ Cozy Comfort Link</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">গোপনীয়তা</a>
            <a href="#" className="hover:text-foreground">শর্তাবলী</a>
            <a href="#" className="hover:text-foreground">যোগাযোগ</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
