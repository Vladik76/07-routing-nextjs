export const TAG_OPTIONS = [
  "Todo",
  "Work",
  "Personal",
  "Meeting",
  "Shopping",
] as const;
export type Tag = (typeof TAG_OPTIONS)[number];

export const MENU_TAG_OPTIONS: string[] = ["All", ...TAG_OPTIONS];

export const NOTES_PER_PAGE = 12;

export const DEFAULT_TAG = "Todo";

export const TITLE_MIN_LENGTH = 3;
export const TITLE_MAX_LENGTH = 50;
export const CONTENT_MAX_LENGTH = 500;
