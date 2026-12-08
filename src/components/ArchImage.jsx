import { useState } from 'react'

/**
 * Editorial image wrapper with a warm stone placeholder and smooth load reveal.
 */
export function ArchImage({ src, alt, className = '', containerClassName = '', priority = false }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-[#E9E6DF] ${containerClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#EAE7E0] via-[#E3DFD6] to-[#EAE7E0] animate-pulse"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-all duration-700 ease-out ${
          loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.015]'
        } ${className}`}
      />
    </div>
  )
}
