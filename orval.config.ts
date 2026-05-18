import { booksData, quotes, dailyTips, timeline } from "@/data/content";
import { Navbar } from "@/components/navbar";
import { CartDrawer } from "@/components/cart-drawer";
import { CheckoutDialog } from "@/components/checkout-dialog";
import { JoiningGuide } from "@/components/joining-guide";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Shield, ChevronRight, Award, Star, Target, ArrowRight, ArrowDown } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/contexts/CartContext";

export default function Home() {
  const { dispatch } = useCart();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedBookCheckout, setSelectedBookCheckout] = useState<any>(null);

  const categories = ["All", ...Array.from(new Set(booksData.map(b => b.category)))];
  const filteredBooks = activeCategory === "All" ? booksData : booksData.filter(b => b.category === activeCategory);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent successfully. We will get back to you soon.");
    (e.target as HTMLFormElement).reset();
  };

  const getBookImage = (category: string) => {
    const map: Record<string, string> = {
      "NDA": "/images/book-nda.png",
      "CDS": "/images/book-cds.png",
      "SSB": "/images/book-ssb.png",
      "AFCAT": "/images/book-afcat.png",
      "GK": "/images/book-gk.png",
      "Math": "/images/book-math.png",
    };
    return map[category] || "/images/book-nda.png";
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground font-sans">
      <Navbar />
      <CartDrawer />
      <CheckoutDialog 
        open={!!selectedBookCheckout} 
        onOpenChange={(open) => !open && setSelectedBookCheckout(null)}
        items={selectedBookCheckout ? [{ ...selectedBookCheckout, quantity: 1 }] : []}
        total={selectedBookCheckout?.price || 0}
      />

      {/* Hero Section */}
      <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero.png" 
            alt="Indian Army saluting silhouette at sunrise" 
            className="w-full h-full object-cover object-center opacity-80 dark:opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background"></div>
        </div>
        
        <div className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Badge variant="outline" className="mb-6 border-primary/50 text-primary uppercase tracking-[0.2em] py-1 px-4 text-xs font-semibold bg-background/50 backdrop-blur-sm">
              Service Before Self
            </Badge>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground mb-6 leading-[1.1] tracking-tight">
              My Defence <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Dream</span>
            </h1>
            <p className="text-xl md:text-2xl text-foreground/80 max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
              Journey to the Indian Army. A chronicle of passion, preparation, and the pursuit of the olive green uniform.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="text-base h-12 px-8 uppercase tracking-widest font-semibold" onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}>
                Read My Story
              </Button>
              <Button size="lg" variant="outline" className="text-base h-12 px-8 uppercase tracking-widest font-semibold border-primary/30 hover:bg-primary/5" onClick={() => document.getElementById("bookstore")?.scrollIntoView({ behavior: "smooth" })}>
                Preparation Store
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown className="w-6 h-6 text-primary/70" />
        </motion.div>
      </section>

      {/* Quote Marquee Divider */}
      <div className="bg-primary text-primary-foreground py-4 overflow-hidden flex border-y-2 border-secondary/30">
        <div className="whitespace-nowrap flex animate-[marquee_20s_linear_infinite]">
          {[...quotes, ...quotes].map((quote, i) => (
            <span key={i} className="mx-8 font-serif font-medium text-lg flex items-center gap-4">
              <Star className="w-4 h-4 text-secondary" />
              "{quote.text}" — <span className="text-secondary/90 text-sm tracking-widest uppercase">{quote.author}</span>
            </span>
          ))}
        </div>
      </div>

      {/* About Me Section */}
      <section id="about" className="py-24 relative bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-2xl"
            >
              <img src="/images/about-ambient.png" alt="Marching boots on parade ground" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white/90 font-serif italic text-lg border-l-2 border-secondary pl-4">
                  "They call me the upcoming army girl. It's a title I intend to earn."
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="h-0.5 w-12 bg-secondary"></div>
                <span className="text-primary font-bold uppercase tracking-widest text-sm">About Me</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-foreground">
                Born into the <span className="text-primary">Cantonment</span>.
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  I'm currently in my 2nd year of BSc. I joined college to honor my parents' wishes, ensuring I have a solid educational foundation. But my real goal? It has always been the Indian Army.
                </p>
                <p>
                  Growing up in an army environment—my father serves in the Indian Army—I was surrounded by the discipline, the honor, and the unspoken weight of the uniform. Relatives affectionately nicknamed me the "upcoming army girl," and I've spent my life preparing to live up to that expectation.
                </p>
                <p>
                  I want to serve the nation. I want to support people, be kind-hearted yet respected, and be mentally and physically strong. The olive green isn't just a career choice; it's the only life I can imagine.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6 mt-10">
                <div className="border-l-2 border-primary/30 pl-4">
                  <h4 className="text-3xl font-serif font-bold text-foreground mb-1">01</h4>
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Current Status</p>
                  <p className="font-semibold mt-1">BSc 2nd Year</p>
                </div>
                <div className="border-l-2 border-secondary/50 pl-4">
                  <h4 className="text-3xl font-serif font-bold text-foreground mb-1">Target</h4>
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Commission</p>
                  <p className="font-semibold mt-1">Indian Army Officer</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Defence Section */}
      <section id="why-defence" className="py-24 bg-muted/30 border-y border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-foreground">The Core Values</h2>
            <p className="text-lg text-muted-foreground">What draws me to the Armed Forces isn't just the prestige, but the uncompromising values it instills.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Honor & Integrity", desc: "Doing the right thing even when no one is watching. The foundation of an officer.", icon: Shield },
              { title: "Discipline", desc: "The bridge between goals and accomplishment. A way of life, not just a set of rules.", icon: Target },
              { title: "Service to Nation", desc: "Placing the safety, honor, and welfare of the country first, always and every time.", icon: Award },
            ].map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-card p-8 rounded-xl border border-border/50 shadow-sm hover:shadow-md hover:border-primary/30 transition-all group"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors text-primary">
                  <value.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Joining Guide */}
      <JoiningGuide />

      {/* Preparation Store */}
      <section id="bookstore" className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-0.5 w-12 bg-secondary"></div>
                <span className="text-primary font-bold uppercase tracking-widest text-sm">Arsenal</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">Preparation Store</h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl">Recommended study materials to crack the toughest defence exams.</p>
            </div>
            <div className="flex flex-wrap gap-2 justify-end">
              {categories.map(cat => (
                <Button 
                  key={cat}
                  variant={activeCategory === cat ? "default" : "outline"}
                  size="sm"
                  className={activeCategory === cat ? "bg-primary" : "border-primary/20"}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredBooks.map((book) => (
              <Card key={book.id} className="overflow-hidden flex flex-col group border-border/60 hover:border-primary/40 transition-colors shadow-sm hover:shadow-md">
                <div className="relative aspect-[3/4] bg-muted overflow-hidden">
                  <img 
                    src={getBookImage(book.category)} 
                    alt={book.title}
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4">
                    <h3 className="text-white font-serif font-bold text-lg leading-tight line-clamp-3">{book.title}</h3>
                    <p className="text-white/80 text-sm mt-1">{book.author}</p>
                  </div>
                  <Badge className="absolute top-3 right-3 bg-secondary text-secondary-foreground uppercase tracking-wider font-bold">
                    {book.category}
                  </Badge>
                </div>
                <CardContent className="p-5 flex flex-col flex-1">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-2xl font-bold text-primary">₹{book.price}</span>
                    <div className="flex items-center text-secondary font-medium text-sm">
                      <Star className="w-4 h-4 fill-current mr-1" />
                      {book.rating}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-6 flex-1">
                    {book.description}
                  </p>
                  <div className="grid grid-cols-2 gap-2 mt-auto">
                    <Button 
                      variant="outline" 
                      className="w-full text-xs font-semibold uppercase tracking-wider border-primary/30 hover:bg-primary/5"
                      onClick={() => {
                        dispatch({ type: "ADD_ITEM", payload: book });
                        toast.success(`Added to kit: ${book.title}`);
                      }}
                    >
                      Add to Kit
                    </Button>
                    <Button 
                      className="w-full text-xs font-semibold uppercase tracking-wider bg-primary hover:bg-primary/90"
                      onClick={() => setSelectedBookCheckout(book)}
                    >
                      Buy Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="preparation" className="py-24 bg-muted/30 border-y border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-foreground">The Selection Process</h2>
            <p className="text-lg text-muted-foreground">The journey from a civilian to an officer is rigorous. Here is the path we must walk.</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative border-l-2 border-primary/30 ml-4 md:ml-1/2 space-y-12 pb-8">
              {timeline.map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="relative pl-8 md:pl-0 md:w-1/2 md:even:ml-auto md:odd:pr-12 md:even:pl-12"
                >
                  {/* Marker */}
                  <div className="absolute left-[-9px] md:left-auto md:right-[-9px] md:even:left-[-9px] top-1 w-4 h-4 rounded-full bg-primary ring-4 ring-background z-10" />
                  
                  <div className="bg-card p-6 rounded-xl border border-border/50 shadow-sm md:text-right md:even:text-left">
                    <Badge variant="outline" className="mb-3 border-secondary text-secondary-foreground font-bold">{step.duration}</Badge>
                    <h3 className="text-xl font-serif font-bold mb-2">{step.stage}</h3>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Daily Tips / Motivation */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-12">Aspirant's Daily Briefing</h2>
          
          <div className="max-w-4xl mx-auto">
            <Carousel opts={{ align: "start", loop: true }} className="w-full">
              <CarouselContent className="-ml-2 md:-ml-4">
                {dailyTips.map((tip, i) => (
                  <CarouselItem key={i} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/2">
                    <div className="bg-primary-foreground/10 border border-primary-foreground/20 p-8 rounded-xl h-full backdrop-blur-sm">
                      <tip.icon className="w-10 h-10 text-secondary mb-6" />
                      <h3 className="text-xl font-serif font-bold mb-3">{tip.title}</h3>
                      <p className="text-primary-foreground/80 leading-relaxed">{tip.content}</p>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex justify-center gap-4 mt-8">
                <CarouselPrevious className="position-static transform-none bg-primary-foreground/10 text-primary-foreground border-primary-foreground/20 hover:bg-primary-foreground hover:text-primary" />
                <CarouselNext className="position-static transform-none bg-primary-foreground/10 text-primary-foreground border-primary-foreground/20 hover:bg-primary-foreground hover:text-primary" />
              </div>
            </Carousel>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-0.5 w-12 bg-secondary"></div>
                <span className="text-primary font-bold uppercase tracking-widest text-sm">Join Forces</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-foreground">Connect with Fellow Aspirants</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Whether you need advice on preparation, books, or just a motivational push, reach out. We are stronger together.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                    <Shield className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold">General Queries</h4>
                    <p className="text-muted-foreground text-sm">aspirants@defence-dream.in</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                    <Target className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold">Mentorship Support</h4>
                    <p className="text-muted-foreground text-sm">+91 98765 43210</p>
                  </div>
                </div>
              </div>
            </div>
            
            <Card className="border-border/50 shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-serif font-bold mb-6">Send a Dispatch</h3>
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" required placeholder="Rank / Name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" required placeholder="contact@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" required placeholder="Your message here..." className="min-h-[120px]" />
                  </div>
                  <Button type="submit" className="w-full uppercase tracking-widest font-bold h-12 mt-2">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-16 border-t-[8px] border-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-12 text-center md:text-left">
            <div>
              <div className="flex items-center justify-center md:justify-start gap-2 mb-6">
                <Shield className="w-6 h-6 text-secondary" />
                <span className="font-serif font-bold text-2xl tracking-tight">My Defence Dream</span>
              </div>
              <p className="text-background/70 max-w-sm mx-auto md:mx-0 text-sm leading-relaxed">
                Dedicated to the relentless pursuit of wearing the olive green. Built for aspirants, by an aspirant.
              </p>
            </div>
            <div className="flex flex-col items-center md:items-start">
              <h4 className="font-bold uppercase tracking-widest mb-6 text-secondary">Quick Links</h4>
              <div className="space-y-3 flex flex-col items-center md:items-start">
                {["About", "Why Defence", "Preparation", "Book Store"].map(link => (
                  <button 
                    key={link} 
                    onClick={() => document.getElementById(link.toLowerCase().replace(" ", ""))?.scrollIntoView({ behavior: "smooth" })}
                    className="text-background/70 hover:text-white transition-colors text-sm"
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold uppercase tracking-widest mb-6 text-secondary">The Creed</h4>
              <blockquote className="font-serif italic text-background/80 text-lg border-l-2 border-primary/50 pl-4 text-left">
                "Safety, honor and welfare of your country come first, always and every time."
              </blockquote>
              <p className="text-xs text-background/50 mt-2 text-left ml-4">— Chetwode Motto</p>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-background/10 text-center flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/50">
            <p>© {new Date().getFullYear()} My Defence Dream. All rights reserved.</p>
            <p>Designed with pride in India.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
