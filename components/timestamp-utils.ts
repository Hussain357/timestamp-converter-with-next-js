export interface Timezone {
  name: string
  fullName: string
  offset: number
}

export interface Country {
  value: string
  label: string
  timezone: string
  offset: number
}

export const timezones: Timezone[] = [
  { name: "PKT", fullName: "Pakistan (Asia/Karachi)", offset: 5 },
  { name: "UTC", fullName: "UTC (Coordinated Universal Time)", offset: 0 },
  { name: "GMT", fullName: "GMT (Greenwich Mean Time)", offset: 0 },
  { name: "PST", fullName: "PST (Pacific Standard Time)", offset: -8 },
  { name: "EST", fullName: "EST (Eastern Standard Time)", offset: -5 },
  { name: "GST", fullName: "GST (Gulf Standard Time)", offset: 4 },
  { name: "MST", fullName: "MST (Mountain Standard Time)", offset: -7 },
  { name: "CST", fullName: "CST (Central Standard Time)", offset: -6 },
  { name: "EDT", fullName: "EDT (Eastern Daylight Time)", offset: -4 },
  { name: "MDT", fullName: "MDT (Mountain Daylight Time)", offset: -6 },
  { name: "PDT", fullName: "PDT (Pacific Daylight Time)", offset: -7 },
  { name: "CDT", fullName: "CDT (Central Daylight Time)", offset: -5 },
  { name: "HST", fullName: "HST (Hawaii Standard Time)", offset: -10 },
]

export function formatTimestamp(timestamp: number, offsetHours = 0) {
  const date = new Date((timestamp + offsetHours * 3600) * 1000)
  const year = date.getUTCFullYear()
  const month = String(date.getUTCMonth() + 1).padStart(2, "0")
  const day = String(date.getUTCDate()).padStart(2, "0")
  const hours = String(date.getUTCHours()).padStart(2, "0")
  const minutes = String(date.getUTCMinutes()).padStart(2, "0")
  const seconds = String(date.getUTCSeconds()).padStart(2, "0")

  return {
    date: `${year}-${month}-${day}`,
    time: `${hours}:${minutes}:${seconds}`,
    datetime: `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`,
  }
}
