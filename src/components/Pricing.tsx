import React from 'react';
import { Check, Star, Crown } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Pricing: React.FC = () => {
  const headerAnimation = useScrollAnimation();
  const cardsAnimation = useScrollAnimation();
  const additionalAnimation = useScrollAnimation();
  const guaranteeAnimation = useScrollAnimation();
  const ctaAnimation = useScrollAnimation();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const packages = [
    {
      name: "Basic Car Wash",
      price: "$49",
      duration: "1 hour 30 minutes",
      icon: <Check className="w-6 h-6" />,
      popular: false,
      description: "Essential cleaning for your vehicle's interior and exterior",
      features: [
        "Complete floor and trunk vacuuming",
        "Vacuuming vinyl or plastic floor mats",
        "Vacuuming cloth seats (without stain removal)",
        "Leather seat cleaning and conditioning",
        "Dashboard and interior plastic cleaning",
        "Door panel cleaning and conditioning",
        "Interior and exterior glass cleaning",
        "Exterior hand wash with foam gun",
        "Tire cleaning and conditioning",
        "Interior air freshener",
        "Door jambs cleaning",
      ],
      buttonText: "Choose Basic"
    },
    {
      name: "Premium Detail Package",
      price: "$99",
      duration: "2–3 hours",
      icon: <Star className="w-6 h-6" />,
      popular: true,
      description: "Enhanced detailing with deeper cleaning and restoration",
      features: [
        "Everything in Basic Wash Package",
        "Fender trim cleaning and finishing",
        "Hand wash of wheels and tires",
        "Plastic trim restoration",
        "Engine bay cleaning",
        "Gas cap cleaning",
        "Door sill deep cleaning",
        "Carpet and floor mat shampooing",
        "Detailed cleaning of all interior plastics",
        "Leather deep conditioning",
        "Headliner cleaning",
        "Trunk deep cleaning",
        "Pet hair removal",
        "Odor elimination treatment",
        "Stain removal (light to moderate)",
      ],
      buttonText: "Choose Premium"
    },
    {
      name: "Complete Deluxe Package",
      price: "$149",
      duration: "3–5 hours",
      icon: <Crown className="w-6 h-6" />,
      popular: false,
      description: "Comprehensive full-service detailing for a showroom finish",
      features: [
        "Everything in Premium Package",
        "Full interior and exterior hand wash",
        "Clay bar treatment",
        "Single-stage paint correction",
        "Machine polishing",
        "Plastic restoration (bumpers & trim)",
        "Headlight restoration",
        "Tire dressing and shine",
        "Rim deep cleaning and polishing",
        "Wax application (6-month protection)",
        "Sealant protection",
        "Complete engine bay detailing",
        "Undercarriage wash",
        "Heavy stain removal",
        "Carpet extraction",
        "Leather restoration treatment",
        "All weather mat cleaning",
        "Badge and emblem cleaning",
        "Exhaust tip polishing",
        "Water spot removal"
      ],
      buttonText: "Choose Deluxe"
    }
  ];

  const additionalServices = [
    { service: "Paint Correction (Full)", price: "$149-249" },
    { service: "Ceramic Coating (Professional)", price: "$199-399" },
    { service: "Headlight Restoration", price: "$35" },
    { service: "Engine Bay Detailing", price: "$29" },
    { service: "Pet Hair Removal (Deep)", price: "$25" },
    { service: "Odor Elimination Treatment", price: "$35" },
  ];

  return (
    <section id="pricing" className="py-20 gradient-pricing">
      <div className="max-w-7xl mx-auto px-8 lg:px-16 xl:px-24">
        {/* Section Header */}
        <div 
          ref={headerAnimation.ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            headerAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Service Packages
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Choose the perfect package for your vehicle's needs. All packages include 
            our satisfaction guarantee and premium products.
          </p>
        </div>

        {/* Pricing Cards */}
        <div 
          ref={cardsAnimation.ref}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20"
        >
          {packages.map((pkg, index) => (
            <div 
              key={index}
              className={`relative gradient-card-hover border-2 p-8 transition-all duration-700 hover:border-white/40 ${
                pkg.popular ? 'border-white/30' : 'border-gray-800'
              } ${
                cardsAnimation.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
              }`}
              style={{
                transitionDelay: `${index * 150}ms`
              }}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-white text-black px-4 py-2 text-sm font-bold uppercase tracking-wider">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Package Header */}
              <div className="text-center mb-8">
                <div className="text-white mb-4 flex justify-center">
                  {pkg.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {pkg.name}
                </h3>
                <div className="text-4xl font-bold text-white mb-2">
                  {pkg.price}
                </div>
                <div className="text-gray-400 text-sm mb-4">
                  Estimated time: {pkg.duration}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {pkg.description}
                </p>
              </div>

              {/* Features List */}
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="text-gray-300 text-sm flex items-start">
                    <Check className="w-4 h-4 text-white mr-3 mt-0.5 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                onClick={() => scrollToSection('contact')}
                className={`w-full py-4 text-base font-medium transition-all duration-300 ${
                  pkg.popular
                    ? 'bg-white text-black hover:bg-gray-800 hover:text-white'
                    : 'border-2 border-white text-white hover:bg-white hover:text-black'
                }`}
              >
                {pkg.buttonText}
              </button>
            </div>
          ))}
        </div>

        {/* Additional Services */}
        <div 
          ref={additionalAnimation.ref}
          className={`gradient-card-hover border border-gray-800 p-8 transition-all duration-1000 ${
            additionalAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Additional Services
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServices.map((item, index) => (
              <div key={index} className="flex justify-between items-center py-3 border-b border-gray-800 last:border-b-0">
                <span className="text-gray-300">{item.service}</span>
                <span className="text-white font-semibold">{item.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Guarantee Section */}
        <div 
          ref={guaranteeAnimation.ref}
          className={`text-center mt-16 gradient-card-hover p-8 transition-all duration-1000 ${
            guaranteeAnimation.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <h3 className="text-xl font-bold text-white mb-4">
            100% Satisfaction Guarantee
          </h3>
          <p className="text-gray-300 leading-relaxed max-w-2xl mx-auto">
            We stand behind our work. If you're not completely satisfied with our service, 
            we'll make it right or provide a full refund. Your happiness is our commitment.
          </p>
        </div>

        {/* CTA Section */}
        <div 
          ref={ctaAnimation.ref}
          className={`text-center mt-16 transition-all duration-1000 ${
            ctaAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-gray-300 mb-8 text-lg">
            Ready to book your service?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => scrollToSection('contact')} className="bg-white hover:bg-gray-800 text-black hover:text-white px-8 py-4 text-base font-medium transition-all duration-300">
              Book Online
            </button>
            <a href="tel:+447494258035" className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-4 text-base font-medium transition-all duration-300 text-center">
              Call (123)-456-7890
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;