import { AuthShell } from '@/components/branding/auth-page';
import { ResetPasswordForm } from '@/components/auth/reset-password-form';
export default function Page() {
  return <AuthShell eyebrow="Reset password" title="A fresh start." lead="We’ll email you a code, then you can set a new password.">
    <ResetPasswordForm />
    <p className="au-switch">Remembered it? <a href="/login" className="text-link">Back to login</a></p>
  </AuthShell>;
}
