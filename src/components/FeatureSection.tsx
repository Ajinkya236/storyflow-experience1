import AnimatedSection from "./AnimatedSection";

interface FeatureSectionProps {
  index: number;
  title: string;
  description: string;
  impact: string;
  audience: string;
  image: string;
  accentColor: "primary" | "accent" | "warm";
}

const glowMap = {
  primary: "glow-primary",
  accent: "glow-accent",
  warm: "glow-warm",
};

const badgeMap = {
  primary: "bg-primary/10 text-primary border-primary/20",
  accent: "bg-accent/10 text-accent border-accent/20",
  warm: "bg-warm/10 text-warm border-warm/20",
};

const FeatureSection = ({ index, title, description, impact, audience, image, accentColor }: FeatureSectionProps) => {
  const isReversed = index % 2 === 1;
  const isAlt = index % 2 === 1;

  return (
    <section className={`py-24 md:py-32 relative overflow-hidden ${isAlt ? "bg-secondary" : "bg-background"}`}>
      <div className="container mx-auto px-6 md:px-12">
        <div className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-20`}>
          {/* Image */}
          <AnimatedSection direction={isReversed ? "right" : "left"} className="w-full lg:w-1/2">
            <div className={`relative rounded-2xl overflow-hidden ${glowMap[accentColor]}`}>
              <img
                src={image}
                alt={title}
                loading="lazy"
                width={800}
                height={600}
                className="w-full h-64 md:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${badgeMap[accentColor]}`}>
                  #{String(index + 1).padStart(2, '0')}
                </span>
              </div>
            </div>
          </AnimatedSection>

          {/* Content */}
          <div className="w-full lg:w-1/2 space-y-6">
            <AnimatedSection delay={0.1}>
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${badgeMap[accentColor]}`}>
                {audience}
              </span>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold leading-tight text-foreground">
                {title}
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                {description}
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <div className="bg-background rounded-xl p-6 border border-border shadow-sm">
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2 font-medium">
                  Impact
                </div>
                <p className="text-foreground font-medium leading-relaxed">
                  {impact}
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="section-divider mt-24 mx-auto max-w-4xl" />
    </section>
  );
};

export default FeatureSection;
