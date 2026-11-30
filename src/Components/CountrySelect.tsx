import { ChevronDown } from "lucide-react";
import { countryCodes, type CountryCode } from "../data/countryCodes";
import SearchableSelect from "./SearchableSelect";

interface CountrySelectProps {
  value: string; // country name, e.g. "Croatia"
  onChange: (name: string) => void;
  placeholder?: string;
  className?: string;
}

function CountrySelect({
  value,
  onChange,
  placeholder = "Country",
  className = "",
}: CountrySelectProps) {
  const selected = countryCodes.find((c) => c.name === value);

  return (
    <SearchableSelect<CountryCode>
      items={countryCodes}
      getKey={(c) => c.iso}
      isMatch={(c, q) => c.name.toLowerCase().includes(q) || c.iso.toLowerCase() === q}
      onSelect={(c) => onChange(c.name)}
      searchPlaceholder="Search country..."
      containerClassName="w-full"
      triggerClassName={`w-full flex items-center justify-between gap-1 text-left bg-white transition-all ${className}`}
      dropdownClassName="w-full"
      renderTrigger={() => (
        <>
          <span className={selected ? "" : "text-gray-400"}>
            {selected ? selected.name : placeholder}
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
        </>
      )}
      renderOption={(c) => <div className="px-3 py-2 text-sm">{c.name}</div>}
    />
  );
}

export default CountrySelect;
