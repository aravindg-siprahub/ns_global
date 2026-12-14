import Image from 'next/image';
import { cn } from '@/lib/utils';

/**
 * Compact square mark for tight spaces — uses the NS Global Tech brand icon.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/logo.png"
      alt=""
      width={600}
      height={600}
      aria-hidden
      className={cn('h-9 w-9 shrink-0 rounded-lg object-cover', className)}
    />
  );
}

/** Primary brand logo for header and navigation */
export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="/brand-logo.png"
      alt="NS Global Tech"
      width={1006}
      height={792}
      priority
      className={cn('h-11 w-auto shrink-0 rounded-md object-contain', className)}
    />
  );
}
