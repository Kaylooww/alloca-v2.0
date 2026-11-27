import { AuthShell } from '@/components/branding/auth-page';
import { VerificationForm } from '@/components/auth/verification-form';
export default async function Page({ searchParams }: { searchParams: Promise<{ email?: string }> }) {
  const { email } = await searchParams;
  return <AuthShell eyebrow="Verify email" title="Check your inbox." lead="Enter the code from Alloca to verify your email. Codes expire; you can request a fresh one here.">
    <VerificationForm initialEmail={email?.slice(0, 254) || ''} />
  </AuthShell>;
}
