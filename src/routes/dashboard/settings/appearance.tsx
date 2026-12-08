import { createFileRoute } from '@tanstack/react-router';
import { AppearanceSettings } from '@/features/settings/components/appearance-settings';

export const Route = createFileRoute('/dashboard/settings/appearance')({
  head: () => ({ meta: [{ title: 'Dashboard: Appearance settings' }] }),
  component: () => <AppearanceSettings />
});
