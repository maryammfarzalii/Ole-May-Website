import { Shield, Users, Heart, Star } from "lucide-react";
import SectionHeader from "@/components/shared/SectionHeader";

const VALUES = [
  {
    icon: Shield,
    title: "Transparency",
    description:
      "Ole is committed to transparency in all its operations and ensures that all members are transparent and trustworthy with each others.",
  },
  {
    icon: Users,
    title: "Team work",
    description:
      "To promote team work, trust and responsibility amongst Ole crew & members.",
  },
  {
    icon: Heart,
    title: "Family oriented",
    description:
      "To create a family like atmosphere between Ole crew and the members and a strong bond of belonging to Ole's family.",
  },
  {
    icon: Star,
    title: "Respect",
    description:
      "To embed the notion of respect in the members of Ole to become respectable and responsible members of the society.",
  },
];

export default function ValuesSection() {
  return (
    <section className="pb-20 lg:pb-28 pt-0 bg-ole-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="What We Stand For"
          title="Our Values"
          subtitle="The principles that define every aspect of the Ole experience."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((value) => {
            const Icon = value.icon;
            return (
              <div
                key={value.title}
                className="group bg-ole-light border-t-4 border-ole-red p-8 hover:bg-ole-red hover:text-white transition-all duration-300 cursor-default"
              >
                <div className="w-12 h-12 bg-ole-red/10 group-hover:bg-white/20 flex items-center justify-center mb-5 transition-colors">
                  <Icon
                    size={24}
                    className="text-ole-red group-hover:text-white transition-colors"
                  />
                </div>
                <h3 className="font-heading font-black text-xl uppercase tracking-wide mb-3 text-ole-dark group-hover:text-white transition-colors">
                  {value.title}
                </h3>
                <p className="text-ole-gray group-hover:text-white/85 text-sm leading-relaxed transition-colors">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
