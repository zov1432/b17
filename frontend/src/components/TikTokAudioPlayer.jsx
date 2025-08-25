import React from 'react';
import { Play, Pause, Music, Volume2, VolumeX } from 'lucide-react';
import useAutoplay from '../hooks/useAutoplay';

const TikTokAudioPlayer = ({ 
  music, 
  className = '', 
  autoplay = true, 
  showControls = true,
  compact = false,
  hideTitle = false,
  customSize = '',
  onPlayStatusChange = null
}) => {
  const { 
    elementRef, 
    audioRef, 
    isIntersecting, 
    isPlaying, 
    manualPlay, 
    hasUserInteracted 
  } = useAutoplay(music, autoplay);

  // Notificar cambios de estado de reproducción
  React.useEffect(() => {
    if (onPlayStatusChange) {
      onPlayStatusChange(isPlaying);
    }
  }, [isPlaying, onPlayStatusChange]);

  if (!music) return null;

  if (compact) {
    // Compact version for mobile TikTok view
    return (
      <div ref={elementRef} className={`relative ${className}`}>
        {/* Hidden audio element */}
        {music.url && !music.isOriginal && (
          <audio 
            ref={audioRef} 
            preload="metadata"
            className="hidden"
          />
        )}

        {/* Compact music display */}
        <div 
          className="flex items-center gap-2 text-white"
          onClick={showControls ? manualPlay : undefined}
        >
          {/* Album art */}
          <div className={`
            relative w-8 h-8 rounded-full overflow-hidden border-2 border-white/30 flex-shrink-0
            ${isPlaying ? 'animate-spin' : ''}
            ${showControls ? 'cursor-pointer hover:scale-110' : ''}
            transition-transform duration-200
          `}>
            {music.cover ? (
              <img 
                src={music.cover} 
                alt={music.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Music className="w-4 h-4 text-white" />
              </div>
            )}
            
            {/* Play/pause overlay */}
            {showControls && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                {isPlaying ? (
                  <Pause className="w-3 h-3 text-white" />
                ) : (
                  <Play className="w-3 h-3 text-white ml-0.5" />
                )}
              </div>
            )}

            {/* Playing indicator */}
            {isPlaying && (
              <div className="absolute -top-1 -right-1">
                <div className="w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse" />
              </div>
            )}
          </div>

          {/* Music info */}
          <div className="flex-1 min-w-0">
            <div className={`
              text-sm font-medium truncate
              ${isPlaying ? 'animate-pulse' : ''}
            `}>
              🎵 {music.title} - {music.artist}
            </div>
            {!hasUserInteracted && (
              <div className="text-xs text-white/60">
                Toca para activar sonido
              </div>
            )}
          </div>

          {/* Audio indicator */}
          <div className="flex-shrink-0">
            {hasUserInteracted ? (
              <Volume2 className="w-4 h-4 text-white/60" />
            ) : (
              <VolumeX className="w-4 h-4 text-white/60" />
            )}
          </div>
        </div>

        {/* Autoplay status indicator (dev only) */}
        {process.env.NODE_ENV === 'development' && (
          <div className="absolute -bottom-4 left-0 text-xs text-white/40">
            {isIntersecting ? '👁️' : ''} {isPlaying ? '▶️' : '⏸️'}
          </div>
        )}
      </div>
    );
  }

  // Full version for regular feed
  return (
    <div ref={elementRef} className={`bg-black/60 backdrop-blur-sm rounded-xl p-3 border border-white/20 ${className}`}>
      {/* Hidden audio element */}
      {music.url && !music.isOriginal && (
        <audio 
          ref={audioRef} 
          preload="metadata"
          className="hidden"
        />
      )}

      <div className="flex items-center gap-3">
        {/* Album cover */}
        <div className="relative w-12 h-12 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
          <img 
            src={music.cover} 
            alt={music.title}
            className="w-full h-full object-cover"
          />
          
          {/* Play button overlay */}
          {showControls && !music.isOriginal && (
            <button
              onClick={manualPlay}
              className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200 group"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
              ) : (
                <Play className="w-4 h-4 text-white group-hover:scale-110 transition-transform ml-0.5" />
              )}
            </button>
          )}

          {/* Playing indicator */}
          {isPlaying && (
            <div className="absolute bottom-1 right-1">
              <div className="flex gap-0.5">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-0.5 bg-green-400 rounded-full animate-bounce"
                    style={{
                      height: `${Math.random() * 8 + 4}px`,
                      animationDelay: `${i * 100}ms`,
                      animationDuration: '1s'
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Autoplay indicator */}
          {autoplay && isIntersecting && (
            <div className="absolute top-1 left-1">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            </div>
          )}
        </div>

        {/* Music info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 mb-1">
            <Music className="w-3 h-3 text-white/80" />
            <span className="text-white font-semibold text-sm truncate">
              {music.title}
            </span>
          </div>
          <div className="text-white/70 text-xs truncate">
            {music.artist} {music.isOriginal && '• Original'}
          </div>
          
          {/* Category badge */}
          <div className="mt-1 flex items-center gap-2">
            <span className="inline-block bg-white/20 text-white text-xs px-2 py-0.5 rounded-full">
              {music.category}
            </span>
            {!hasUserInteracted && (
              <span className="text-xs text-yellow-300 animate-pulse">
                Toca para activar
              </span>
            )}
          </div>
        </div>

        {/* Waveform visualization */}
        <div className="hidden sm:flex items-center gap-0.5 h-8">
          {music.waveform?.slice(0, 12).map((height, index) => (
            <div
              key={index}
              className={`
                w-1 bg-white/60 rounded-full transition-all duration-100
                ${isPlaying ? 'animate-pulse' : ''}
              `}
              style={{
                height: `${height * 20 + 4}px`,
                animationDelay: isPlaying ? `${index * 50}ms` : '0ms'
              }}
            />
          ))}
        </div>

        {/* Status indicators */}
        <div className="flex flex-col items-center gap-1">
          {hasUserInteracted ? (
            <Volume2 className="w-4 h-4 text-white/60" />
          ) : (
            <VolumeX className="w-4 h-4 text-yellow-400" />
          )}
          
          {autoplay && (
            <div className="text-xs text-white/40">Auto</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TikTokAudioPlayer;