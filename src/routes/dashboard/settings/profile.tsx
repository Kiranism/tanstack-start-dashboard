import { createFileRoute } from '@tanstack/react-router';
import { ProfileSettings } from '@/features/settings/components/profile-settings';

export const Route = createFileRoute('/dashboard/settings/profile')({
  head: () => ({ meta: [{ title: 'Dashboard: Profile settings' }] }),
  component: () => <ProfileSettings />
});
