import { useEffect, useRef, useState, type ReactNode } from "react";

interface SearchableSelectProps<T> {
  items: T[];
  getKey: (item: T) => string;
  isMatch: (item: T, query: string) => boolean;
  onSelect: (item: T) => void;
  renderTrigger: () => ReactNode;
  renderOption: (item: T, highlighted: boolean) => ReactNode;
  /** Resolves a query to an item that should win on Enter even if it isn't the highlighted row (e.g. an exact code match). */
  resolveExactMatch?: (query: string) => T | undefined;
  searchPlaceholder?: string;
  triggerClassName?: string;
  containerClassName?: string;
  dropdownClassName?: string;
}

function SearchableSelect<T>({
  items,
  getKey,
  isMatch,
  onSelect,
  renderTrigger,
  renderOption,
  resolveExactMatch,
  searchPlaceholder = "Search...",
  triggerClassName = "",
  containerClassName = "",
  dropdownClassName = "",
}: SearchableSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = normalizedQuery
    ? items.filter((item) => isMatch(item, normalizedQuery))
    : items;

  useEffect(() => {
    setHighlighted(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  const openDropdown = () => {
    setOpen(true);
    setQuery("");
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const selectItem = (item: T) => {
    onSelect(item);
    setOpen(false);
    setQuery("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlighted((h) => Math.min(h + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlighted((h) => Math.max(h - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const exact = resolveExactMatch?.(normalizedQuery);
      const pick = exact ?? filtered[highlighted];
      if (pick) selectItem(pick);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      setQuery("");
    }
  };

  return (
    <div ref={containerRef} className={`relative ${containerClassName}`}>
      <button
        type="button"
        onClick={() => (open ? setOpen(false) : openDropdown())}
        className={triggerClassName}
      >
        {renderTrigger()}
      </button>

      {open && (
        <div
          className={`absolute z-20 mt-1 bg-white border border-gray-200 rounded-lg lg:rounded-xl shadow-lg overflow-hidden ${dropdownClassName}`}
        >
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={searchPlaceholder}
            className="w-full px-3 py-2 text-sm border-b border-gray-200 focus:outline-none"
          />
          <ul className="max-h-56 overflow-y-auto">
            {filtered.length === 0 && (
              <li className="px-3 py-2 text-sm text-gray-400">No matches</li>
            )}
            {filtered.map((item, i) => (
              <li key={getKey(item)}>
                <button
                  type="button"
                  onClick={() => selectItem(item)}
                  onMouseEnter={() => setHighlighted(i)}
                  className={`w-full text-left ${
                    i === highlighted ? "bg-blue-50" : "hover:bg-gray-50"
                  }`}
                >
                  {renderOption(item, i === highlighted)}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default SearchableSelect;
