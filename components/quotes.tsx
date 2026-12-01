export default function Quotes() {
  const quotes = [
    {
      text: "There is only one thing more painful than learning from experience and that is not learning from experience.",
      author: "Archibald McLeish",
    },
    {
      text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
      author: "Martin Fowler",
    },
    {
      text: "Every great developer you know got there by solving problems they were unqualified to solve until they actually did it.",
      author: "Patrick McKenzie",
    },
    {
      text: "Programming isn’t about what you know; it’s about what you can figure out.",
      author: "Chris Pine",
    },
    {
      text: "No matter which field of work you want to go in, it is of great importance to learn at least one programming language",
      author: "Ram Ray",
    },
    {
      text: "I don't care if it works on your machine! We are not shipping your machine!",
      author: "Vidiu Platon",
    },
  ]

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mb-8 text-center">
        <h2 className="mb-2 text-3xl font-bold text-white sm:text-4xl">
          Developer <span className="text-[#d4af37]">Quotes</span>
        </h2>
        <div className="mx-auto h-1 w-16 bg-[#d4af37]" />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 sm:gap-6">
        {quotes.map((quote, idx) => (
          <figure
            key={idx}
            className="flex flex-col justify-between rounded-xl border border-[#d4af37]/20 bg-[#151515] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4af37]/55 hover:bg-[#1a1a1a] sm:p-6"
          >
            <div>
              <p aria-hidden className="mb-3 text-2xl leading-none text-[#d4af37]/60 sm:text-3xl">
                ❝
              </p>
              <blockquote className="mb-4 text-sm italic leading-relaxed text-gray-200 sm:text-base sm:leading-[1.75]">
                {quote.text}
              </blockquote>
            </div>
            <figcaption className="border-t border-[#d4af37]/15 pt-4 text-xs font-semibold text-[#d4af37] sm:text-sm">
              {quote.author}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
