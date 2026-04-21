import Image from "next/image";

interface PartnerLogoProps {
  name: string;
  logo: string;
}

export default function PartnerLogo({ name, logo }: PartnerLogoProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 p-6 bg-white border border-gray-100 hover:border-ole-red hover:shadow-md transition-all duration-300 group cursor-default">
      <Image
        src={logo}
        alt={name}
        width={150}
        height={150}
        className="object-contain w-20 h-20 transition-all duration-300"
      />
      <span className="text-ole-gray group-hover:text-ole-red font-heading font-bold text-xs uppercase tracking-widest transition-colors text-center">
        {name}
      </span>
    </div>
  );
}
