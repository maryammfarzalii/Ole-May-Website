"use client";

import { useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";

interface ServiceCardProps {
  title: string;
  icon: string;
  description: string;
}

export default function ServiceCard({
  title,
  icon,
  description,
}: ServiceCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 group p-8 flex flex-col items-center text-center hover:border-ole-red">
        <div className="w-20 h-20 mb-6 relative flex items-center justify-center">
          <Image
            src={icon}
            alt={title}
            width={80}
            height={80}
            className="object-contain"
          />
        </div>
        <h3 className="font-heading font-black text-xl uppercase tracking-wide text-ole-dark mb-4 group-hover:text-ole-red transition-colors">
          {title}
        </h3>
        <p className="text-ole-gray text-sm leading-relaxed mb-6 line-clamp-3">
          {description}
        </p>
        <button
          onClick={() => setOpen(true)}
          className="text-ole-red font-heading font-bold text-xs uppercase tracking-widest border-b-2 border-ole-red pb-0.5 hover:text-red-700 hover:border-red-700 transition-colors"
        >
          Read More
        </button>
      </div>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/60 z-50" />
          <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white w-full max-w-lg mx-4 p-8 shadow-2xl focus:outline-none">
            <div className="flex items-center justify-between mb-6">
              <Dialog.Title className="font-heading font-black text-2xl uppercase tracking-wide text-ole-dark">
                {title}
              </Dialog.Title>
              <Dialog.Close className="text-ole-gray hover:text-ole-red transition-colors p-1">
                <X size={22} />
              </Dialog.Close>
            </div>
            <div className="flex justify-center mb-6">
              <Image src={icon} alt={title} width={80} height={80} className="object-contain" />
            </div>
            <div className="h-0.5 w-10 bg-ole-red mb-6" />
            <p className="text-ole-gray leading-relaxed">{description}</p>
            <div className="mt-8">
              <Dialog.Close asChild>
                <a
                  href="/contact"
                  className="block w-full bg-ole-red text-white font-heading font-bold uppercase tracking-widest text-sm py-4 text-center hover:bg-red-700 transition-colors"
                >
                  Contact Us
                </a>
              </Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
