import { https, identity } from 'firebase-functions/v2';
import {
  ACCESS_RESTRICTED_MESSAGE,
  isAllowedEmail,
} from './emailPolicy.js';

function enforceEmailDomain(email) {
  if (!isAllowedEmail(email)) {
    throw new https.HttpsError('permission-denied', ACCESS_RESTRICTED_MESSAGE);
  }
}

export const restrictAccountCreation = identity.beforeUserCreated((event) => {
  enforceEmailDomain(event.data?.email);
});

export const restrictSignIn = identity.beforeUserSignedIn((event) => {
  enforceEmailDomain(event.data?.email);
});
