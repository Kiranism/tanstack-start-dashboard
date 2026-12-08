import { createFileRoute } from '@tanstack/react-router';
import { NotificationSettings } from '@/features/settings/components/notification-settings';

export const Route = createFileRoute('/dashboard/settings/notifications')({
  head: () => ({ meta: [{ title: 'Dashboard: Notification settings' }] }),
  component: () => <NotificationSettings />
});
