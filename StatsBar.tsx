import { Users, Award, MapPin, Clock, Calendar } from "lucide-react";

const STATS = [
  { id: "players", label: "More Than 450 Players", Icon: Users },
  { id: "coaches", label: "Multinational Qualified Coaches", Icon: Award },
  { id: "locations", label: "Multiple Locations", Icon: MapPin },
  { id: "session", label: "Up to 90 Min Session", Icon: Clock },
  { id: "package", label: "Flexible Package", Icon: Calendar },
];

export default function StatsBar() {
  return (
    <section className="bg-white border-y border-gray-100 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {STATS.map(({ id, label, Icon }) => (
            <div
              key={id}
              className="group flex flex-col items-center gap-3 text-center bg-ole-light border border-gray-100 px-4 py-6 cursor-default transition-all duration-300 hover:bg-ole-red hover:border-ole-red hover:shadow-md hover:scale-[1.03]"
            >
              <div className="w-12 h-12 rounded-full bg-ole-red/10 group-hover:bg-white/20 flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                <Icon
                  size={22}
                  className="text-ole-red group-hover:text-white transition-colors duration-300"
                />
              </div>
              <p className="font-heading font-semibold text-ole-dark group-hover:text-white text-xs uppercase tracking-wider leading-snug transition-colors duration-300">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
