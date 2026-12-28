import { enquiry } from '../server/enquiry.mjs';

// Keep exactly the same Google Sheets pipeline and server-only configuration.
export default {
  fetch(request) {
    return enquiry(request, process.env);
  },
};
