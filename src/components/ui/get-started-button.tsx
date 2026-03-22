import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import Link from 'next/link';
import Image from "next/image";

export function GetStartedButton() {
  return (
    <Button asChild className="group relative overflow-hidden" size="lg">
      <Link href="tel:+61448481515">
        <span className="mr-8 flex items-center gap-2 transition-opacity duration-500 group-hover:opacity-0">
          <Image src="/uploads/wts.png" alt="WhatsApp" width={20} height={20} className="rounded-full" />
          +61 448 481 515
        </span>
        <i className="absolute right-1 top-1 bottom-1 rounded-sm z-10 grid w-1/6 place-items-center transition-all duration-500 bg-primary-foreground/15 group-hover:w-[calc(100%-0.5rem)] group-active:scale-95 text-primary">
          <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
        </i>
      </Link>
    </Button>
  );
}
