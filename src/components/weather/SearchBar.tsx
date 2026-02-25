"use client";

import { useState, useEffect, useRef } from "react";
import { Search, MapPin, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { searchCities } from "@/services";
import type { GeocodingResult } from "@/types";

interface SearchBarProps {
  onSelectCity: (lat: number, lon: number, name: string) => void;
  onRequestLocation: () => void;
  isLoadingLocation?: boolean;
}

export function SearchBar({
  onSelectCity,
  onRequestLocation,
  isLoadingLocation,
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GeocodingResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const searchTimeout = setTimeout(async () => {
      if (query.length >= 2) {
        setIsSearching(true);
        try {
          const cities = await searchCities(query);
          setResults(cities);
          setIsOpen(cities.length > 0);
        } catch {
          setResults([]);
        } finally {
          setIsSearching(false);
        }
      } else {
        setResults([]);
        setIsOpen(false);
      }
    }, 300);

    return () => clearTimeout(searchTimeout);
  }, [query]);

  const handleSelect = (city: GeocodingResult) => {
    const displayName = city.local_names?.ko || city.name;
    onSelectCity(city.lat, city.lon, displayName);
    setQuery("");
    setIsOpen(false);
  };

  const getCityDisplayName = (city: GeocodingResult) => {
    const name = city.local_names?.ko || city.name;
    const state = city.state ? `, ${city.state}` : "";
    return `${name}${state}, ${city.country}`;
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            type="text"
            placeholder="도시 검색..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10 h-11 rounded-xl border-slate-200 bg-white shadow-sm focus:border-blue-400 focus:ring-blue-400 dark:border-slate-700 dark:bg-slate-800"
          />
          {isSearching && (
            <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-blue-500" />
          )}
        </div>
        <Button
          variant="outline"
          size="icon"
          onClick={onRequestLocation}
          disabled={isLoadingLocation}
          aria-label="현재 위치 사용"
          className="h-11 w-11 rounded-xl border-slate-200 shadow-sm hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:hover:bg-blue-950"
        >
          {isLoadingLocation ? (
            <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
          ) : (
            <MapPin className="h-4 w-4" />
          )}
        </Button>
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full z-50 mt-2 w-full rounded-xl border border-slate-200 bg-white p-2 shadow-lg dark:border-slate-700 dark:bg-slate-800">
          {results.map((city, index) => (
            <button
              key={`${city.lat}-${city.lon}-${index}`}
              onClick={() => handleSelect(city)}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors hover:bg-blue-50 dark:hover:bg-blue-950"
            >
              <MapPin className="h-4 w-4 text-blue-500" />
              <span>{getCityDisplayName(city)}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
