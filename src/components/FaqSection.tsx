import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ChevronDown,
  HelpCircle,
  Search,
} from 'lucide-react';
import {
  FAQ_CATEGORIES,
  FAQ_DISCLAIMER,
  FAQ_ITEMS,
  type FaqCategoryId,
} from '../data/faqs';

export const FaqSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | FaqCategoryId>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [openNumbers, setOpenNumbers] = useState<number[]>([1, 5, 16, 25]);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'ALL' || item.categoryId === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        item.question,
        ...item.paragraphs,
        ...(item.bullets ?? []),
        item.closingParagraph ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, searchQuery]);

  const groupedCategories = useMemo(() => {
    return FAQ_CATEGORIES.map((cat) => ({
      ...cat,
      items: filteredFaqs.filter((item) => item.categoryId === cat.id),
    })).filter((group) => group.items.length > 0);
  }, [filteredFaqs]);

  const toggleItem = (num: number) => {
    setOpenNumbers((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]
    );
  };

  const allVisibleOpen =
    filteredFaqs.length > 0 && filteredFaqs.every((item) => openNumbers.includes(item.number));

  const toggleAllVisible = () => {
    if (allVisibleOpen) {
      const visibleSet = new Set(filteredFaqs.map((i) => i.number));
      setOpenNumbers((prev) => prev.filter((n) => !visibleSet.has(n)));
    } else {
      setOpenNumbers((prev) => Array.from(new Set([...prev, ...filteredFaqs.map((i) => i.number)])));
    }
  };

  const renderTextWithLinks = (text: string) => {
    // Turn official HaloPay emails, phone, and website into clickable links cleanly
    const parts = text.split(
      /(partnerships@halopay\.in|talent@halopay\.in|\+91 8074326739|https:\/\/talent\.halopay\.in)/g
    );
    return parts.map((part, idx) => {
      if (part === 'partnerships@halopay.in' || part === 'talent@halopay.in') {
        return (
          <a
            key={idx}
            href={`mailto:${part}`}
            className="font-semibold text-[#1E4E8C] underline underline-offset-2 hover:text-[#0B1B34]"
          >
            {part}
          </a>
        );
      }
      if (part === '+91 8074326739') {
        return (
          <a
            key={idx}
            href="tel:+918074326739"
            className="font-semibold text-[#0B1B34] underline underline-offset-2 hover:text-[#1E4E8C]"
          >
            {part}
          </a>
        );
      }
      if (part === 'https://talent.halopay.in') {
        return (
          <a
            key={idx}
            href={part}
            className="font-semibold text-[#1E4E8C] underline underline-offset-2 hover:text-[#0B1B34]"
          >
            {part}
          </a>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  return (
    <section id="faqs" className="border-b border-slate-200 bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#1E4E8C] uppercase">
              <HelpCircle className="h-4 w-4" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="mt-2.5 text-3xl font-bold text-[#0B1B34] sm:text-4xl">
              Frequently Asked Questions (FAQs)
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Clear, transparent answers for international employers, European recruitment
              agencies, and Indian candidates regarding HaloPay Talent Resource&rsquo;s recruitment
              scope, preparation process, visas, safety, and documentation.
            </p>
          </div>

          {/* Search & Expand Toggle */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 25 FAQs..."
                aria-label="Search Frequently Asked Questions"
                className="w-full rounded-md border border-slate-300 bg-white py-2 pr-3.5 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20 sm:w-64"
              />
            </div>
            <button
              type="button"
              onClick={toggleAllVisible}
              className="rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B1B34] transition-colors hover:bg-slate-50 cursor-pointer shrink-0"
            >
              {allVisibleOpen ? 'Collapse All' : 'Expand All'}
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="FAQ categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'ALL'}
            onClick={() => setSelectedCategory('ALL')}
            className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              selectedCategory === 'ALL'
                ? 'border-[#0B1B34] bg-[#0B1B34] text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
            }`}
          >
            All Categories ({FAQ_ITEMS.length})
          </button>
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'border-[#0B1B34] bg-[#0B1B34] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
              }`}
            >
              {cat.id}. {cat.shortLabel}
            </button>
          ))}
        </div>

        {/* Grouped FAQ Accordions */}
        <div className="mt-10 space-y-10">
          {groupedCategories.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
              No FAQs matched &ldquo;{searchQuery}&rdquo;. Try clearing your search filter or
              browsing all categories.
            </div>
          ) : (
            groupedCategories.map((group) => (
              <div key={group.id}>
                <h3 className="font-display text-lg font-bold text-[#0B1B34] pb-3 border-b border-slate-200">
                  {group.label}
                </h3>
                <div className="mt-4 space-y-3">
                  {group.items.map((item) => {
                    const isOpen = openNumbers.includes(item.number);
                    return (
                      <div
                        key={item.number}
                        className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-slate-300"
                      >
                        <button
                          type="button"
                          onClick={() => toggleItem(item.number)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                        >
                          <span className="flex items-start gap-3">
                            <span className="mt-0.5 font-mono text-xs font-bold text-[#1E4E8C] shrink-0">
                              {String(item.number).padStart(2, '0')}.
                            </span>
                            <span className="font-display text-[15px] font-semibold text-[#0B1B34]">
                              {item.question}
                            </span>
                          </span>
                          <ChevronDown
                            className={`h-4.5 w-4.5 shrink-0 text-slate-500 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#0B1B34]' : ''
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="border-t border-slate-100 bg-slate-50/50 px-5 pt-4 pb-5 pl-12 text-sm leading-relaxed text-slate-700 space-y-3">
                            {item.paragraphs.map((p, idx) => (
                              <p key={idx}>{renderTextWithLinks(p)}</p>
                            ))}

                            {item.bullets && (
                              <ul className="space-y-1.5 pt-0.5">
                                {item.bullets.map((bullet) => (
                                  <li key={bullet} className="flex items-start gap-2.5">
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E4E8C]" />
                                    <span>{renderTextWithLinks(bullet)}</span>
                                  </li>
                                ))}
                              </ul>
                            )}

                            {item.closingParagraph && (
                              <p className="pt-0.5 text-slate-600">
                                {renderTextWithLinks(item.closingParagraph)}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Official General Recruitment Disclaimer */}
        <div className="mt-12 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#0B1B34]" />
            <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">
              <strong className="font-semibold text-[#0B1B34]">Disclaimer:</strong>{' '}
              {FAQ_DISCLAIMER}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
