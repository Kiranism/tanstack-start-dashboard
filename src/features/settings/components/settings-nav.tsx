import { Icons } from '@/components/icons';
import { cn } from '@/lib/utils';
import { Link, useLocation } from '@tanstack/react-router';

export const SETTINGS_SECTIONS = [
  { title: 'Profile', url: '/dashboard/settings/profile', icon: Icons.user },
  { title: 'Account', url: '/dashboard/settings/account', icon: Icons.settings },
  { title: 'Appearance', url: '/dashboard/settings/appearance', icon: Icons.palette },
  { title: 'Notifications', url: '/dashboard/settings/notifications', icon: Icons.notification }
] as const;

/** Vertical list beside the form on desktop, a scrollable row of tabs above it on smaller screens. */
export function SettingsNav() {
  const { pathname } = useLocation();

  return (
    <nav
      aria-label='Settings'
      className='-mx-4 no-scrollbar flex gap-1 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:px-0'
    >
      {SETTINGS_SECTIONS.map(({ title, url, icon: Icon }) => {
        const active = pathname === url;
        return (
          <Link
            key={url}
            to={url}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'flex h-9 shrink-0 items-center gap-2 rounded-lg px-3 text-sm whitespace-nowrap transition-colors',
              'outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
              active
                ? 'bg-muted font-medium text-foreground'
                : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
            )}
          >
            <Icon className='size-4' />
            {title}
          </Link>
        );
      })}
    </nav>
  );
}
