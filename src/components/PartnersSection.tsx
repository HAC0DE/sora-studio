import React from 'react';

const PartnersSection = () => {
  const partners = [
    'IKEA',
    'Herman Miller',
    'Muji',
    'West Elm',
    'CB2',
    'Restoration Hardware',
    // Repeat some to fill space for infinite scroll effect
    'IKEA',
    'Herman Miller',
    'Muji',
    'West Elm',
    'CB2',
    'Restoration Hardware',
  ];

  return (
    <section className="section-padding bg-sora-pure-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 fade-in-up">
          <h2 className="section-title">Trusted by Industry Leaders</h2>
          <p className="text-sora-text-secondary">
            We collaborate with the world's best brands to deliver exceptional results
          </p>
        </div>

        {/* Marquee Wrapper */}
        <div className="relative w-full overflow-hidden">
          <div className="flex animate-scroll whitespace-nowrap">
            {partners.map((partner, index) => (
              <div
                key={`${partner}-${index}`}
                className="flex items-center justify-center min-w-[200px] h-16 bg-sora-accent-gray/50 mx-4 rounded-lg hover:bg-sora-gold/20 transition-all duration-300 group"
              >
                <span className="text-sora-text-secondary group-hover:text-sora-text-primary font-medium transition-colors duration-300">
                  {partner}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
