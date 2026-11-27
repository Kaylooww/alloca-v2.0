import { requireUser } from '@/lib/auth/user';
import { AppShell } from '@/components/layout/app-shell';
import { cookies } from 'next/headers';
export const dynamic = 'force-dynamic';
export default async function DashboardLayout({ children }: {
    children: React.ReactNode;
}) { const user = await requireUser(); const open = (await cookies()).get('sidebar_state')?.value !== 'false'; return <AppShell name={user.fullName || 'Student'} open={open}>{children}</AppShell>; }
