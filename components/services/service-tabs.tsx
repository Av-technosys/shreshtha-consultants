"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export function ServiceTabs({
  label,
  items,
  vertical = false,
}: {
  label: string;
  items: { label: string; content: ReactNode }[];
  vertical?: boolean;
}) {
  const id = useId();
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function renderTab(item: { label: string }, index: number, mobile = false) {
    return (
      <button
        key={item.label}
        ref={mobile ? undefined : (element) => { tabs.current[index] = element; }}
        id={`${id}-${mobile ? "mobile-tab" : "tab"}-${index}`}
        type="button"
        role={mobile ? undefined : "tab"}
        aria-selected={mobile ? undefined : selected === index}
        aria-expanded={mobile ? selected === index : undefined}
        aria-controls={`${id}-panel-${index}`}
        tabIndex={mobile || selected === index ? 0 : -1}
        onClick={() => setSelected(index)}
        onKeyDown={mobile ? undefined : (event) => {
          let next = index;
          if (event.key === "ArrowRight" || (vertical && event.key === "ArrowDown")) next = (index + 1) % items.length;
          else if (event.key === "ArrowLeft" || (vertical && event.key === "ArrowUp")) next = (index - 1 + items.length) % items.length;
          else if (event.key === "Home") next = 0;
          else if (event.key === "End") next = items.length - 1;
          else return;
          event.preventDefault();
          setSelected(next);
          tabs.current[next]?.focus();
        }}
        className={`font-archivo flex min-h-12 items-center justify-between gap-4 border px-5 py-3 text-left text-[13px] font-bold leading-[1.6] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed2967] ${mobile ? "w-full lg:hidden" : ""} ${vertical ? "rounded-xl" : "rounded-full"} ${selected === index ? "border-[#101418] bg-[#101418] text-white" : "border-[#e3e0d8] bg-white text-[#101418] hover:border-[#101418]"}`}
      >
        {item.label}
        {vertical && <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />}
      </button>
    );
  }

  const tablist = (
    <div
      role="tablist"
      aria-label={label}
      aria-orientation={vertical ? "vertical" : "horizontal"}
      className={vertical ? "hidden min-w-0 flex-col gap-2 lg:col-start-1 lg:row-start-1 lg:flex" : "mb-6 flex flex-wrap gap-2"}
    >
      {items.map((item, index) => renderTab(item, index))}
    </div>
  );

  return (
    <div className={vertical ? "lg:grid lg:grid-cols-[320px_minmax(0,1fr)] lg:items-start lg:gap-8" : ""}>
      {tablist}
      <div className={vertical ? "contents" : "min-w-0"}>
        {items.map((item, index) => (
          <div key={item.label} className={vertical ? "mb-2 lg:mb-0 lg:contents" : "contents"}>
            {vertical && renderTab(item, index, true)}
            <div
              id={`${id}-panel-${index}`}
              role="tabpanel"
              aria-labelledby={`${id}-tab-${index}`}
              tabIndex={0}
              hidden={selected !== index}
              className={`min-w-0 rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed2967] ${vertical ? "mb-4 mt-3 lg:col-start-2 lg:row-start-1 lg:my-0" : ""}`}
            >
              {item.content}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
