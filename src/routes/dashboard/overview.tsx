import { createFileRoute } from '@tanstack/react-router';
import PageContainer from '@/components/layout/page-container';
import { AreaGraph } from '@/features/overview/components/area-graph';
import { BarGraph } from '@/features/overview/components/bar-graph';
import {
  ActivityTile,
  ChannelsTile,
  GoalTile,
  KpiTile,
  TopProductsTile
} from '@/features/overview/components/overview-tiles';
import { PieGraph } from '@/features/overview/components/pie-graph';
import { RecentSales } from '@/features/overview/components/recent-sales';

export const Route = createFileRoute('/dashboard/overview')({
  head: () => ({
    meta: [{ title: 'Dashboard: Overview' }]
  }),
  component: OverviewPage
});

// Bento grid: 1 column on phones, 2 on tablets, 4 on desktop. grid-flow-dense packs
// tiles around the 2x2 revenue tile. Same tiles and order as the Next twin, which
// streams revenue, devices, sales and weekly visitors through parallel routes.
function OverviewPage() {
  return (
    <PageContainer>
      <div className='flex flex-1 flex-col gap-4'>
        <div>
          <h2 className='text-2xl font-bold tracking-tight'>Welcome back</h2>
          <p className='text-sm text-muted-foreground'>Here&apos;s how your business is doing.</p>
        </div>

        <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-flow-dense lg:grid-cols-4'>
          <div className='md:col-span-2 lg:row-span-2'>
            <AreaGraph />
          </div>
          <KpiTile kpiKey='customers' />
          <KpiTile kpiKey='accounts' />
          <GoalTile />
          <KpiTile kpiKey='orders' bars />

          <ChannelsTile className='md:col-span-2' />
          <PieGraph />
          <RecentSales />

          <div className='md:col-span-2'>
            <BarGraph />
          </div>
          <ActivityTile />
          <TopProductsTile />
        </div>
      </div>
    </PageContainer>
  );
}
