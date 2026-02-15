import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Sparkles, 
  MessageSquare, 
  BarChart3, 
  FileText, 
  Bell, 
  Workflow,
  ArrowRight,
  CheckCircle2,
  Zap,
  Mail
} from 'lucide-react';
import { SiX, SiLinkedin, SiGithub } from 'react-icons/si';
import { WaitlistForm } from './WaitlistForm';

export function OperixLandingPage() {
  const waitlistRef = useRef<HTMLElement>(null);

  const scrollToWaitlist = () => {
    waitlistRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const features = [
    {
      icon: MessageSquare,
      title: 'AI Auto Replies',
      description: 'Respond to customer inquiries instantly, 24/7, with intelligent AI-powered responses.'
    },
    {
      icon: BarChart3,
      title: 'Lead Tracking Dashboard',
      description: 'Monitor and manage all your leads in one centralized, intuitive dashboard.'
    },
    {
      icon: FileText,
      title: 'Invoice Generator',
      description: 'Create professional invoices automatically based on your business transactions.'
    },
    {
      icon: Bell,
      title: 'Payment Reminders',
      description: 'Never miss a payment with automated, timely reminders to your clients.'
    },
    {
      icon: Workflow,
      title: 'Business Workflow Automation',
      description: 'Streamline your entire business process with intelligent automation workflows.'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Connect your business',
      description: 'Integrate Operix AI with your existing tools and platforms in minutes.'
    },
    {
      number: '02',
      title: 'Train your AI assistant',
      description: 'Customize your AI employee to understand your business and communication style.'
    },
    {
      number: '03',
      title: 'Automate conversations & operations',
      description: 'Let your AI handle replies, follow-ups, invoices, and reminders automatically.'
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(/assets/generated/operix-hero-bg.dim_1920x1080.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
        
        {/* Floating orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Now in Beta • Join Early Access</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">
            Hire an AI Employee
            <br />
            <span className="text-gradient">for Your Business</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            Automate replies, follow-ups, invoices & reminders — 24/7.
          </p>
          
          <Button
            onClick={scrollToWaitlist}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg px-8 py-6 neon-glow-strong"
          >
            Join Early Access — Free Beta
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>

          <div className="mt-16 flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span>Free during beta</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="glass-panel rounded-3xl p-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-destructive/20 mb-6">
                <Zap className="w-8 h-8 text-destructive" />
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Losing Clients to Slow Responses?
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Every minute of delay costs you customers. Businesses lose valuable clients due to late replies and missed follow-ups. 
                In today's fast-paced world, customers expect instant responses. When you're slow to reply, they move on to your competitors. 
                Manual follow-ups get forgotten, invoices are delayed, and payment reminders are sent too late—or not at all.
              </p>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-4xl font-bold text-destructive mb-2">67%</div>
                  <div className="text-sm text-muted-foreground">of customers leave due to slow responses</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-destructive mb-2">42%</div>
                  <div className="text-sm text-muted-foreground">of leads are never followed up</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-destructive mb-2">$15K</div>
                  <div className="text-sm text-muted-foreground">average revenue lost per month</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Your AI Employee, <span className="text-gradient">Always Working</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Operix AI handles everything your business needs, automatically and intelligently.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card key={index} className="glass-panel glass-panel-hover border-0">
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/20 mb-6">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-display font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Get Started in <span className="text-gradient">3 Simple Steps</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Launch your AI employee in minutes, not months.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="glass-panel rounded-2xl p-8 flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center neon-glow">
                    <span className="text-2xl font-bold text-primary-foreground">{step.number}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-display font-bold mb-3">{step.title}</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              <span className="text-gradient">Futuristic Dashboard</span> at Your Fingertips
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Monitor, manage, and optimize your AI automation from one powerful interface.
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="glass-panel rounded-3xl p-4 neon-glow">
              <img
                src="/assets/generated/operix-dashboard-mockup.dim_1600x900.png"
                alt="Operix AI Dashboard"
                className="w-full h-auto rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Beta Invite Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Limited Beta Access</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Be Among the <span className="text-gradient">First to Experience</span> Operix AI
            </h2>
            <p className="text-xl text-muted-foreground">
              We're launching Operix AI soon. Join the early access waitlist to test before public release.
            </p>
          </div>
        </div>
      </section>

      {/* Waitlist Form Section */}
      <section ref={waitlistRef} className="py-12 relative scroll-mt-20">
        <div className="container mx-auto px-4">
          <WaitlistForm />
        </div>
      </section>

      {/* Trust / Vision Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="glass-panel rounded-3xl p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                The Future of <span className="text-gradient">Business Automation</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Operix AI represents the next evolution in business operations. We're building an AI-powered workforce 
                that works alongside you, handling repetitive tasks with precision and intelligence. Our vision is to 
                empower every business—from startups to enterprises—with an AI employee that never sleeps, never makes 
                mistakes, and continuously learns to serve your customers better.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Join us in shaping the future where businesses operate at the speed of AI, where customer satisfaction 
                is instant, and where you can focus on what truly matters: growing your business and building relationships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-display font-bold text-gradient mb-2">Operix AI</h3>
              <p className="text-sm text-muted-foreground">Your AI Employee for Business Automation</p>
            </div>

            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" />
                <a href="mailto:hello@operix.ai" className="hover:text-primary transition-colors">
                  hello@operix.ai
                </a>
              </div>
              <div className="flex items-center gap-4">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <SiX className="w-5 h-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <SiLinkedin className="w-5 h-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <SiGithub className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
            <p>
              © {new Date().getFullYear()} Operix AI. Built with ❤️ using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'operix-ai')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
