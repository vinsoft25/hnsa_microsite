import { cookies } from 'next/headers';

export async function getServerLocale(): Promise<string> {
  try {
    const cookieStore = await cookies();
    return cookieStore.get('locale')?.value || 'en';
  } catch {
    return 'en';
  }
}
