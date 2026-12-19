export const ALLOWED_EMAIL_DOMAIN = 'hbplus.fit';
export const ACCESS_RESTRICTED_MESSAGE =
  'Access restricted. Please login using your official domain email.';

export function isAllowedEmail(email) {
  if (typeof email !== 'string' || !email) return false;
  const normalizedEmail = email.trim().toLowerCase();
  const separator = normalizedEmail.lastIndexOf('@');
  return (
    separator > 0 &&
    normalizedEmail.indexOf('@') === separator &&
    normalizedEmail.slice(separator + 1) === ALLOWED_EMAIL_DOMAIN
  );
}

export function getSignInErrorMessage(error) {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? error.code
      : undefined;

  if (
    code === 'auth/blocked-user' ||
    (error instanceof Error && error.message.includes(ACCESS_RESTRICTED_MESSAGE))
  ) {
    return ACCESS_RESTRICTED_MESSAGE;
  }
  if (code === 'auth/popup-closed-by-user') return 'Google sign-in was cancelled.';
  return error instanceof Error ? error.message : 'Sign-in failed. Please try again.';
}
