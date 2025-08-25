import React from 'react';
import { cn } from '../lib/utils';

const TikTokBottomIndicator = ({ 
  totalItems, 
  activeIndex, 
  onIndexClick,
  maxVisible = 5 
}) => {
  // Calcular el rango de índices a mostrar
  const getVisibleIndices = () => {
    if (totalItems <= maxVisible) {
      return Array.from({ length: totalItems }, (_, i) => i);
    }
    
    const start = Math.max(0, Math.min(
      activeIndex - Math.floor(maxVisible / 2),
      totalItems - maxVisible
    ));
    
    return Array.from({ length: maxVisible }, (_, i) => start + i);
  };

  const visibleIndices = getVisibleIndices();
  const activePosition = visibleIndices.indexOf(activeIndex);

  const formatNumber = (num) => {
    return (num + 1).toString().padStart(2, '0');
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[45] bg-black/95 backdrop-blur-md border-t border-white/10">
      <div className="flex items-center justify-center py-4 px-6">
        <div className="flex items-center gap-4">
          {visibleIndices.map((index, position) => {
            const isActive = index === activeIndex;
            const number = formatNumber(index);
            
            return (
              <button
                key={index}
                onClick={() => onIndexClick?.(index)}
                className={cn(
                  "transition-all duration-300 ease-out",
                  "hover:scale-110 active:scale-95",
                  "focus:outline-none focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-black",
                  isActive 
                    ? "transform scale-125" 
                    : "hover:opacity-80"
                )}
              >
                {isActive ? (
                  // Círculo destacado para el elemento activo
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-purple-500/30 border-2 border-white/20">
                      <span className="text-white font-bold text-sm">
                        {number}
                      </span>
                    </div>
                    
                    {/* Efecto de pulso */}
                    <div className="absolute inset-0 rounded-full bg-purple-400/20 animate-ping"></div>
                    
                    {/* Glow effect */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-400/40 to-pink-400/40 blur-sm"></div>
                  </div>
                ) : (
                  // Números normales
                  <div className="w-8 h-8 flex items-center justify-center">
                    <span className={cn(
                      "text-white/70 font-medium text-sm transition-colors duration-200",
                      "hover:text-white/90"
                    )}>
                      {number}
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
        
        {/* Indicador de posición total */}
        <div className="absolute right-4 flex items-center gap-2 text-white/50 text-xs">
          <span>{formatNumber(activeIndex)}</span>
          <div className="w-4 h-0.5 bg-white/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-purple-400 transition-all duration-300 ease-out"
              style={{ 
                width: `${((activeIndex + 1) / totalItems) * 100}%` 
              }}
            />
          </div>
          <span>{formatNumber(totalItems - 1)}</span>
        </div>
      </div>
      
      {/* Línea decorativa superior */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
    </div>
  );
};

export default TikTokBottomIndicator;