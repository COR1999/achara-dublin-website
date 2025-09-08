import Section, { SectionHeader } from '@/components/ui/Section';
import InfoCard from '@/components/ui/InfoCard';
import { awards, reviews } from '@/data/siteData';

export default function Awards() {

  return (
    <Section background="dark" size="lg">
      <SectionHeader
        title={<>Awards & <span className="text-yellow-400">Recognition</span></>}
        subtitle={<span className="text-gray-300">Honored to be recognized for our commitment to authentic Thai cuisine</span>}
      />

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {awards.map((award, index) => (
            <InfoCard
              key={index}
              icon="🏆"
              title={<span className="text-yellow-400">{award.title}</span>}
              subtitle={award.organization}
              description={award.description}
              variant="dark"
              hoverable
            />
          ))}
        </div>

        <div className="border-t border-gray-700 pt-16">
          <h3 className="text-3xl font-bold text-center mb-12">Press Reviews</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <InfoCard
                key={index}
                title={<span className="text-yellow-400 text-2xl">{review.rating}</span>}
                description={
                  <div className="text-left">
                    <blockquote className="text-gray-300 mb-4 italic">
                      &quot;{review.quote}&quot;
                    </blockquote>
                    {review.link ? (
                      <a 
                        href={review.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-yellow-400 font-semibold hover:text-yellow-300 transition-colors duration-300"
                      >
                        — {review.source}
                      </a>
                    ) : (
                      <cite className="text-yellow-400 font-semibold">— {review.source}</cite>
                    )}
                  </div>
                }
                variant="dark"
              />
            ))}
          </div>
        </div>
    </Section>
  );
}