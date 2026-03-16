import { Navbar } from "@/components/navbar";
import { PortalCard } from "@/components/portal-card";
import { Button } from "@/components/ui/button";
import {
  UserCircle,
  MessageCircle,
  Bot,
  Music,
  ArrowRight,
  Heart,
  Shield,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const portals = [
    {
      title: "Expert Connect",
      description:
        "Book appointments with certified therapists and mental health professionals",
      icon: <UserCircle className="w-8 h-8 text-primary" />,
      href: "/expert",
      gradient: "from-primary/10 to-primary/5",
    },
    {
      title: "Peer Connect",
      description:
        "Connect anonymously with peers who understand what you're going through",
      icon: <MessageCircle className="w-8 h-8 text-primary" />,
      href: "/peer-connect",
      gradient: "from-secondary to-secondary/50",
    },
    {
      title: "Blackbox",
      description:
        "Your gateway to anonymous therapy. No name, no face. Just support.",
      icon: <Bot className="w-8 h-8 text-primary" />,
      href: "/blackbox",
      gradient: "from-accent/20 to-accent/5",
    },
    {
      title: "Self Help Tools",
      description:
        "Guided meditations, calming sounds, and exercises for your wellbeing",
      icon: <Music className="w-8 h-8 text-primary" />,
      href: "/sound-therapy",
      gradient: "from-muted to-secondary/30",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white border-b-4 border-black">
        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              A Safe Space Beyond{" "}
              <span className="text-primary">Society&apos;s Judgement</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
              Your journey to mental wellness starts here. Connect with experts,
              peers, or explore at your own pace. Complete anonymity guaranteed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:-translate-y-1 hover:neo-shadow-sm text-white font-black uppercase text-lg h-14"
              >
                <Link href="/expert">
                  Start Your Journey
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-secondary text-black font-black uppercase border-neo hover:-translate-y-1 hover:neo-shadow-sm text-lg h-14"
              >
                <Link href="/sound-therapy">Explore Self Help Tools</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards Section */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="text-center mb-12 bg-white border-neo neo-shadow p-6 inline-block max-w-2xl mx-auto flex flex-col items-center">
          <h2 className="text-2xl md:text-3xl font-black uppercase text-foreground mb-4">
            How Can We Help You Today?
          </h2>
          <p className="text-foreground font-bold border-t-2 border-black pt-4 mt-2 max-w-xl mx-auto">
            Choose the support that feels right for you. Every path leads to
            healing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {portals.map((portal) => (
            <PortalCard key={portal.title} {...portal} />
          ))}
        </div>
      </section>

      {/* Blackbox Portal Highlight */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="bg-black text-white border-neo neo-shadow p-8 md:p-12 relative overflow-hidden">
          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 bg-white text-black border-2 border-black px-4 py-2 text-sm font-black uppercase mb-6 neo-shadow-sm">
              <Shield className="w-4 h-4" />
              100% Anonymous
            </div>
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4 text-white">
              The Blackbox Portal
            </h2>
            <p className="text-lg text-gray-300 font-bold mb-6 leading-relaxed border-t-2 border-gray-700 pt-4">
              Your gateway to anonymous therapy. No name, no face. Just pure,
              judgement-free support when you need it most. Connect with another
              anonymous soul and find peace.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-white hover:bg-gray-200 text-black border-2 border-black neo-shadow-sm hover:-translate-y-1 hover:neo-shadow"
            >
              <Link href="/blackbox">
                Enter Blackbox
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Ready to Begin Section */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="text-center space-y-6 bg-secondary border-neo neo-shadow p-8 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black uppercase text-black">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-black font-bold border-t-2 border-black pt-4 max-w-xl mx-auto">
            Take the first step towards a healthier mind. We&apos;re here to
            support you every step of the way.
          </p>
          <div className="flex flex-wrap justify-center gap-8 pt-6">
            <div className="flex items-center gap-2 text-black font-black uppercase bg-white border-neo px-4 py-2 neo-shadow-sm">
              <Heart className="w-5 h-5 text-primary" />
              <span>24/7 Support</span>
            </div>
            <div className="flex items-center gap-2 text-black font-black uppercase bg-white border-neo px-4 py-2 neo-shadow-sm">
              <Shield className="w-5 h-5 text-primary" />
              <span>Complete Privacy</span>
            </div>
            <div className="flex items-center gap-2 text-black font-black uppercase bg-white border-neo px-4 py-2 neo-shadow-sm">
              <Sparkles className="w-5 h-5 text-primary" />
              <span>Certified Experts</span>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="container mx-auto px-4 py-12 md:py-16 border-t-4 border-black bg-white">
        <div className="text-center mb-8">
          <h3 className="text-lg font-black uppercase text-foreground border-2 border-black inline-block px-4 py-1 bg-secondary neo-shadow-sm">
            Our Partners
          </h3>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          <span className="text-xl font-black uppercase text-foreground bg-accent px-4 py-2 border-neo neo-shadow-sm">
            University of Delhi
          </span>
          <span className="text-xl font-black uppercase text-foreground bg-primary text-white px-4 py-2 border-neo neo-shadow-sm">
            NIMHANS
          </span>
          <span className="text-xl font-black uppercase text-foreground bg-secondary px-4 py-2 border-neo neo-shadow-sm">
            iCall
          </span>
          <span className="text-xl font-black uppercase text-foreground bg-white px-4 py-2 border-neo neo-shadow-sm">
            Vandrevala Foundation
          </span>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-4 border-black bg-primary text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 bg-white px-4 py-2 border-neo neo-shadow-sm">
              <span className="text-2xl font-black uppercase text-black">Eternia</span>
            </div>
            <div className="flex items-center gap-6 text-sm font-black uppercase">
              <Link
                href="/about"
                className="hover:underline transition-all hover:-translate-y-1 block"
              >
                About
              </Link>
              <Link
                href="/privacy"
                className="hover:underline transition-all hover:-translate-y-1 block"
              >
                Privacy
              </Link>
              <Link
                href="/contact"
                className="hover:underline transition-all hover:-translate-y-1 block"
              >
                Contact
              </Link>
            </div>
            <p className="text-sm font-bold bg-black text-white px-4 py-2 border-2 border-white">
              Your privacy is our priority
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
