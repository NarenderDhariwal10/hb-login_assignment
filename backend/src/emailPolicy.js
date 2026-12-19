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
