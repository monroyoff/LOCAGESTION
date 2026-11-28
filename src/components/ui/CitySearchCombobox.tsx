'use client';

import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { Search, MapPin, Check, X, ChevronDown, Sparkles } from 'lucide-react';
import { COUNTRIES_CITIES } from '@/lib/data/mock-data';

export interface CitySearchComboboxProps {
  value: string;
  onChange: (city: string) => void;
  country?: string;
  cities?: string[];
  placeholder?: string;
  allowAll?: boolean;
  allLabel?: string;
  allowCustom?: boolean;
  className?: string;
  inputClassName?: string;
  disabled?: boolean;
  id?: string;
  theme?: 'light' | 'dark';
  required?: boolean;
  icon?: 'search' | 'pin';
}

function normalizeStr(str: string): string {
  return (str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function CitySearchCombobox({
  value,
  onChange,
  country,
  cities: propCities,
  placeholder = 'Rechercher ou choisir une ville...',
  allowAll = false,
  allLabel = '📍 Toutes les villes',
  allowCustom = false,
  className = '',
  inputClassName = '',
  disabled = false,
  id,
  theme = 'light',
  required = false,
  icon = 'search',
}: CitySearchComboboxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  // Résolution de la liste des villes pour le pays donné ou override explicite
  const baseCities = useMemo(() => {
    if (propCities && propCities.length > 0) {
      return propCities;
    }
    if (country) {
      const match =
        COUNTRIES_CITIES[country] ||
        Object.entries(COUNTRIES_CITIES).find(
          ([k]) => k.toLowerCase() === country.toLowerCase()
        )?.[1];
      if (match?.cities && match.cities.length > 0) {
        return match.cities;
      }
    }
    // Fallback : toutes les villes connues
    const all = new Set(Object.values(COUNTRIES_CITIES).flatMap((c) => c.cities));
    return Array.from(all).sort((a, b) => a.localeCompare(b, 'fr'));
  }, [propCities, country]);

  // Synchronisation initiale et lors des changements de valeur externe
  useEffect(() => {
    if (!isOpen) {
      if (allowAll && (!value || value === 'all')) {
        setSearchQuery(allLabel);
      } else {
        setSearchQuery(value || '');
      }
    }
  }, [value, allowAll, allLabel, isOpen]);

  // Filtrage intelligent avec calcul des correspondances
  const filteredOptions = useMemo(() => {
    const q = normalizeStr(searchQuery);

    // Si le champ est ouvert et que le texte affiché est exactement le libellé "Toutes les villes" ou la valeur actuelle,
    // on affiche toutes les options sans filtrer agressivement tant que l'utilisateur n'a pas tapé un nouveau texte
    const isShowingCurrentSelection =
      (allowAll && (searchQuery === allLabel || searchQuery === 'all')) ||
      searchQuery === value;

    let matched = baseCities;
    if (q && !isShowingCurrentSelection) {
      matched = baseCities.filter((city) => {
        const normCity = normalizeStr(city);
        return normCity.includes(q);
      });

      // Tri préférentiel : les villes commençant par la requête en premier
      matched.sort((a, b) => {
        const aNorm = normalizeStr(a);
        const bNorm = normalizeStr(b);
        const aStarts = aNorm.startsWith(q);
        const bStarts = bNorm.startsWith(q);
        if (aStarts && !bStarts) return -1;
        if (!aStarts && bStarts) return 1;
        return a.localeCompare(b, 'fr');
      });
    }

    return matched;
  }, [baseCities, searchQuery, allLabel, value, allowAll]);

  // Vérification de présence exacte pour la saisie libre
  const exactMatchExists = useMemo(() => {
    if (!searchQuery.trim()) return true;
    const q = normalizeStr(searchQuery);
    return baseCities.some((c) => normalizeStr(c) === q);
  }, [baseCities, searchQuery]);

  // Fermeture lors d'un clic en dehors du composant
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setActiveIndex(-1);
        // Réinitialise le texte affiché selon la valeur réelle
        if (allowAll && (!value || value === 'all')) {
          setSearchQuery(allLabel);
        } else {
          setSearchQuery(value || '');
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [allowAll, allLabel, value]);

  // Sélection d'une ville
  const handleSelect = useCallback(
    (city: string) => {
      onChange(city);
      if (allowAll && city === 'all') {
        setSearchQuery(allLabel);
      } else {
        setSearchQuery(city);
      }
      setIsOpen(false);
      setActiveIndex(-1);
    },
    [onChange, allowAll, allLabel]
  );

  // Gestion du focus sur l'input
  const handleInputFocus = () => {
    if (disabled) return;
    setIsOpen(true);
    // Si l'utilisateur clique alors que la valeur est déjà renseignée, sélectionner le texte pour taper vite
    setTimeout(() => {
      inputRef.current?.select();
    }, 50);
  };

  // Effacer la sélection ou la recherche
  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (disabled) return;
    if (allowAll) {
      handleSelect('all');
    } else {
      onChange('');
      setSearchQuery('');
    }
    inputRef.current?.focus();
    setIsOpen(true);
  };

  // Clavier : Navigation dans les options
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;

    if (!isOpen) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter') {
        e.preventDefault();
        setIsOpen(true);
        return;
      }
    }

    const totalOptions = (allowAll ? 1 : 0) + filteredOptions.length + (allowCustom && !exactMatchExists && searchQuery.trim() ? 1 : 0);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => {
        const next = prev + 1 >= totalOptions ? 0 : prev + 1;
        scrollIndexIntoView(next);
        return next;
      });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => {
        const next = prev - 1 < 0 ? totalOptions - 1 : prev - 1;
        scrollIndexIntoView(next);
        return next;
      });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIndex >= 0) {
        // Résolution de l'option sélectionnée au clavier
        let currentIndex = 0;
        if (allowAll) {
          if (activeIndex === 0) {
            handleSelect('all');
            return;
          }
          currentIndex++;
        }
        const cityIndex = activeIndex - currentIndex;
        if (cityIndex >= 0 && cityIndex < filteredOptions.length) {
          handleSelect(filteredOptions[cityIndex]);
          return;
        }
        // Option saisie libre en bas
        if (allowCustom && !exactMatchExists && searchQuery.trim()) {
          handleSelect(searchQuery.trim());
          return;
        }
      } else if (filteredOptions.length > 0) {
        // Si aucun index mais que l'utilisateur tape et appuie sur Entrée, choisir le 1er match
        handleSelect(filteredOptions[0]);
      } else if (allowCustom && searchQuery.trim()) {
        handleSelect(searchQuery.trim());
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setIsOpen(false);
      setActiveIndex(-1);
      if (allowAll && (!value || value === 'all')) {
        setSearchQuery(allLabel);
      } else {
        setSearchQuery(value || '');
      }
    }
  };

  const scrollIndexIntoView = (index: number) => {
    if (!listRef.current) return;
    const items = listRef.current.querySelectorAll('[data-combobox-item]');
    const target = items[index] as HTMLElement;
    if (target) {
      target.scrollIntoView({ block: 'nearest' });
    }
  };

  const isDark = theme === 'dark';

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {/* CHAMP DE RECHERCHE PRINCIPAL */}
      <div className="relative flex items-center">
        <div className="absolute left-3.5 pointer-events-none flex items-center text-slate-400">
          {icon === 'pin' ? (
            <MapPin className={`w-4 h-4 ${isDark ? 'text-brand-400' : 'text-brand-600'}`} />
          ) : (
            <Search className={`w-4 h-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
          )}
        </div>

        <input
          ref={inputRef}
          id={id}
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-autocomplete="list"
          autoComplete="off"
          disabled={disabled}
          required={required}
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setIsOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={handleInputFocus}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`w-full pl-10 pr-16 py-2.5 rounded-2xl text-xs font-bold transition-all outline-none ${
            isDark
              ? 'bg-white/5 border border-white/15 text-white placeholder-slate-500 focus:bg-white/10 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'
              : 'bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'
          } ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-text'} ${inputClassName}`}
        />

        {/* ACTIONS DROITE : EFFACER + CHEVRON */}
        <div className="absolute right-2.5 flex items-center gap-1">
          {searchQuery && !disabled && (
            <button
              type="button"
              onClick={handleClear}
              className={`p-1 rounded-lg transition-colors cursor-pointer ${
                isDark
                  ? 'text-slate-400 hover:text-white hover:bg-white/10'
                  : 'text-slate-400 hover:text-slate-700 hover:bg-slate-200/60'
              }`}
              title="Effacer la saisie"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            tabIndex={-1}
            disabled={disabled}
            onClick={() => {
              if (isOpen) {
                setIsOpen(false);
              } else {
                inputRef.current?.focus();
                setIsOpen(true);
              }
            }}
            className={`p-1 rounded-lg transition-transform text-slate-400 ${
              isOpen ? 'rotate-180 text-brand-600' : ''
            }`}
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* POPUP DÉROULANT DES SUGGESTIONS */}
      {isOpen && !disabled && (
        <div
          className={`absolute left-0 right-0 top-full mt-1.5 z-60 rounded-2xl border shadow-2xl backdrop-blur-md overflow-hidden animate-in fade-in zoom-in-95 duration-150 ${
            isDark
              ? 'bg-slate-900/95 border-slate-700 text-white divide-y divide-slate-800'
              : 'bg-white border-slate-200 text-slate-900 divide-y divide-slate-100'
          }`}
        >
          {/* En-tête informatif rapide */}
          <div
            className={`px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider flex items-center justify-between ${
              isDark ? 'bg-slate-800/80 text-slate-400' : 'bg-slate-50 text-slate-500'
            }`}
          >
            <span>
              {country ? `Localités de ${country}` : 'Villes & Communes'}
            </span>
            <span>
              {filteredOptions.length} résultat{filteredOptions.length > 1 ? 's' : ''}
            </span>
          </div>

          {/* LISTE DÉROULANTE SCROLLABLE */}
          <ul
            ref={listRef}
            role="listbox"
            className="max-h-56 overflow-y-auto py-1 scrollbar-thin scrollbar-thumb-slate-300"
          >
            {/* OPTION : TOUTES LES VILLES (Si activée pour les filtres) */}
            {allowAll && (
              <li
                data-combobox-item
                role="option"
                aria-selected={value === 'all'}
                onClick={() => handleSelect('all')}
                className={`px-3.5 py-2 text-xs font-bold flex items-center justify-between cursor-pointer transition-colors ${
                  value === 'all'
                    ? isDark
                      ? 'bg-brand-500/20 text-brand-300 font-black'
                      : 'bg-brand-50 text-brand-700 font-black'
                    : activeIndex === 0
                    ? isDark
                      ? 'bg-white/10 text-white'
                      : 'bg-slate-100 text-slate-900'
                    : isDark
                    ? 'hover:bg-white/5 text-slate-200'
                    : 'hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span>{allLabel}</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-slate-200/50 text-slate-600">
                    {baseCities.length}
                  </span>
                </div>
                {value === 'all' && <Check className="w-3.5 h-3.5 text-brand-600" />}
              </li>
            )}

            {/* LISTE DES VILLES CORRESPONDANTES */}
            {filteredOptions.map((city, idx) => {
              const itemIndex = (allowAll ? 1 : 0) + idx;
              const isSelected = value.toLowerCase() === city.toLowerCase();
              const isKeyboardActive = activeIndex === itemIndex;

              return (
                <li
                  key={city}
                  data-combobox-item
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(city)}
                  className={`px-3.5 py-2 text-xs font-bold flex items-center justify-between cursor-pointer transition-colors ${
                    isSelected
                      ? isDark
                        ? 'bg-brand-500/20 text-brand-300 font-black'
                        : 'bg-emerald-50 text-emerald-800 font-black'
                      : isKeyboardActive
                      ? isDark
                        ? 'bg-white/10 text-white'
                        : 'bg-slate-100 text-slate-900'
                      : isDark
                      ? 'hover:bg-white/5 text-slate-200'
                      : 'hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <MapPin
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isSelected
                          ? 'text-emerald-600'
                          : isDark
                          ? 'text-slate-500'
                          : 'text-slate-400'
                      }`}
                    />
                    <span className="truncate">{city}</span>
                  </div>

                  {isSelected && (
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  )}
                </li>
              );
            })}

            {/* AUCUN RÉSULTAT */}
            {filteredOptions.length === 0 && !allowCustom && (
              <li className="px-4 py-4 text-center text-xs text-slate-400 space-y-1">
                <p className="font-bold">Aucune ville trouvée</p>
                <p className="text-[11px] text-slate-500">
                  Vérifiez l'orthographe du nom recherché.
                </p>
              </li>
            )}

            {/* OPTION : SAISIE LIBRE D'UNE NOUVELLE VILLE */}
            {allowCustom && searchQuery.trim() && !exactMatchExists && (
              <li
                data-combobox-item
                role="option"
                onClick={() => handleSelect(searchQuery.trim())}
                className={`px-3.5 py-2.5 text-xs font-bold flex items-center justify-between cursor-pointer border-t ${
                  isDark
                    ? 'border-slate-800 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300'
                    : 'border-slate-100 bg-amber-50 hover:bg-amber-100/70 text-amber-900'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>
                    Utiliser <strong className="underline">"{searchQuery.trim()}"</strong> (Saisie libre)
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-200 text-amber-800">
                  Personnalisé
                </span>
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
