import { createFileRoute } from '@tanstack/react-router';
import StatesViewPage from '@/features/elements/components/states-view-page';

export const Route = createFileRoute('/dashboard/elements/states')({
  head: () => ({ meta: [{ title: 'Dashboard: Error & Empty States' }] }),
  component: () => <StatesViewPage />
});
