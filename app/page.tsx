"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Timezone data with offsets from UTC
const timezones = [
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

const timezoneToCode: { [key: string]: string } = {
  "Asia/Karachi": "PKT",
  "Pacific/Auckland": "NZDT",
  "America/New_York": "EST",
  "America/Los_Angeles": "PST",
  "America/Chicago": "CST",
  "Europe/London": "GMT",
  "Asia/Dubai": "GST",
  "Asia/Tokyo": "JST",
  "Australia/Sydney": "AEDT",
  "America/Denver": "MST",
  "America/Phoenix": "MST",
  "Pacific/Honolulu": "HST",
  "America/Toronto": "EST",
  "America/Vancouver": "PST",
  "America/Edmonton": "MST",
  "Europe/Paris": "CET",
  "Europe/Berlin": "CET",
  "Asia/Kolkata": "IST",
  "Asia/Shanghai": "CST",
  "Asia/Singapore": "SGT",
}

// Comprehensive list of all countries with their timezones
const countries = [
  // Asia
  { value: "pk", label: "Pakistan (Asia/Karachi)", timezone: "PKT", offset: 5 },
  { value: "in", label: "India (Asia/Kolkata)", timezone: "IST", offset: 5.5 },
  { value: "cn", label: "China (Asia/Shanghai)", timezone: "CST", offset: 8 },
  { value: "jp", label: "Japan (Asia/Tokyo)", timezone: "JST", offset: 9 },
  { value: "kr", label: "South Korea (Asia/Seoul)", timezone: "KST", offset: 9 },
  { value: "sg", label: "Singapore (Asia/Singapore)", timezone: "SGT", offset: 8 },
  { value: "th", label: "Thailand (Asia/Bangkok)", timezone: "ICT", offset: 7 },
  { value: "id", label: "Indonesia (Asia/Jakarta)", timezone: "WIB", offset: 7 },
  { value: "my", label: "Malaysia (Asia/Kuala_Lumpur)", timezone: "MYT", offset: 8 },
  { value: "ph", label: "Philippines (Asia/Manila)", timezone: "PHT", offset: 8 },
  { value: "vn", label: "Vietnam (Asia/Ho_Chi_Minh)", timezone: "ICT", offset: 7 },
  { value: "bd", label: "Bangladesh (Asia/Dhaka)", timezone: "BST", offset: 6 },
  { value: "af", label: "Afghanistan (Asia/Kabul)", timezone: "AFT", offset: 4.5 },
  { value: "ae", label: "UAE (Asia/Dubai)", timezone: "GST", offset: 4 },
  { value: "sa", label: "Saudi Arabia (Asia/Riyadh)", timezone: "AST", offset: 3 },
  { value: "il", label: "Israel (Asia/Jerusalem)", timezone: "IST", offset: 2 },
  { value: "tr", label: "Turkey (Europe/Istanbul)", timezone: "TRT", offset: 3 },

  // Europe
  { value: "uk", label: "United Kingdom (Europe/London)", timezone: "GMT", offset: 0 },
  { value: "fr", label: "France (Europe/Paris)", timezone: "CET", offset: 1 },
  { value: "de", label: "Germany (Europe/Berlin)", timezone: "CET", offset: 1 },
  { value: "it", label: "Italy (Europe/Rome)", timezone: "CET", offset: 1 },
  { value: "es", label: "Spain (Europe/Madrid)", timezone: "CET", offset: 1 },
  { value: "ru", label: "Russia Moscow (Europe/Moscow)", timezone: "MSK", offset: 3 },
  { value: "nl", label: "Netherlands (Europe/Amsterdam)", timezone: "CET", offset: 1 },
  { value: "pl", label: "Poland (Europe/Warsaw)", timezone: "CET", offset: 1 },
  { value: "se", label: "Sweden (Europe/Stockholm)", timezone: "CET", offset: 1 },
  { value: "no", label: "Norway (Europe/Oslo)", timezone: "CET", offset: 1 },
  { value: "fi", label: "Finland (Europe/Helsinki)", timezone: "EET", offset: 2 },
  { value: "gr", label: "Greece (Europe/Athens)", timezone: "EET", offset: 2 },
  { value: "pt", label: "Portugal (Europe/Lisbon)", timezone: "WET", offset: 0 },
  { value: "ch", label: "Switzerland (Europe/Zurich)", timezone: "CET", offset: 1 },
  { value: "at", label: "Austria (Europe/Vienna)", timezone: "CET", offset: 1 },
  { value: "be", label: "Belgium (Europe/Brussels)", timezone: "CET", offset: 1 },

  // Americas
  { value: "us-est", label: "USA Eastern (America/New_York)", timezone: "EST", offset: -5 },
  { value: "us-pst", label: "USA Pacific (America/Los_Angeles)", timezone: "PST", offset: -8 },
  { value: "us-cst", label: "USA Central (America/Chicago)", timezone: "CST", offset: -6 },
  { value: "us-mst", label: "USA Mountain (America/Denver)", timezone: "MST", offset: -7 },
  { value: "ca-est", label: "Canada Eastern (America/Toronto)", timezone: "EST", offset: -5 },
  { value: "ca-pst", label: "Canada Pacific (America/Vancouver)", timezone: "PST", offset: -8 },
  { value: "mx", label: "Mexico (America/Mexico_City)", timezone: "CST", offset: -6 },
  { value: "br", label: "Brazil (America/Sao_Paulo)", timezone: "BRT", offset: -3 },
  { value: "ar", label: "Argentina (America/Buenos_Aires)", timezone: "ART", offset: -3 },
  { value: "cl", label: "Chile (America/Santiago)", timezone: "CLT", offset: -3 },
  { value: "co", label: "Colombia (America/Bogota)", timezone: "COT", offset: -5 },
  { value: "pe", label: "Peru (America/Lima)", timezone: "PET", offset: -5 },

  // Oceania
  { value: "au-syd", label: "Australia Sydney (Australia/Sydney)", timezone: "AEDT", offset: 11 },
  { value: "au-mel", label: "Australia Melbourne (Australia/Melbourne)", timezone: "AEDT", offset: 11 },
  { value: "au-per", label: "Australia Perth (Australia/Perth)", timezone: "AWST", offset: 8 },
  { value: "nz", label: "New Zealand (Pacific/Auckland)", timezone: "NZDT", offset: 13 },

  // Africa
  { value: "za", label: "South Africa (Africa/Johannesburg)", timezone: "SAST", offset: 2 },
  { value: "eg", label: "Egypt (Africa/Cairo)", timezone: "EET", offset: 2 },
  { value: "ng", label: "Nigeria (Africa/Lagos)", timezone: "WAT", offset: 1 },
  { value: "ke", label: "Kenya (Africa/Nairobi)", timezone: "EAT", offset: 3 },
  { value: "ma", label: "Morocco (Africa/Casablanca)", timezone: "WET", offset: 0 },
]

export default function TimestampConverter() {
  const [currentTimestamp, setCurrentTimestamp] = useState(Math.floor(Date.now() / 1000))
  const [userTimezone, setUserTimezone] = useState("")
  const [userTimezoneCode, setUserTimezoneCode] = useState("")
  const [userTimezoneOffset, setUserTimezoneOffset] = useState(0)
  const [userIP, setUserIP] = useState("")
  const [userCity, setUserCity] = useState("")
  const [userCountry, setUserCountry] = useState("")
  const [apiTimezone, setApiTimezone] = useState("")
  const [apiTimezoneOffset, setApiTimezoneOffset] = useState(0)
  const [selectedCountry1, setSelectedCountry1] = useState("pk")
  const [selectedCountry2, setSelectedCountry2] = useState("pk")

  // Update timestamp every second and detect user timezone
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTimestamp(Math.floor(Date.now() / 1000))
    }, 1000)

    const fetchUserLocation = async () => {
      try {
        const response = await fetch('https://ipapi.co/json/')
        if (!response.ok) throw new Error('API request failed')
        const data = await response.json()

        setUserIP(data.ip || '')
        setUserCity(data.city || '')
        setUserCountry(data.country_name || '')
        setApiTimezone(data.timezone || '')
        setApiTimezoneOffset(data.utc_offset ? parseFloat(data.utc_offset) / 100 : 0)

        // Map API timezone to code
        const code = timezoneToCode[data.timezone] || data.timezone.split("/").pop()?.toUpperCase().slice(0, 3) || "LOCAL"
        setUserTimezoneCode(code)
        setUserTimezone(data.timezone)
        setUserTimezoneOffset(data.utc_offset ? parseFloat(data.utc_offset) / 100 : 0)
      } catch (error) {
        console.error('Failed to fetch IP location:', error)
        // Fallback to browser detection
        const detected = Intl.DateTimeFormat().resolvedOptions().timeZone
        setUserTimezone(detected)
        setApiTimezone(detected)

        const code = timezoneToCode[detected] || detected.split("/").pop()?.toUpperCase().slice(0, 3) || "LOCAL"
        setUserTimezoneCode(code)

        const offset = -new Date().getTimezoneOffset() / 60
        setUserTimezoneOffset(offset)
        setApiTimezoneOffset(offset)
      }
    }

    fetchUserLocation()

    return () => clearInterval(interval)
  }, [])

  const formatTimestamp = (timestamp: number, offsetHours = 0) => {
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

  const formatLocalTimestamp = (timestamp: number, offsetHours = 0) => {
    const date = new Date((timestamp + offsetHours * 3600) * 1000)
    const year = date.getUTCFullYear()
    const month = String(date.getUTCMonth() + 1).padStart(2, "0")
    const day = String(date.getUTCDate()).padStart(2, "0")
    const hours = String(date.getUTCHours()).padStart(2, "0")
    const minutes = String(date.getUTCMinutes()).padStart(2, "0")
    const seconds = String(date.getUTCSeconds()).padStart(2, "0")

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
  }

  // Calculate time difference between two timezones
  const calculateDiff = (baseOffset: number, targetOffset: number) => {
    const diff = targetOffset - baseOffset
    return diff === 0 ? "0.0" : diff > 0 ? `+${diff}.0` : `${diff}.0`
  }

  // Get selected country data
  const getCountryData = (countryValue: string) => {
    return countries.find((c) => c.value === countryValue) || countries[0]
  }

  const country1 = getCountryData(selectedCountry1)
  const country2 = getCountryData(selectedCountry2)

  return (
    <div className="min-h-screen bg-white py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl font-bold text-black text-center mb-8 bg-white py-4">Global Timestamp Converter</h1>
        <div className="bg-slate p-6 border-1">
          {/* Current Unix Timestamp */}
          <Card className="bg-slate p-6 mb-6 border-0 shadow-lg">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-lg font-semibold text-black mb-2">Current Unix Timestamp</h2>
                <p className="text-sm text-gray-600">{formatTimestamp(currentTimestamp, 5).datetime} PKT</p>
              </div>
              <div className="text-3xl font-bold text-black">{currentTimestamp}</div>
            </div>
          </Card>

          {/* User Local Unix Timestamp */}
          <Card className="bg-slate-light p-6 mb-6 border-0 shadow-lg">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-lg font-semibold text-black mb-2">User Local Unix Timestamp</h2>
                <p className="text-sm text-gray-600 mb-1">{formatLocalTimestamp(currentTimestamp)}</p>
                <p className="text-sm text-gray-600">
                  Detected User Location: {userCity}, {userCountry} ({userTimezoneCode})
                </p>
              </div>
              <div className="text-3xl font-bold text-black">{Math.floor(currentTimestamp + userTimezoneOffset * 3600)}</div>
            </div>

            {/* Time Differences Table */}
            <div>
              <h3 className="text-base font-semibold text-black mb-4">Time Differences from Base: {userTimezoneCode}</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-border">
                      <th className="text-left py-3 px-4 text-sm font-medium text-black">Name</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-black">Name</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-black">Diff (hours)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {timezones.map((tz) => {
                      const diff = tz.offset - userTimezoneOffset
                      return (
                        <tr key={tz.name} className="border-b border-slate-border/50">
                          <td className="py-3 px-4 text-sm text-gray-700">{userTimezoneCode}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">{tz.name}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">{diff > 0 ? `+${diff}` : diff} hours</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>  
              </div>
            </div>
          </Card>
        </div>
        {/* Country Comparison Section */}

        <div className="grid md:grid-cols-2 gap-6">
          {/* Country 1 */}
          <Card className="bg-slate p-6 border-1 mt-6">
            <div className="mb-4">
              <h3 className="text-base font-semibold text-black mb-3">Select Country</h3>
              <Select value={selectedCountry1} onValueChange={setSelectedCountry1}>
                <SelectTrigger className="bg-slate-dark border-slate-border text-black">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white border-slate-border">
                  {countries.map((country) => (
                    <SelectItem
                      key={country.value}
                      value={country.value}
                      className="text-black "
                    >
                      {country.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <hr />
            </div>

            <div className="mb-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-base font-semibold text-black">{country1.label.split("(")[0].trim()} Time</span>
                <span className="px-2 py-1 bg-accent text-white text-xs font-medium rounded">{country1.timezone}</span>
              </div>
              <hr />
              <div className="grid grid-cols-4 gap-2 text-sm mb-2">
                <div className="font-medium text-black">Date</div>
                <div className="font-medium text-black">Time</div>
                <div className="font-medium text-black col-span-1">Datetime</div>
                <div className="font-medium text-black">Timezone</div>
              </div>
              <div className="grid grid-cols-4 gap-2 text-sm mb-4">
                <div className="text-gray-700">{formatTimestamp(currentTimestamp, country1.offset).date}</div>
                <div className="text-gray-700">{formatTimestamp(currentTimestamp, country1.offset).time}</div>
                <div className="text-gray-700 col-span-1">
                  {formatTimestamp(currentTimestamp, country1.offset).datetime}
                </div>
                <div className="text-gray-700">{country1.timezone}</div>
              </div>
              <hr />
            </div>

            <div>
              <h4 className="text-sm font-semibold text-black mb-3">Time Differences from Base: {country1.timezone}</h4>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-border">
                      <th className="text-left py-3 px-4 text-sm font-medium text-black">Name</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-black">Name</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-black">Diff (hours)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {timezones.map((tz) => {
                      const diff = tz.offset - country1.offset
                      return (
                        <tr key={tz.name} className="border-b border-slate-border/50">
                          <td className="py-3 px-4 text-sm text-gray-700">{country1.timezone}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">{tz.name}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">{diff > 0 ? `+${diff}` : diff} hours</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>

          {/* Country 2 */}
          <Card className="bg-slate p-6 border-1 mt-6">
            <div className="mb-4">
              <h3 className="text-base font-semibold text-black mb-3">Select Country</h3>
              <Select value={selectedCountry2} onValueChange={setSelectedCountry2}>
                <SelectTrigger className="bg-slate-dark border-slate-border text-black">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white border-slate-border">
                  {countries.map((country) => (
                    <SelectItem
                      key={country.value}
                      value={country.value}
                      className="text-black hover:bg-slate focus:bg-slate"
                    >
                      {country.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <hr />
            </div>

            <div className="mb-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-base font-semibold text-black">{country2.label.split("(")[0].trim()} Time</span>
                <span className="px-2 py-1 bg-accent text-white text-xs font-medium rounded">{country2.timezone}</span>
              </div>
              <hr />
              <div className="grid grid-cols-4 gap-2 text-sm mb-2">
                <div className="font-medium text-black">Date</div>
                <div className="font-medium text-black">Time</div>
                <div className="font-medium text-black col-span-1">Datetime</div>
                <div className="font-medium text-black">Timezone</div>
              </div>
              <div className="grid grid-cols-4 gap-2 text-sm mb-4">
                <div className="text-gray-700">{formatTimestamp(currentTimestamp, country2.offset).date}</div>
                <div className="text-gray-700">{formatTimestamp(currentTimestamp, country2.offset).time}</div>
                <div className="text-gray-700 col-span-1">
                  {formatTimestamp(currentTimestamp, country2.offset).datetime}
                </div>
                <div className="text-gray-700">{country2.timezone}</div>
              </div>
              <hr />
            </div>

            <div>
              <h4 className="text-sm font-semibold text-black mb-3">Time Differences from Base: {country2.timezone}</h4>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-border">
                      <th className="text-left py-3 px-4 text-sm font-medium text-black">Name</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-black">Name</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-black">Diff (hours)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {timezones.map((tz) => {
                      const diff = tz.offset - country2.offset
                      return (
                        <tr key={tz.name} className="border-b border-slate-border/50">
                          <td className="py-3 px-4 text-sm text-gray-700">{country2.timezone}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">{tz.name}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">{diff > 0 ? `+${diff}` : diff} hours</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
