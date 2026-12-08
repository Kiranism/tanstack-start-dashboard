import { NotFoundState } from '@/components/status-states';

/**
 * Router-wide default 404 (defaultNotFoundComponent), e.g. a loader's `throw notFound()`.
 * Routes can pass their own copy, like the product page does.
 */
export function NotFound({ title, description }: { title?: string; description?: string }) {
  return (
    <div className='flex flex-1 items-center justify-center p-6 py-16'>
      <NotFoundState title={title} description={description} />
    </div>
  );
}
