import { createFileRoute, Outlet } from '@tanstack/react-router';
import PageContainer from '@/components/layout/page-container';
import { SettingsNav } from '@/features/settings/components/settings-nav';

export const Route = createFileRoute('/dashboard/settings')({
  component: SettingsLayout
});

function SettingsLayout() {
  return (
    <PageContainer
      pageTitle='Settings'
      pageDescription='Manage your profile, account and preferences.'
    >
      <div className='flex flex-col gap-6 lg:flex-row lg:gap-10'>
        <aside className='shrink-0 lg:w-48'>
          <SettingsNav />
        </aside>
        <div className='min-w-0 flex-1 lg:max-w-2xl'>
          <Outlet />
        </div>
      </div>
    </PageContainer>
  );
}
