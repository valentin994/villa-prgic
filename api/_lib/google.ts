import { API_BASE_URL } from "./config";

const GOOGLE_CALENDAR_URL = `${API_BASE_URL}/admin/google/calendar`;

export interface GoogleCalendar {
  id: string;
  summary: string;
}

export async function getGoogleCalendars(): Promise<GoogleCalendar[]> {
  const response = await fetch(GOOGLE_CALENDAR_URL, {
    credentials: "include",
  });
  if (!response.ok) {
    throw new Error("Failed to fetch Google calendars");
  }
  return response.json();
}
