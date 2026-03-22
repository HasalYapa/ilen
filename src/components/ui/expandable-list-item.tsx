
'use client';

import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface ExpandableListItemProps {
  title: string;
  children: React.ReactNode;
}

export const ExpandableListItem = ({ title, children }: ExpandableListItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(contentRef.current.scrollHeight);
    }
  }, [children]);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };
  
  return (
    <div className="border-b border-white/10 last:border-b-0 py-3">
        <div className="flex items-start gap-4 cursor-pointer" onClick={toggleOpen}>
            <label className="toggle-container mt-1 shrink-0">
                <input type="checkbox" checked={isOpen} readOnly/>
                <div className="toggle-line"></div>
                <div className="toggle-line toggle-line-indicator"></div>
            </label>
            <strong className="text-white/90 flex-1">{title}:</strong>
        </div>
        <div
            className="overflow-hidden transition-[max-height] duration-700 ease-in-out"
            style={{ maxHeight: isOpen ? `${contentHeight}px` : "0px" }}
        >
            <div ref={contentRef} className="pt-2 pl-10 text-white/70">
                {children}
            </div>
        </div>
    </div>
  );
};
