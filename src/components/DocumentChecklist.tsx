import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, RotateCcw, ArrowRight } from 'lucide-react';
import {
  CHECKLIST_CATEGORIES,
  type ChecklistCategoryId,
  type ChecklistItem,
} from '../data/passportData';

interface DocumentChecklistProps {
  activeCategory: ChecklistCategoryId;
  onChangeCategory: (category: ChecklistCategoryId) => void;
  onRequestAssistanceForCategory: (serviceLabel: string) => void;
}

const STORAGE_KEY = 'mv_passport_checklist_v1';

export function DocumentChecklist({
  activeCategory,
  onChangeCategory,
  onRequestAssistanceForCategory,
}: DocumentChecklistProps) {
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedMap]);

  const currentData = useMemo(
    () =>
      CHECKLIST_CATEGORIES.find((cat) => cat.id === activeCategory) ??
      CHECKLIST_CATEGORIES[0],
    [activeCategory]
  );

  const totalItems = currentData.items.length;
  const checkedCount = currentData.items.filter((item) => Boolean(checkedMap[item.id])).length;
  const progressPercent = totalItems > 0 ? Math.round((checkedCount / totalItems) * 100) : 0;

  const groupedItems = useMemo(() => {
    const groups: Array<{
      name: ChecklistItem['group'];
      items: ChecklistItem[];
    }> = [
      { name: 'Identity Proof', items: [] },
      { name: 'Address Proof', items: [] },
      { name: 'Supporting Documents', items: [] },
    ];
    for (const item of currentData.items) {
      const target = groups.find((g) => g.name === item.group);
      if (target) {
        target.items.push(item);
      }
    }
    return groups.filter((g) => g.items.length > 0);
  }, [currentData]);

  const toggleItem = (id: string) => {
    setCheckedMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const resetCurrentCategory = () => {
    setCheckedMap((prev) => {
      const next = { ...prev };
      for (const item of currentData.items) {
        delete next[item.id];
      }
      return next;
    });
  };

  const handleCopyChecklist = async () => {
    const lines = [
      `M V Passport Services — ${currentData.fullTitle}`,
      '',
      ...currentData.items.map((item) => {
        const mark = checkedMap[item.id] ? '[x]' : '[ ]';
        const req = item.mandatory ? 'Mandatory' : 'If applicable';
        return `${mark} ${item.label} (${req})`;
      }),
      '',
      `Desk Tip: ${currentData.tip}`,
      'Office: Opposite Sai Baba Temple, Secunderabad · +91 84011 73484',
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="checklist" className="py-10 sm:py-12 bg-[#F4F1EA]/70 border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#9A5B13] mb-1.5">
              Pre-Visit Document Preparation
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1E36] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Document checklist by application type.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md">
            Tick documents ready to carry. Your checklist progress is saved locally.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Passport application types"
          className="flex items-center gap-1.5 p-1.5 bg-white border border-slate-200 rounded-xl overflow-x-auto mb-4"
        >
          {CHECKLIST_CATEGORIES.map((category) => {
            const isSelected = category.id === activeCategory;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => onChangeCategory(category.id)}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#0F1E36] text-[#FAF9F6]'
                    : 'text-slate-600 hover:text-[#0F1E36] hover:bg-slate-50'
                }`}
              >
                {category.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Checklist Panel */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#0F1E36]">
                {currentData.fullTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5 max-w-[65ch]">
                {currentData.summary}
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
              <span className="font-mono tabular-nums text-xs sm:text-sm font-medium text-[#0F1E36]">
                {checkedCount} of {totalItems} ready ({progressPercent}%)
              </span>
              <div className="w-full sm:w-44 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#0F1E36] transition-transform duration-200 origin-left"
                  style={{ transform: `scaleX(${progressPercent / 100})` }}
                />
              </div>
            </div>
          </div>

          {/* Grouped Checkable Items */}
          <div className="py-4 space-y-4">
            {groupedItems.map((group) => (
              <div key={group.name}>
                <h4 className="text-xs font-semibold text-slate-500 mb-2">{group.name}</h4>
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                  {group.items.map((item) => {
                    const isChecked = Boolean(checkedMap[item.id]);
                    return (
                      <label
                        key={item.id}
                        className={`flex items-start gap-3 px-3.5 py-2.5 cursor-pointer transition-colors duration-150 ${
                          isChecked ? 'bg-[#FAF9F6]' : 'bg-white hover:bg-slate-50/70'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleItem(item.id)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 w-4.5 h-4.5 rounded flex items-center justify-center border transition-colors duration-150 shrink-0 ${
                            isChecked
                              ? 'bg-[#0F1E36] border-[#0F1E36] text-[#FAF9F6]'
                              : 'bg-white border-slate-300'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3" />}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span
                              className={`text-xs sm:text-sm font-medium transition-colors ${
                                isChecked ? 'text-slate-500 line-through' : 'text-slate-900'
                              }`}
                            >
                              {item.label}
                            </span>
                            <span className="text-xs text-slate-500 whitespace-nowrap">
                              {item.mandatory ? 'Mandatory' : 'If applicable'}
                            </span>
                          </div>
                          {item.note && (
                            <p className="text-xs text-slate-500 mt-0.5">{item.note}</p>
                          )}
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Desk Guidance + Actions */}
          <div className="pt-4 border-t border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <p className="text-xs text-slate-600 max-w-2xl">
              <strong className="font-semibold text-[#0F1E36]">Consultant Note: </strong>
              {currentData.tip}
            </p>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyChecklist}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:border-slate-400 hover:text-[#0F1E36] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#9A5B13]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-500" />
                    <span>Copy List</span>
                  </>
                )}
              </button>

              {checkedCount > 0 && (
                <button
                  type="button"
                  onClick={resetCurrentCategory}
                  className="inline-flex items-center gap-1 min-h-[38px] px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-[#0F1E36] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onRequestAssistanceForCategory(currentData.linkedServiceTitle)}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 text-xs font-semibold text-[#FAF9F6] bg-[#0F1E36] hover:bg-[#182D4F] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Get Help With This</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
