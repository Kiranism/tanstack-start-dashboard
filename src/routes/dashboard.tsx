import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import CommandPalette from '@/components/command-palette';
import AppSidebar from '@/components/layout/app-sidebar';
import Header from '@/components/layout/header';
import { InfoSidebar } from '@/components/layout/info-sidebar';
import { InfobarProvider } from '@/components/ui/infobar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import type { CSSProperties } from 'react';
import PageContainer from '@/components/layout/page-container';
import { NotFoundState } from '@/components/status-states';

export const Route = createFileRoute('/dashboard')({
  // Guard every /dashboard route. Returning the user narrows it to non-null
  // for child routes (`Route.useRouteContext()`).
  beforeLoad: ({ context, location }) => {
    if (!context.user) {
      throw redirect({ to: '/auth/sign-in', search: { redirect: location.href } });
    }
    return { user: context.user };
  },
  head: () => ({
    meta: [
      { title: 'TanStack Dashboard Starter' },
      {
        name: 'description',
        content: 'Dashboard with TanStack Start and Shadcn'
      },
      { name: 'robots', content: 'noindex, nofollow' }
    ]
  }),
  component: DashboardLayout,
  // Unknown /dashboard/* URLs render this inside the sidebar and header
  notFoundComponent: () => (
    <PageContainer>
      <NotFoundState className='py-16' />
    </PageContainer>
  )
});

function DashboardLayout() {
  return (
    <CommandPalette>
      {/* Fixed-height shell: the sidebar sits on the --sidebar canvas and the page is an
          inset panel with a single scroller, so nothing needs calc(100vh - header) maths.
          The 2.375rem icon rail leaves 12px either side of the 32px icons. */}
      <SidebarProvider
        className='h-dvh'
        style={{ '--sidebar-width-icon': '2.375rem' } as CSSProperties}
      >
        <a
          href='#main-content'
          className='sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:shadow-md focus:ring-2 focus:ring-ring focus:outline-none'
        >
          Skip to content
        </a>
        <AppSidebar />
        <SidebarInset
          id='main-content'
          tabIndex={-1}
          // Collapsed, the icon rail box is 2px wider than its spacer: a 2px margin (not the
          // default 8px) leaves the same 8px gap on both sides of the rail
          className='min-h-0 min-w-0 overflow-hidden outline-none md:ring-1 md:ring-foreground/10 md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-0.5'
        >
          <Header />
          <InfobarProvider defaultOpen={false} className='min-h-0'>
            <div
              data-slot='page-scroller'
              className='flex min-h-0 min-w-0 flex-1 flex-col overflow-x-hidden overflow-y-auto'
            >
              <Outlet />
            </div>
            <InfoSidebar side='right' />
          </InfobarProvider>
        </SidebarInset>
      </SidebarProvider>
    </CommandPalette>
  );
}
