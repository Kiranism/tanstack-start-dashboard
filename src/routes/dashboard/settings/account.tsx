import { createFileRoute } from '@tanstack/react-router';
import { AccountSettings } from '@/features/settings/components/account-settings';

export const Route = createFileRoute('/dashboard/settings/account')({
  head: () => ({ meta: [{ title: 'Dashboard: Account settings' }] }),
  component: () => <AccountSettings />
});
