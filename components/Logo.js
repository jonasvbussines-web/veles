import Image from 'next/image';
import Link from 'next/link';

const variants = {
  header: '/brand/veles_header_logo.png',
  symbol: '/brand/veles_symbol.png',
  full: '/brand/veles_full_logo.png',
};

export default function Logo({ variant = 'header', priority = false, className = '' }) {
  const classNames = {
    header: 'h-12 w-auto object-contain max-[419px]:hidden min-[640px]:h-[72px] lg:h-[88px]',
    symbol: 'hidden h-11 w-11 object-contain max-[419px]:block',
    full: 'w-auto max-w-full object-contain',
  };

  return (
    <Link href="/" className="inline-flex shrink-0 items-center" aria-label="veles, domů">
      <Image
        src={variants[variant]}
        alt="veles"
        width={variant === 'header' ? 1094 : variant === 'symbol' ? 512 : 1460}
        height={variant === 'header' ? 394 : variant === 'symbol' ? 512 : 760}
        sizes={variant === 'header' ? '(min-width: 1024px) 244px, (min-width: 640px) 200px, 133px' : variant === 'symbol' ? '44px' : '220px'}
        priority={priority}
        className={`${classNames[variant]} ${className}`}
      />
      {variant === 'header' && (
        <Image
          src={variants.symbol}
          alt=""
          aria-hidden="true"
          width={512}
          height={512}
          sizes="44px"
          priority={priority}
          className="hidden h-11 w-11 object-contain max-[419px]:block"
        />
      )}
    </Link>
  );
}
