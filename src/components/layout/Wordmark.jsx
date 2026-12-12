import { Link } from 'react-router'
import { site } from '../../config/site'
import { cn } from '../../lib/cn'
import logo from '../../assets/image/ekatra-logo.png'

// Client logo with a small gold tagline.
export function Wordmark({ className, light }) {
  return (
    <Link to="/" className={cn('inline-flex flex-col items-center leading-none', className)} aria-label={`${site.name} home`}>
      <img
        src={logo}
        alt={site.name}
        className={cn(
          'h-11 w-auto lg:h-14',
          // PNG has a white background: multiply drops it on light surfaces;
          // on dark surfaces invert to a light mark and screen out the black.
          light ? 'mix-blend-screen [filter:grayscale(1)_invert(1)_brightness(1.15)]' : 'mix-blend-multiply'
        )}
      />
      <span className={cn('caps mt-1 text-[8.5px] tracking-[0.32em] lg:text-[9.5px]', light ? 'text-gold-soft' : 'text-gold')}>
        {site.tagline}
      </span>
    </Link>
  )
}
