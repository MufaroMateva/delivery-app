import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Compass, Layers } from 'lucide-react';

interface VectorMapProps {
  interactive?: boolean;
  onLocationSelect?: (suburb: string, coords: { lat: number; lng: number }) => void;
  showRider?: boolean;
  riderProgress?: number; // 0 to 1
  destinationCoords?: { lat: number; lng: number };
}

export interface HarareSuburb {
  name: string;
  lat: number;
  lng: number;
  svgX: number; // mapped coordinates on SVG
  svgY: number;
  address: string;
}

export const SUBURBS: HarareSuburb[] = [
  { name: 'Borrowdale', lat: -17.7554, lng: 31.0983, svgX: 280, svgY: 60, address: '45 Piers Rd, Borrowdale, Harare' },
  { name: 'Mount Pleasant', lat: -17.7812, lng: 31.0375, svgX: 180, svgY: 100, address: 'Arundel Village, Mount Pleasant, Harare' },
  { name: 'Avondale', lat: -17.8032, lng: 31.0254, svgX: 140, svgY: 160, address: '22 King George Rd, Avondale, Harare' },
  { name: 'Eastlea', lat: -17.8285, lng: 31.0712, svgX: 250, svgY: 220, address: '14 Samora Machel Ave, Eastlea, Harare' },
  { name: 'CBD (City Centre)', lat: -17.8292, lng: 31.0522, svgX: 190, svgY: 230, address: 'Meikles Hotel, 3rd Street, Harare CBD' },
  { name: 'Southerton (Delta Brewery)', lat: -17.8541, lng: 31.0152, svgX: 100, svgY: 310, address: 'Delta Southerton Brewery, Harare' },
];

export default function VectorMap({
  interactive = false,
  onLocationSelect,
  showRider = false,
  riderProgress = 0,
  destinationCoords
}: VectorMapProps) {
  const [selectedSuburb, setSelectedSuburb] = useState<HarareSuburb>(SUBURBS[2]); // Default Avondale
  const brewery = SUBURBS[5]; // Southerton

  // Track coordinates and visual elements
  const activeDest = SUBURBS.find(
    s => s.lat === destinationCoords?.lat && s.lng === destinationCoords?.lng
  ) || selectedSuburb;

  // Calculate current rider position along the route (straight line or simple curved path)
  const riderX = brewery.svgX + (activeDest.svgX - brewery.svgX) * riderProgress;
  const riderY = brewery.svgY + (activeDest.svgY - brewery.svgY) * riderProgress;

  const handleSuburbClick = (suburb: HarareSuburb) => {
    if (!interactive) return;
    setSelectedSuburb(suburb);
    if (onLocationSelect) {
      onLocationSelect(suburb.name + ' - ' + suburb.address, { lat: suburb.lat, lng: suburb.lng });
    }
  };

  return (
    <div className="relative w-full h-[180px] bg-[#E8F1F5] rounded-xl overflow-hidden border border-[#D9A441]/20 shadow-inner">
      {/* Grid Pattern to emulate Map layout */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />

      {/* SVG Map Lines and Roads */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 360 360" preserveAspectRatio="xMidYMid slice">
        {/* Harare Ring Road/Major Highways Representation */}
        <path d="M 50 180 Q 180 50 310 180 T 50 180" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" className="opacity-70" />
        {/* Samora Machel Ave (East-West Highway) */}
        <line x1="20" y1="230" x2="340" y2="210" stroke="#FFFFFF" strokeWidth="3" className="opacity-80" />
        {/* Julius Nyerere Way / Sam Nujoma St */}
        <line x1="190" y1="50" x2="190" y2="330" stroke="#FFFFFF" strokeWidth="3" className="opacity-80" />
        {/* Borrowdale Road */}
        <path d="M 190 230 Q 220 140 280 60" fill="none" stroke="#FFFFFF" strokeWidth="3" className="opacity-80" />
        {/* King George Rd */}
        <path d="M 190 230 Q 150 200 140 160" fill="none" stroke="#FFFFFF" strokeWidth="2.5" className="opacity-80" />
        {/* Glenara Ave / Enterprise Rd */}
        <path d="M 250 220 Q 230 150 220 80" fill="none" stroke="#F1E4C3" strokeWidth="2" className="opacity-60" />

        {/* Route Highlight during delivery tracking */}
        {showRider && (
          <path
            d={`M ${brewery.svgX} ${brewery.svgY} L ${activeDest.svgX} ${activeDest.svgY}`}
            fill="none"
            stroke="#D9A441"
            strokeWidth="3.5"
            strokeDasharray="6,4"
            className="animate-[dash_2s_linear_infinite]"
          />
        )}

        {/* Major Water Body representation (e.g. Mukuvisi river) */}
        <path d="M 10 320 Q 120 280 200 340 T 350 300" fill="none" stroke="#A5D8F3" strokeWidth="6" className="opacity-40" />

        {/* Southerton Brewery Marker */}
        <circle cx={brewery.svgX} cy={brewery.svgY} r="7" fill="#8B1E1E" stroke="#FFFFFF" strokeWidth="2" />
        <text x={brewery.svgX - 10} y={brewery.svgY + 16} fontSize="8" fontWeight="bold" fill="#221F1D" className="bg-white/80 px-1 rounded">
          🍻 Delta Southerton
        </text>

        {/* Suburb Markers */}
        {SUBURBS.map((sub, idx) => {
          if (sub.name === 'Southerton (Delta Brewery)') return null; // handled separately

          const isSelected = activeDest.name === sub.name;

          return (
            <g
              key={sub.name}
              className={`${interactive ? 'cursor-pointer hover:scale-110 transition-transform duration-200' : ''}`}
              onClick={() => handleSuburbClick(sub)}
            >
              <circle
                cx={sub.svgX}
                cy={sub.svgY}
                r={isSelected ? '6' : '4'}
                fill={isSelected ? '#C1622D' : '#888888'}
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              <text
                x={sub.svgX + 8}
                y={sub.svgY + 3}
                fontSize="8"
                fontWeight={isSelected ? 'bold' : 'normal'}
                fill={isSelected ? '#8B1E1E' : '#444444'}
                className="bg-white/95 rounded px-1 select-none"
              >
                {sub.name}
              </text>
            </g>
          );
        })}

        {/* Active tracking marker (rider vehicle) */}
        {showRider && (
          <g transform={`translate(${riderX - 10}, ${riderY - 22})`} className="animate-bounce">
            {/* Pulsing delivery radar */}
            <circle cx="10" cy="18" r="8" fill="#D9A441" opacity="0.4" className="animate-ping" />
            {/* Custom SVG Motorbike Icon */}
            <rect width="20" height="15" rx="3" fill="#8B1E1E" stroke="#FFFFFF" strokeWidth="1" />
            <text x="4" y="11" fontSize="10">🏍️</text>
          </g>
        )}
      </svg>

      {/* Map HUD overlays */}
      <div className="absolute top-2 left-2 bg-white/95 backdrop-blur-sm border border-[#D9A441]/10 px-2 py-1 rounded text-[10px] font-medium text-[#221F1D] flex items-center gap-1 shadow-sm">
        <Compass className="w-3 h-3 text-[#D9A441] animate-pulse" />
        <span>Harare, ZW</span>
      </div>

      {interactive && (
        <div className="absolute bottom-2 inset-x-2 bg-white/95 backdrop-blur-sm border border-[#D9A441]/20 p-2 rounded-lg flex items-center gap-2 shadow-md">
          <div className="p-1 bg-[#8B1E1E]/10 rounded-full">
            <MapPin className="w-4 h-4 text-[#8B1E1E]" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] uppercase tracking-wider text-[#C1622D] font-bold">Delivery Location Drop</p>
            <p className="text-xs font-semibold text-[#221F1D] truncate">{activeDest.name}</p>
          </div>
          <span className="text-[9px] bg-[#D9A441]/20 text-[#8B1E1E] font-bold px-1.5 py-0.5 rounded">
            TAP SUBURB TO MOVE PIN
          </span>
        </div>
      )}
    </div>
  );
}
