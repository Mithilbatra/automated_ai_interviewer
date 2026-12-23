import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

// New rows hold an ISO time, shown in the viewer's time zone; old rows hold a plain YYYY-MM-DD.
export const formatDate = (date) =>
  date?.length > 10 ? new Date(date).toLocaleDateString("en-CA") : date
