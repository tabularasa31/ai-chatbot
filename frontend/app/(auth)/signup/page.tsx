import { AuthCard, AuthHeading, StandaloneLink } from "@/components/auth/AuthCard";
import { REPOSITORY_URL } from "@/lib/site";

export default function SignupPage() {
  return (
    <AuthCard>
      <AuthHeading>Registration is closed</AuthHeading>
      <p className="mb-4 text-body text-fg-muted">
        Chat9 has shut down and no longer accepts new accounts. The source code stays available on GitHub.
      </p>
      <StandaloneLink href={REPOSITORY_URL}>View the source code</StandaloneLink>
    </AuthCard>
  );
}
