import { createFileRoute } from '@tanstack/react-router';
import { MaintenanceState } from '@/components/status-states';

// Point your maintenance switch here (for example a redirect in a request middleware
// behind an env flag).
export const Route = createFileRoute('/maintenance')({
  head: () => ({ meta: [{ title: 'Down for maintenance' }] }),
  component: () => (
    <main className='flex min-h-dvh items-center justify-center p-6'>
      <MaintenanceState />
    </main>
  )
});
