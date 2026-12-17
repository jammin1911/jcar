import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

// Charts became Reporting. Old links and bookmarks keep working.
export const load: PageServerLoad = async ({ url }) => {
  throw redirect(308, `/reporting/view${url.search}`);
};
