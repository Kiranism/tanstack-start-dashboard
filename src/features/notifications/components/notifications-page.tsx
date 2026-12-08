import { Icons } from '@/components/icons';
import PageContainer from '@/components/layout/page-container';
import { Button } from '@/components/ui/button';
import { NotificationCard } from '@/components/ui/notification-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useHydrated, useRouter } from '@tanstack/react-router';
import { useNotificationStore } from '../utils/store';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from '@/components/ui/empty';

const actionRoutes: Record<string, string> = {
  view: '/dashboard/overview',
  'view-product': '/dashboard/product',
  billing: '/dashboard/overview',
  open: '/dashboard/kanban',
  'open-chat': '/dashboard/chat'
};

export default function NotificationsPage() {
  const { notifications, markAsRead, markAllAsRead, unreadCount } = useNotificationStore();
  const router = useRouter();
  // Relative times ("5m ago") depend on the viewer's clock, and the mock
  // timestamps are created when the module loads (server boot vs page load),
  // so the server's text never matches. Show them only after hydration.
  const hydrated = useHydrated();
  const count = unreadCount();

  const unreadNotifications = notifications.filter((n) => n.status === 'unread');
  const readNotifications = notifications.filter((n) => n.status === 'read');

  const renderList = (
    items: typeof notifications,
    empty: { title: string; description: string }
  ) => {
    if (items.length === 0) {
      return (
        <Empty className='border py-16'>
          <EmptyHeader>
            <EmptyMedia variant='icon'>
              <Icons.notification />
            </EmptyMedia>
            <EmptyTitle>{empty.title}</EmptyTitle>
            <EmptyDescription>{empty.description}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      );
    }

    return (
      <div className='flex flex-col gap-0.5 rounded-xl border p-1'>
        {items.map((notification) => (
          <NotificationCard
            key={notification.id}
            id={notification.id}
            title={notification.title}
            body={notification.body}
            status={notification.status}
            createdAt={hydrated ? notification.createdAt : undefined}
            actions={notification.actions}
            onMarkAsRead={markAsRead}
            onAction={(notifId, actionId) => {
              const route = actionRoutes[actionId];
              if (route) {
                markAsRead(notifId);
                router.navigate({ to: route });
              }
            }}
          />
        ))}
      </div>
    );
  };

  return (
    <PageContainer
      pageTitle='Notifications'
      pageDescription='View and manage all your notifications.'
      pageHeaderAction={
        count > 0 ? (
          <Button variant='outline' size='sm' onClick={markAllAsRead}>
            Mark all as read
          </Button>
        ) : undefined
      }
    >
      <Tabs defaultValue='all'>
        <TabsList>
          <TabsTrigger value='all'>All ({notifications.length})</TabsTrigger>
          <TabsTrigger value='unread'>Unread ({unreadNotifications.length})</TabsTrigger>
          <TabsTrigger value='read'>Read ({readNotifications.length})</TabsTrigger>
        </TabsList>
        <TabsContent value='all' className='mt-4'>
          {renderList(notifications, {
            title: 'No notifications yet',
            description: 'Mentions, task updates and billing notices will show up here.'
          })}
        </TabsContent>
        <TabsContent value='unread' className='mt-4'>
          {renderList(unreadNotifications, {
            title: 'You’re all caught up',
            description: 'No unread notifications. New ones will appear here.'
          })}
        </TabsContent>
        <TabsContent value='read' className='mt-4'>
          {renderList(readNotifications, {
            title: 'Nothing read yet',
            description: 'Notifications you mark as read move here.'
          })}
        </TabsContent>
      </Tabs>
    </PageContainer>
  );
}
