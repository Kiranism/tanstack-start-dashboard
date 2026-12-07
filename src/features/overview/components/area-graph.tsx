import { Card, CardContent } from '@/components/ui/card';

import { RevenuePanel } from './widgets';

/** The overview's hero tile: total revenue with a 7D / 30D / 12M area chart. */
export function AreaGraph() {
  return (
    <Card className='h-full bg-gradient-to-br from-chart-1/15 via-chart-1/5 to-card'>
      <CardContent className='flex flex-1 flex-col'>
        <RevenuePanel size='hero' chartClassName='h-56 lg:h-[15.5rem]' />
      </CardContent>
    </Card>
  );
}
