export interface CalendarEvent {
  id: string;
  summary: string;
  description?: string;
  location?: string;
  start: {
    dateTime?: string;
    date?: string;
    timeZone?: string;
  };
  end: {
    dateTime?: string;
    date?: string;
    timeZone?: string;
  };
  attendees?: Array<{
    email: string;
    displayName?: string;
    self?: boolean;
    responseStatus?: string;
  }>;
  hangoutLink?: string;
  conferenceData?: {
    entryPoints?: Array<{
      entryPointType: string;
      uri: string;
      label?: string;
    }>;
    conferenceSolution?: {
      name: string;
    };
  };
  htmlLink?: string;
  status?: string;
}

export interface CalendarEventsResponse {
  kind: string;
  items: CalendarEvent[];
  summary?: string;
  timeZone?: string;
  nextPageToken?: string;
}

export interface ProcessedMeetingData {
  currentMeeting: CalendarEvent | null;
  nextMeeting: CalendarEvent | null;
}
