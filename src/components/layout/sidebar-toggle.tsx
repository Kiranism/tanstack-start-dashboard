import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { useSidebar } from '@/components/ui/sidebar';

// Outline panel while the sidebar is open, filled panel while it is closed
export function SidebarToggle() {
  const { open, openMobile, isMobile, toggleSidebar } = useSidebar();
  const sidebarOpen = isMobile ? openMobile : open;

  return (
    <Button
      variant='ghost'
      size='icon'
      className='-ml-1 text-muted-foreground hover:text-foreground'
      aria-label='Toggle sidebar'
      aria-expanded={sidebarOpen}
      onClick={toggleSidebar}
    >
      {sidebarOpen ? <Icons.panelLeftClose /> : <Icons.panelLeftOpen weight='fill' />}
    </Button>
  );
}
