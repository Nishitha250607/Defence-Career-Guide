import { motion } from "framer-motion";
import { entryRoutes, processTimelineSteps, roadmapMonths, officialLinks, olqs, ssbStages } from "@/data/joining-guide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, ChevronRight, Shield, Award, CheckCircle2, Activity, BookOpen, Target, HeartPulse } from "lucide-react";

export function JoiningGuide() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const SectionHeader = ({ title, eyebrow }: { title: string, eyebrow: string }) => (
    <div className="mb-10">
      <div className="flex items-center gap-3 mb-3">
        <div className="h-0.5 w-12 bg-secondary"></div>
        <span className="text-secondary font-bold uppercase tracking-widest text-xs md:text-sm">{eyebrow}</span>
      </div>
      <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground">{title}</h3>
    </div>
  );

  return (
    <section id="joining-guide" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/4 pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <Badge variant="outline" className="mb-6 border-secondary text-secondary font-bold px-4 py-1 tracking-widest uppercase">
            The Ultimate Path
          </Badge>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 text-foreground">
            Complete Step-by-Step Guide to Join the Indian Army
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            From checking your eligibility to putting on the uniform. Everything you need to know about the entry routes, selection process, and preparation strategy.
          </p>
        </div>

        <div className="space-y-32">
          {/* 1. Eligibility Check */}
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
            <SectionHeader eyebrow="Phase 01" title="Eligibility & Standards" />
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-border/60 shadow-sm">
                <CardHeader className="bg-muted/30 border-b border-border/50 pb-4">
                  <CardTitle className="font-serif text-2xl flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" /> Officer Entries
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div className="grid grid-cols-3 gap-2 text-sm border-b border-border/50 pb-2 font-semibold">
                    <div>Entry</div>
                    <div>Age Limit</div>
                    <div>Qualification</div>
                  </div>
                  {entryRoutes.filter(r => !['agniveer'].includes(r.id)).slice(0, 4).map(route => (
                    <div key={route.id} className="grid grid-cols-3 gap-2 text-sm border-b border-border/20 pb-2">
                      <div className="font-medium text-primary">{route.name.split(' ')[0]}</div>
                      <div className="text-muted-foreground">{route.age}</div>
                      <div className="text-muted-foreground line-clamp-2" title={route.qualification}>{route.qualification}</div>
                    </div>
                  ))}
                  <div className="pt-2">
                    <p className="text-xs text-muted-foreground italic">* Nationality: Must be a citizen of India, subject of Nepal, or person of Indian origin who migrated with intention to permanently settle.</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-border/60 shadow-sm">
                <CardHeader className="bg-muted/30 border-b border-border/50 pb-4">
                  <CardTitle className="font-serif text-2xl flex items-center gap-2">
                    <Target className="w-5 h-5 text-secondary" /> General Standards
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <div>
                    <h4 className="font-bold mb-2 flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Physical Fitness</h4>
                    <p className="text-sm text-muted-foreground">Minimum height usually 157.5 cm for males (varies by region). Weight must be proportionate to height and age. Excellent physical and mental health required.</p>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2 flex items-center gap-2"><HeartPulse className="w-4 h-4 text-primary" /> Medical Standards</h4>
                    <p className="text-sm text-muted-foreground">No history of mental breakdown, no active diseases, no flat foot, knock knees, or color blindness. Vision standards strict (6/6 in better eye for certain branches).</p>
                  </div>
                  <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
                    <h4 className="font-bold text-primary mb-1">Officer vs Soldier</h4>
                    <p className="text-sm text-muted-foreground">Officers command and lead troops (NDA, CDS, etc.). Soldiers (Agniveers) form the core fighting force. Both paths demand extreme dedication.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>

          {/* 2. Entry Routes */}
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
            <SectionHeader eyebrow="Phase 02" title="Detailed Entry Routes" />
            <Card className="border-border/60 shadow-sm overflow-hidden">
              <Accordion type="single" collapsible className="w-full">
                {entryRoutes.map((route, i) => (
                  <AccordionItem value={route.id} key={route.id} className={i === entryRoutes.length - 1 ? "border-b-0" : ""}>
                    <AccordionTrigger className="px-6 py-4 hover:bg-muted/30 hover:no-underline transition-all">
                      <div className="flex items-center gap-4 text-left">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                          {i + 1}
                        </div>
                        <span className="font-serif text-xl font-bold">{route.name}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6 pt-2">
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 bg-muted/20 p-6 rounded-xl border border-border/50">
                        <div className="space-y-1">
                          <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Who Can Apply</span>
                          <p className="font-medium">{route.whoCanApply}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Qualification</span>
                          <p className="font-medium text-sm">{route.qualification}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Age Limit</span>
                          <p className="font-medium">{route.age}</p>
                        </div>
                        <div className="space-y-1 lg:col-span-2">
                          <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Selection Process & Exam</span>
                          <p className="font-medium text-sm">{route.selectionProcess}</p>
                          <p className="text-sm text-muted-foreground mt-1">{route.examPattern}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Academy & Growth</span>
                          <p className="font-medium text-sm">{route.academy}</p>
                          <p className="text-sm text-muted-foreground mt-1">{route.growth}</p>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Card>
          </motion.div>

          {/* 3. Process Timeline */}
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
            <SectionHeader eyebrow="Phase 03" title="The Journey Timeline" />
            <div className="relative pt-10 pb-10">
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/10 via-secondary/50 to-primary/10 -translate-x-1/2 hidden md:block"></div>
              <div className="space-y-8 md:space-y-0">
                {processTimelineSteps.map((step, i) => (
                  <motion.div 
                    key={i} 
                    variants={itemVariants}
                    className={`relative flex flex-col md:flex-row items-center ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                  >
                    <div className="md:w-1/2 flex justify-center md:justify-start px-4 md:px-12 w-full mb-4 md:mb-0">
                      <div className={`w-full md:w-auto bg-card border ${i === processTimelineSteps.length - 1 ? 'border-secondary bg-secondary/5' : 'border-border/60'} p-4 md:p-6 rounded-xl shadow-sm text-center ${i % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                        <span className="text-secondary font-bold text-sm tracking-widest uppercase mb-1 block">Step {i + 1}</span>
                        <h4 className="font-serif font-bold text-xl">{step}</h4>
                      </div>
                    </div>
                    <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-background border-4 border-primary z-10 -translate-x-1/2 flex items-center justify-center">
                      {i === processTimelineSteps.length - 1 ? (
                        <Award className="w-4 h-4 text-secondary fill-secondary" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-primary" />
                      )}
                    </div>
                    <div className="md:w-1/2 hidden md:block"></div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 4 & 5. Prep Guides */}
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
            <SectionHeader eyebrow="Phase 04" title="Preparation & SSB Strategy" />
            <Tabs defaultValue="written" className="w-full">
              <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 mb-8 h-auto">
                <TabsTrigger value="written" className="py-3 text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Written Exam</TabsTrigger>
                <TabsTrigger value="ssb" className="py-3 text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">SSB Interview</TabsTrigger>
                <TabsTrigger value="medical" className="py-3 text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Medical & Fitness</TabsTrigger>
              </TabsList>
              
              <TabsContent value="written" className="focus-visible:outline-none">
                <Card className="border-border/60">
                  <CardContent className="pt-6 grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-2xl font-serif font-bold mb-4 flex items-center gap-2"><BookOpen className="w-6 h-6 text-primary" /> Study Strategy</h4>
                      <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                          <span className="text-muted-foreground"><strong className="text-foreground">Syllabus Mapping:</strong> Break down the UPSC/AFCAT syllabus. Focus heavily on Math formulas and English grammar rules.</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                          <span className="text-muted-foreground"><strong className="text-foreground">Daily Current Affairs:</strong> Dedicate 45 mins daily to news. Focus on defence updates, international relations, and national policies.</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                          <span className="text-muted-foreground"><strong className="text-foreground">Mock Tests:</strong> Attempt at least 1 mock test per week. Analyze mistakes strictly. Time management is crucial.</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                          <span className="text-muted-foreground"><strong className="text-foreground">Previous Year Papers:</strong> Solve the last 10 years of question papers to understand question patterns and difficulty.</span>
                        </li>
                      </ul>
                      <div className="mt-8">
                        <Button onClick={() => document.getElementById("bookstore")?.scrollIntoView({ behavior: "smooth" })} className="uppercase tracking-widest font-bold">
                          Browse the Prep Store
                        </Button>
                      </div>
                    </div>
                    <div className="bg-muted/30 p-6 rounded-xl border border-border/50">
                      <h4 className="font-serif font-bold text-xl mb-4">Sample Daily Routine</h4>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between border-b border-border/50 pb-2">
                          <span className="font-bold text-primary">05:00 - 06:30</span>
                          <span className="text-muted-foreground">Physical Fitness Routine</span>
                        </div>
                        <div className="flex justify-between border-b border-border/50 pb-2">
                          <span className="font-bold text-primary">07:30 - 10:30</span>
                          <span className="text-muted-foreground">Core Subject 1 (Math/Science)</span>
                        </div>
                        <div className="flex justify-between border-b border-border/50 pb-2">
                          <span className="font-bold text-primary">11:00 - 13:00</span>
                          <span className="text-muted-foreground">English / Vocabulary</span>
                        </div>
                        <div className="flex justify-between border-b border-border/50 pb-2">
                          <span className="font-bold text-primary">15:00 - 17:00</span>
                          <span className="text-muted-foreground">Core Subject 2 (GK/History)</span>
                        </div>
                        <div className="flex justify-between border-b border-border/50 pb-2">
                          <span className="font-bold text-primary">18:00 - 19:00</span>
                          <span className="text-muted-foreground">Current Affairs / News</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-bold text-primary">20:00 - 22:00</span>
                          <span className="text-muted-foreground">Revision & Mock Practice</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="ssb" className="focus-visible:outline-none">
                <Card className="border-border/60">
                  <CardContent className="pt-6 space-y-8">
                    <div>
                      <h4 className="text-2xl font-serif font-bold mb-4 text-primary">The 5-Day SSB Process</h4>
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {ssbStages.map((stage, i) => (
                          <div key={i} className="bg-card border border-border/60 p-4 rounded-lg shadow-sm">
                            <span className="text-secondary text-xs font-bold uppercase tracking-widest mb-1 block">Day {i + 1}</span>
                            <h5 className="font-bold mb-2">{stage.name}</h5>
                            <p className="text-sm text-muted-foreground">{stage.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-2xl font-serif font-bold mb-4 text-primary flex items-center gap-2">
                        <Award className="w-6 h-6" /> Officer Like Qualities (OLQs)
                      </h4>
                      <p className="text-muted-foreground mb-4 text-sm">You are evaluated strictly on these 15 qualities. They cannot be faked; they must be developed.</p>
                      <div className="flex flex-wrap gap-2">
                        {olqs.map((olq, i) => (
                          <Badge key={i} variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 font-medium">
                            {olq}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="bg-destructive/5 border border-destructive/20 p-6 rounded-xl">
                      <h4 className="font-serif font-bold text-xl mb-3 text-destructive">Common Mistakes to Avoid</h4>
                      <ul className="list-disc list-inside space-y-2 text-sm text-foreground/80 ml-4">
                        <li>Faking your personality or lying in the PIQ form.</li>
                        <li>Dominating rather than cooperating in Group Discussions.</li>
                        <li>Writing unrealistic or superhero stories in TAT.</li>
                        <li>Lack of physical stamina affecting outdoor tasks.</li>
                        <li>Poor communication skills and lack of self-confidence.</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="medical" className="focus-visible:outline-none">
                <Card className="border-border/60">
                  <CardContent className="pt-6 grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-2xl font-serif font-bold mb-4 flex items-center gap-2"><HeartPulse className="w-6 h-6 text-primary" /> Medical Standards</h4>
                      <div className="space-y-4">
                        <div>
                          <h5 className="font-bold mb-1">Vision Standards</h5>
                          <p className="text-sm text-muted-foreground">Uncorrected vision 6/6 in better eye and 6/9 in worse eye. Limits for myopia and hypermetropia apply. LASIK is allowed under specific conditions for certain entries.</p>
                        </div>
                        <div>
                          <h5 className="font-bold mb-1">Height & Weight</h5>
                          <p className="text-sm text-muted-foreground">Weight must be strictly proportional to height and age (BMI standards). Overweight and underweight are grounds for temporary rejection (TR).</p>
                        </div>
                        <div>
                          <h5 className="font-bold mb-1">Common Rejections</h5>
                          <p className="text-sm text-muted-foreground">Sweaty palms, flat feet, knock knees, cubitus valgus, color blindness, deviated nasal septum (DNS), and poor dental health (minimum 14 dental points required).</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-2xl font-serif font-bold mb-4 flex items-center gap-2"><Activity className="w-6 h-6 text-secondary" /> Physical Preparation</h4>
                      <div className="bg-card border border-border/60 rounded-xl overflow-hidden">
                        <div className="p-4 bg-muted/50 border-b border-border/50">
                          <h5 className="font-bold text-primary">Target Fitness Levels</h5>
                        </div>
                        <div className="p-4 space-y-3 text-sm">
                          <div className="flex justify-between items-center">
                            <span className="font-medium">1.6 km Run</span>
                            <Badge variant="outline" className="font-bold">Under 5:40 mins</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="font-medium">Pushups</span>
                            <Badge variant="outline" className="font-bold">40+ continuous</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="font-medium">Chin-ups (Pullups)</span>
                            <Badge variant="outline" className="font-bold">10+ continuous</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="font-medium">Sit-ups</span>
                            <Badge variant="outline" className="font-bold">50+ continuous</Badge>
                          </div>
                        </div>
                        <div className="p-4 bg-primary/5 text-sm text-muted-foreground border-t border-border/50">
                          <strong>Diet Tip:</strong> High protein, complex carbs. Eliminate junk food and sugar entirely. Hydrate constantly.
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </motion.div>

          {/* 6. Roadmap */}
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
            <SectionHeader eyebrow="Phase 05" title="6-Month Master Plan" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {roadmapMonths.map((month, i) => (
                <Card key={i} className="border-border/60 hover:border-secondary/50 transition-colors shadow-sm group">
                  <CardHeader className="pb-3 border-b border-border/30 bg-muted/20">
                    <CardTitle className="font-serif text-lg group-hover:text-primary transition-colors">{month.month}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <ul className="space-y-3">
                      {month.items.map((item, j) => (
                        <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 shrink-0"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

          {/* 7. Official Links */}
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
            <SectionHeader eyebrow="Phase 06" title="Official Resources" />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {officialLinks.map((link, i) => {
                const url = new URL(link.url);
                return (
                  <a 
                    key={i} 
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block group"
                  >
                    <Card className="h-full border-border/60 hover:border-primary transition-all hover:shadow-md bg-card/50 hover:bg-card">
                      <CardContent className="p-6 flex flex-col items-start h-full">
                        <ExternalLink className="w-6 h-6 text-muted-foreground group-hover:text-primary mb-4 transition-colors" />
                        <h4 className="font-bold text-foreground group-hover:text-primary transition-colors mb-1">{link.name}</h4>
                        <p className="text-xs text-muted-foreground mb-4">{link.desc}</p>
                        <p className="text-xs font-mono text-secondary mt-auto w-full truncate">{url.hostname}</p>
                      </CardContent>
                    </Card>
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* 8. Motivation */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-12 text-center relative overflow-hidden shadow-xl"
          >
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
            <div className="relative z-10 max-w-3xl mx-auto">
              <Shield className="w-12 h-12 text-secondary mx-auto mb-6" />
              <h3 className="text-3xl md:text-5xl font-serif font-bold mb-6">Sweat in Peace, Bleed Less in War</h3>
              <p className="text-lg md:text-xl text-primary-foreground/90 mb-10 leading-relaxed font-medium">
                Discipline is doing what you hate to do, but doing it like you love it. The path to the Indian Army is not for the faint-hearted. It requires relentless consistency, unbreakable willpower, and a fire that refuses to die.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm font-bold uppercase tracking-widest text-secondary">
                <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Stay Consistent</span>
                <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-secondary/50"></span>
                <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Train Hard</span>
                <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-secondary/50"></span>
                <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Never Quit</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
