export default function Awards() {
  const awards = [
    {
      title: "Restaurant of the Year 2024",
      organization: "Dublin Food Awards",
      description: "Recognized for outstanding contribution to Dublin's culinary scene",
    },
    {
      title: "Best Thai Restaurant",
      organization: "Irish Food Guide",
      description: "Excellence in authentic Thai cuisine and service",
    },
    {
      title: "Michelin Recommended",
      organization: "Michelin Guide",
      description: "High quality cooking worth a stop",
    },
  ];

  const pressQuotes = [
    {
      quote: "We had such a brilliant experience in Achara I couldn't recommend it highly enough - food that was some of the best we've ever had.",
      source: "Google Reviews",
      rating: "★★★★★",
      link: "https://www.google.com/maps/search/achara+dublin",
    },
    {
      quote: "If you want the best food, experience, service and atmosphere Achara is the place to be. Fantastic food and wonderful service.",
      source: "OpenTable Reviews (4.5★)", 
      rating: "★★★★★",
      link: "https://www.opentable.ie/r/achara-dublin-2",
    },
    {
      quote: "A stellar Thai-influenced new opening where everything is spot on - a totally happy place with delicious food.",
      source: "The Irish Times",
      rating: "★★★★★",
    },
  ];

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Awards & <span className="text-yellow-400">Recognition</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Honored to be recognized for our commitment to authentic Thai cuisine
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {awards.map((award, index) => (
            <div
              key={index}
              className="bg-gray-800 p-6 rounded-lg text-center hover:bg-gray-700 transition-colors duration-300"
            >
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="text-xl font-semibold mb-2 text-yellow-400">{award.title}</h3>
              <div className="text-gray-300 font-medium mb-3">{award.organization}</div>
              <p className="text-gray-400 text-sm">{award.description}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-700 pt-16">
          <h3 className="text-3xl font-bold text-center mb-12">Press Reviews</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {pressQuotes.map((review, index) => (
              <div
                key={index}
                className="bg-gray-800 p-6 rounded-lg"
              >
                <div className="text-yellow-400 text-2xl mb-4">{review.rating}</div>
                <blockquote className="text-gray-300 mb-4 italic">
                  &quot;{review.quote}&quot;
                </blockquote>                {review.link ? (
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
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}