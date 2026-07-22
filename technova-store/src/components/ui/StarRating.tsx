'use client'

import { Star } from 'lucide-react'
import './StarRating.css'

/** Fractional star rating (supports e.g. 4.5). */
export default function StarRating({
  value,
  size = 16,
  showValue = true,
}: {
  value: number
  size?: number
  showValue?: boolean
}) {
  return (
    <div className="sr" aria-label={`Rated ${value} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => {
        const fill = Math.min(1, Math.max(0, value - i))
        return (
          <span key={i} className="sr-wrap">
            <Star size={size} className="sr-star" strokeWidth={1.5} />
            <span className="sr-fill" style={{ width: `${fill * 100}%` }}>
              <Star size={size} className="sr-star filled" strokeWidth={1.5} />
            </span>
          </span>
        )
      })}
      {showValue && <span className="sr-num">({value.toFixed(1)})</span>}
    </div>
  )
}
