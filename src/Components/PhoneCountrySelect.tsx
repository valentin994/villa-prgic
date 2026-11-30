import { ChevronDown } from "lucide-react";
import { countryCodes, type CountryCode } from "../data/countryCodes";
import SearchableSelect from "./SearchableSelect";

interface PhoneCountrySelectProps {
  value: string; // ISO country code, e.g. "HR"
  onChange: (iso: string) => void;
  className?: string;
}

function PhoneCountrySelect({
  value,
  onChange,
  className = "",
}: PhoneCountrySelectProps) {
  const selected = countryCodes.find((c) => c.iso === value);

  return (
    <SearchableSelect<CountryCode>
      items={countryCodes}
      getKey={(c) => c.iso}
      isMatch={(c, q) =>
        c.name.toLowerCase().includes(q) ||
        c.iso.toLowerCase() === q ||
        c.dialCode.replace("+", "").startsWith(q.replace(/^\+/, ""))
      }
      // Typing e.g. "385" jumps straight to Croatia on Enter, even if it
      // isn't the highlighted row.
      resolveExactMatch={(q) =>
        countryCodes.find(
          (c) => c.dialCode.replace("+", "") === q.replace(/^\+/, "")
        )
      }
      onSelect={(c) => onChange(c.iso)}
      searchPlaceholder="Search country or code..."
      triggerClassName={`flex items-center gap-1 whitespace-nowrap px-2 lg:px-3 py-2 lg:py-3 text-sm lg:text-base border border-gray-200 rounded-lg lg:rounded-xl bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${className}`}
      dropdownClassName="w-64"
      renderTrigger={() => (
        <>
          <span>
            {selected ? `${selected.iso} ${selected.dialCode}` : value}
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
        </>
      )}
      renderOption={(c) => (
        <div className="flex items-center justify-between gap-2 px-3 py-2 text-sm">
          <span className="truncate">{c.name}</span>
          <span className="text-gray-400 flex-shrink-0">{c.dialCode}</span>
        </div>
      )}
    />
  );
}

export default PhoneCountrySelect;
