import SectionHeader from "@/components/shared/SectionHeader";

const BENEFITS = [
  {
    number: "01",
    text: "With over 15 years of experience, Ole brings international knowledge to Bahrain.",
  },
  {
    number: "02",
    text: "We customize professional progression plans specifically catered to your child that will help him/her to participate in national/international league.",
  },
  {
    number: "03",
    text: "We provide an exclusive player exchange program with our branch in Serbia.",
  },
  {
    number: "04",
    text: "Friendly matches are organized with various clubs & academies to give our players experience, adding onto participation in both local and international tournaments.",
  },
  {
    number: "05",
    text: "We focus on developing player skill and confidence in order to help our students develop a better character as well as becoming better players.",
  },
];

export default function BenefitsList() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="text-center mb-4">
          <span className="inline-block text-ole-red font-heading font-bold text-xs uppercase tracking-[0.2em]">
            The Ole Advantage
          </span>
        </div>

        {/* Emphasised title */}
        <h2 className="font-heading font-bold text-3xl md:text-4xl uppercase tracking-wide text-ole-dark text-center mb-3">
          Be the Star
        </h2>

        {/* Highlighted subtitle */}
        <p className="text-center text-ole-red font-heading font-semibold text-lg tracking-wide mb-3">
          Why Ole is the right choice for your child&apos;s football journey
        </p>

        <div className="flex items-center justify-center gap-2 mb-12">
          <div className="h-0.5 w-10 bg-ole-red" />
          <div className="h-1.5 w-1.5 rounded-full bg-ole-red" />
          <div className="h-0.5 w-10 bg-ole-red" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {BENEFITS.map((benefit, i) => (
            <div
              key={i}
              className={`group relative flex items-start gap-5 p-7 bg-ole-light border border-transparent hover:border-ole-red hover:shadow-lg transition-all duration-300 ${
                i === 4 ? "md:col-span-2" : ""
              }`}
            >
              {/* Number accent */}
              <span className="font-heading font-black text-4xl text-ole-red/20 group-hover:text-ole-red/40 transition-colors duration-300 leading-none flex-shrink-0 select-none">
                {benefit.number}
              </span>
              <p className="text-ole-dark leading-relaxed text-[1.02rem] pt-2">
                {benefit.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
