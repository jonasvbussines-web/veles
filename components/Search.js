'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { filterProducts } from '../lib/search';
import { formatPrice, products } from '../lib/products';

function SearchIcon({ className = 'h-5 w-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  );
}

export default function Search() {
  const router = useRouter();
  const [desktopOpen, setDesktopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const desktopInputRef = useRef(null);
  const mobileInputRef = useRef(null);
  const mobileTriggerRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    if (!query.trim() || query.trim().length < 2) {
      setSuggestions([]);
      setActiveIndex(-1);
      return;
    }
    const timeout = window.setTimeout(() => {
      setSuggestions(filterProducts(products, query).slice(0, 5));
      setActiveIndex(-1);
    }, 150);
    return () => window.clearTimeout(timeout);
  }, [query]);

  useEffect(() => {
    if (desktopOpen) desktopInputRef.current?.focus();
  }, [desktopOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    mobileInputRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeMobile();
      if (event.key !== 'Tab' || !overlayRef.current) return;
      const focusable = Array.from(overlayRef.current.querySelectorAll('input, button, [href], [tabindex]:not([tabindex="-1"])'))
        .filter((element) => !element.hasAttribute('disabled'));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const submit = (event) => {
    event?.preventDefault();
    const value = query.trim();
    if (!value) return;
    setDesktopOpen(false);
    closeMobile(false);
    router.push(`/shop?q=${encodeURIComponent(value)}`);
  };

  const openSuggestion = (product) => {
    setDesktopOpen(false);
    closeMobile(false);
    router.push(`/shop?q=${encodeURIComponent(product.name)}`);
  };

  const closeMobile = (restoreFocus = true) => {
    setMobileOpen(false);
    setSuggestions([]);
    setActiveIndex(-1);
    if (restoreFocus) window.setTimeout(() => mobileTriggerRef.current?.focus(), 0);
  };

  const handleKeys = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      setSuggestions([]);
      setActiveIndex(-1);
      return;
    }
    if (!suggestions.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % suggestions.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + suggestions.length) % suggestions.length);
    } else if (event.key === 'Enter' && activeIndex >= 0) {
      event.preventDefault();
      openSuggestion(suggestions[activeIndex]);
    }
  };

  const suggestionsList = (inputId) => suggestions.length > 0 ? (
    <div
      id={`${inputId}-suggestions`}
      role="listbox"
      className="absolute left-0 right-0 top-full z-50 mt-2 border border-ink/15 bg-paper shadow-lg"
    >
      {suggestions.map((product, index) => (
        <button
          key={product.id}
          type="button"
          role="option"
          aria-selected={activeIndex === index}
          onMouseEnter={() => setActiveIndex(index)}
          onClick={() => openSuggestion(product)}
          className={`flex w-full items-center gap-3 px-3 py-2 text-left ${activeIndex === index ? 'bg-blush' : 'hover:bg-blush'}`}
        >
          <span className="h-10 w-10 shrink-0 border border-ink/10" style={{ backgroundColor: product.color }} aria-hidden="true" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm">{product.name}</span>
            <span className="block text-xs text-soft">{formatPrice(product.price)}</span>
          </span>
        </button>
      ))}
    </div>
  ) : null;

  return (
    <>
      <div className="hidden items-center md:flex">
        {desktopOpen ? (
          <form onSubmit={submit} className="relative" role="search">
            <label htmlFor="desktop-search" className="sr-only">Hledat produkty</label>
            <input
              ref={desktopInputRef}
              id="desktop-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={handleKeys}
              aria-label="Hledat produkty"
              aria-controls="desktop-search-suggestions"
              aria-expanded={suggestions.length > 0}
              aria-autocomplete="list"
              className="h-10 w-44 rounded-none border border-ink/20 bg-paper pl-3 pr-10 text-sm outline-none focus:border-ink"
            />
            <button type="submit" className="absolute right-0 top-0 flex h-10 w-10 items-center justify-center" aria-label="Vyhledat">
              <SearchIcon />
            </button>
            {suggestionsList('desktop-search')}
          </form>
        ) : (
          <button type="button" onClick={() => setDesktopOpen(true)} className="flex h-10 w-10 items-center justify-center" aria-label="Otevřít vyhledávání">
            <SearchIcon />
          </button>
        )}
      </div>

      <button
        ref={mobileTriggerRef}
        type="button"
        onClick={() => setMobileOpen(true)}
        className="flex h-10 w-10 items-center justify-center md:hidden"
        aria-label="Otevřít vyhledávání"
        aria-expanded={mobileOpen}
      >
        <SearchIcon />
      </button>

      {mobileOpen && (
        <div ref={overlayRef} role="dialog" aria-modal="true" aria-label="Vyhledávání" className="fixed inset-0 z-[60] bg-paper md:hidden">
          <div className="wrap flex h-16 items-center gap-3 border-b border-ink/10">
            <form onSubmit={submit} className="relative flex-1" role="search">
              <label htmlFor="mobile-search" className="sr-only">Hledat produkty</label>
              <input
                ref={mobileInputRef}
                id="mobile-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleKeys}
                aria-label="Hledat produkty"
                aria-controls="mobile-search-suggestions"
                aria-expanded={suggestions.length > 0}
                aria-autocomplete="list"
                className="h-11 w-full border border-ink/20 bg-paper px-3 pr-11 text-base outline-none focus:border-ink"
              />
              <button type="submit" className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center" aria-label="Vyhledat">
                <SearchIcon />
              </button>
            </form>
            <button type="button" onClick={() => closeMobile()} className="h-11 text-sm" aria-label="Zavřít vyhledávání">Zavřít</button>
          </div>
          <div className="wrap relative">
            {suggestionsList('mobile-search')}
          </div>
        </div>
      )}
    </>
  );
}
