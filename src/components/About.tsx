import React from 'react';
import { Award, Users, Clock, Heart } from 'lucide-react';

const About: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const stats = [
    {
      icon: <Award className="w-8 h-8" />,
      number: "15+",
      label: "Years Experience"
    },
    {
      icon: <Users className="w-8 h-8" />,
      number: "10,000+",
      label: "Happy Customers"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      number: "24/7",
      label: "Customer Support"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      number: "100%",
      label: "Satisfaction Rate"
    }
  ];

  const values = [
    {
      title: "Quality First",
      description: "We use only premium products and proven techniques to ensure exceptional results every time."
    },
    {
      title: "Attention to Detail",
      description: "Every inch of your vehicle receives meticulous care from our trained professionals."
    },
    {
      title: "Customer Satisfaction",
      description: "Your happiness is our priority. We're not satisfied until you're completely thrilled with the results."
    },
    {
      title: "Eco-Friendly",
      description: "We're committed to using environmentally responsible products and water-saving techniques."
    }
  ];

  return (
    <section id="about" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-8 lg:px-16 xl:px-24">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About CC Details
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Founded on a passion for automotive excellence, we've been transforming vehicles 
            and exceeding expectations for over a decade.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Story Section */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Our Story
            </h3>
            <div className="space-y-6 text-gray-300 leading-relaxed">
              <p>
                What started as a small family business in 2008 has grown into the most trusted 
                name in mobile automotive detailing. Founded with a vision for convenience, our company was built on 
                the simple belief that every vehicle deserves to look its absolute best.
              </p>
              <p>
                Over the years, we've perfected our craft, invested in the latest technology, 
                and built a team of passionate professionals who share our commitment to excellence. 
                From everyday commuters to luxury supercars, we treat every vehicle with the same 
                level of care and attention.
              </p>
              <p>
                Today, CC Details stands as a testament to what happens when passion meets
                expertise. We're not just cleaning cars – we're preserving investments, restoring
                pride, and creating lasting relationships with our customers.
              </p>
            </div>
          </div>

          {/* Image Section */}
          <div className="relative">
            <div 
              className="w-full h-96 bg-cover bg-center bg-no-repeat rounded-lg"
              style={{
                backgroundImage: 'url(https://images.pexels.com/photos/3354648/pexels-photo-3354648.jpeg?auto=compress&cs=tinysrgb&w=800)',
                filter: 'brightness(0.9) contrast(1.1)'
              }}
            />
            <div className="absolute inset-0 bg-black/20 rounded-lg" />
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-white mb-4 flex justify-center">
                {stat.icon}
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                {stat.number}
              </div>
              <div className="text-gray-300 text-sm font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Values Section */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">
            What Sets Us Apart
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-gray-900 border border-gray-800 p-8">
                <h4 className="text-xl font-bold text-white mb-4">
                  {value.title}
                </h4>
                <p className="text-gray-300 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <p className="text-gray-300 mb-8 text-lg">
            Experience the CC Details difference for yourself
          </p>
          <button onClick={() => scrollToSection('contact')} className="bg-white hover:bg-gray-800 text-black hover:text-white px-8 py-4 text-base font-medium transition-all duration-300">
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;