"use client"

import type React from "react"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import Image from "next/image"
import { ArrowLeft, Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface LocationData {
  name: string
  country: string
  streetAddress: string
  city: string
  stateOrProvince: string
  zipOrPostal: string
  timezone: string
  excludeEmployeeScheduler: boolean
  excludeChatFeature: boolean
}

export default function AddLocationPage({ params }: { params: { companySlug: string } }) {
  const searchParams = useSearchParams()
  const companyName = searchParams.get("name") || "Unknown Company"
  const stripePlan = searchParams.get("plan") || "Monthly"
  const locationPrice = Number(searchParams.get("price")) || 89

  const [numberOfLocations, setNumberOfLocations] = useState<number>(1)
  const [locations, setLocations] = useState<LocationData[]>([
    {
      name: "",
      country: "United States",
      streetAddress: "",
      city: "",
      stateOrProvince: "",
      zipOrPostal: "",
      timezone: "",
      excludeEmployeeScheduler: false,
      excludeChatFeature: false,
    },
  ])

  const [includeEmployeeScheduler, setIncludeEmployeeScheduler] = useState<boolean>(false)
  const [includeChatFeature, setIncludeChatFeature] = useState<boolean>(false)

  const handleNumberOfLocationsChange = (value: string) => {
    const num = Number.parseInt(value) || 1
    setNumberOfLocations(num)

    // Update locations array
    const newLocations: LocationData[] = []
    for (let i = 0; i < num; i++) {
      if (locations[i]) {
        newLocations.push(locations[i])
      } else {
        newLocations.push({
          name: `Location ${i + 1}`,
          country: "United States",
          streetAddress: "",
          city: "",
          stateOrProvince: "",
          zipOrPostal: "",
          timezone: "",
          excludeEmployeeScheduler: false,
          excludeChatFeature: false,
        })
      }
    }
    setLocations(newLocations)
  }

  const updateLocation = (index: number, field: keyof LocationData, value: string) => {
    const newLocations = [...locations]
    newLocations[index] = { ...newLocations[index], [field]: value }

    // Handle country change logic
    if (field === "country") {
      newLocations[index].stateOrProvince = ""
      newLocations[index].zipOrPostal = ""
    }

    setLocations(newLocations)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Save form data to localStorage
    const formData = {
      companyName,
      stripePlan,
      locationPrice,
      numberOfLocations,
      locations,
      includeEmployeeScheduler,
      includeChatFeature,
    }

    localStorage.setItem("newLocationData", JSON.stringify(formData))

    // Show success message
    alert(`New location "${locations[0].name}" added to ${companyName} successfully!`)

    // Navigate back to dashboard
    window.location.href = "/"
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => window.history.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <Image src="/washup-logo-new.jpg" alt="WashUp" width={120} height={40} className="h-8 w-auto" priority />
        </div>
      </header>

      <div className="max-w-4xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Add New Location</h1>
          <p className="text-gray-600">Add a new location to {companyName}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Company Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Company Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="companyName" className="text-sm font-medium text-gray-700">
                  Company Name
                </Label>
                <Input id="companyName" type="text" value={companyName} disabled className="mt-1 bg-gray-50" />
                <p className="text-xs text-gray-500 mt-1">Company name cannot be changed</p>
              </div>
            </CardContent>
          </Card>

          {/* Payment Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Payment Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border rounded-lg p-4 bg-gray-50">
                  <div>
                    <Label className="text-base font-medium text-gray-900">Current Plan: {stripePlan}</Label>
                    <p className="text-sm text-gray-600 mt-1">${locationPrice}/month per location</p>
                    <p className="text-sm text-green-600 font-medium mt-1">First 14 days free for new locations</p>
                    <p className="text-xs text-gray-500 mt-2">
                      This location will be added to your existing {stripePlan.toLowerCase()} plan
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <Label htmlFor="superAdmin" className="text-sm font-medium text-gray-700">
                  Super Admin Assigned To Location *
                </Label>
                <p className="text-xs text-gray-500 mt-1 mb-2">
                  This person will be responsible for payment and billing for this location.
                </p>
                <Select required>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select super admin" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="create-new" className="text-[#0067B3] font-medium">
                      Create/Invite new Super Admin
                    </SelectItem>
                    <SelectItem value="john-doe">
                      <div className="flex flex-col">
                        <span className="font-medium">John Doe</span>
                        <span className="text-xs text-gray-500">john.doe@company.com • Card ending in 4532</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="jane-smith">
                      <div className="flex flex-col">
                        <span className="font-medium">Jane Smith</span>
                        <span className="text-xs text-gray-500">jane.smith@company.com • Card ending in 7891</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Optional Add-ons */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Optional Add-ons</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="employeeScheduler"
                    checked={includeEmployeeScheduler}
                    onChange={(e) => setIncludeEmployeeScheduler(e.target.checked)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <Label htmlFor="employeeScheduler" className="text-base font-medium text-gray-900 cursor-pointer">
                      Employee Scheduler
                    </Label>
                    <p className="text-sm text-gray-600 mt-1">
                      Advanced scheduling tools for managing employee shifts and availability.
                    </p>
                    <p className="text-sm font-medium text-green-600 mt-1">$25/month per location</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="chatFeature"
                    checked={includeChatFeature}
                    onChange={(e) => setIncludeChatFeature(e.target.checked)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <Label htmlFor="chatFeature" className="text-base font-medium text-gray-900 cursor-pointer">
                      Chat Feature
                    </Label>
                    <p className="text-sm text-gray-600 mt-1">
                      Real-time messaging and communication tools for your team.
                    </p>
                    <p className="text-sm font-medium text-green-600 mt-1">$15/month per location</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Number of Locations */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Number of Locations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Label htmlFor="numberOfLocations" className="text-sm font-medium text-gray-700">
                  How many locations will be added to this company? *
                </Label>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleNumberOfLocationsChange(String(Math.max(1, numberOfLocations - 1)))}
                    disabled={numberOfLocations <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <Input
                    id="numberOfLocations"
                    type="number"
                    min="1"
                    max="50"
                    value={numberOfLocations}
                    onChange={(e) => handleNumberOfLocationsChange(e.target.value)}
                    className="w-20 text-center"
                    required
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleNumberOfLocationsChange(String(numberOfLocations + 1))}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Location Details */}
          <div className="space-y-6">
            {locations.map((location, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Location {index + 1} Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor={`locationName-${index}`} className="text-sm font-medium text-gray-700">
                        Location Name *
                      </Label>
                      <Input
                        id={`locationName-${index}`}
                        type="text"
                        value={location.name}
                        onChange={(e) => updateLocation(index, "name", e.target.value)}
                        required
                        className="mt-1"
                        placeholder="Enter location name"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`country-${index}`} className="text-sm font-medium text-gray-700">
                        Country *
                      </Label>
                      <Select
                        value={location.country}
                        onValueChange={(value) => updateLocation(index, "country", value)}
                        required
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="United States">United States</SelectItem>
                          <SelectItem value="Canada">Canada</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor={`streetAddress-${index}`} className="text-sm font-medium text-gray-700">
                      Street Address *
                    </Label>
                    <Input
                      id={`streetAddress-${index}`}
                      type="text"
                      value={location.streetAddress}
                      onChange={(e) => updateLocation(index, "streetAddress", e.target.value)}
                      placeholder="Enter street address"
                      required
                      className="mt-1"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor={`city-${index}`} className="text-sm font-medium text-gray-700">
                        City *
                      </Label>
                      <Input
                        id={`city-${index}`}
                        type="text"
                        value={location.city}
                        onChange={(e) => updateLocation(index, "city", e.target.value)}
                        placeholder="Enter city"
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`stateOrProvince-${index}`} className="text-sm font-medium text-gray-700">
                        {location.country === "Canada" ? "Province" : "State"} *
                      </Label>
                      <Select
                        value={location.stateOrProvince}
                        onValueChange={(value) => updateLocation(index, "stateOrProvince", value)}
                        required
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue
                            placeholder={location.country === "Canada" ? "Select province" : "Select state"}
                          />
                        </SelectTrigger>
                        <SelectContent>
                          {location.country === "Canada" ? (
                            <>
                              <SelectItem value="Alberta">Alberta</SelectItem>
                              <SelectItem value="British Columbia">British Columbia</SelectItem>
                              <SelectItem value="Manitoba">Manitoba</SelectItem>
                              <SelectItem value="New Brunswick">New Brunswick</SelectItem>
                              <SelectItem value="Newfoundland and Labrador">Newfoundland and Labrador</SelectItem>
                              <SelectItem value="Northwest Territories">Northwest Territories</SelectItem>
                              <SelectItem value="Nova Scotia">Nova Scotia</SelectItem>
                              <SelectItem value="Nunavut">Nunavut</SelectItem>
                              <SelectItem value="Ontario">Ontario</SelectItem>
                              <SelectItem value="Prince Edward Island">Prince Edward Island</SelectItem>
                              <SelectItem value="Quebec">Quebec</SelectItem>
                              <SelectItem value="Saskatchewan">Saskatchewan</SelectItem>
                              <SelectItem value="Yukon">Yukon</SelectItem>
                            </>
                          ) : (
                            <>
                              <SelectItem value="Alabama">Alabama</SelectItem>
                              <SelectItem value="Alaska">Alaska</SelectItem>
                              <SelectItem value="Arizona">Arizona</SelectItem>
                              <SelectItem value="Arkansas">Arkansas</SelectItem>
                              <SelectItem value="California">California</SelectItem>
                              <SelectItem value="Colorado">Colorado</SelectItem>
                              <SelectItem value="Connecticut">Connecticut</SelectItem>
                              <SelectItem value="Delaware">Delaware</SelectItem>
                              <SelectItem value="Florida">Florida</SelectItem>
                              <SelectItem value="Georgia">Georgia</SelectItem>
                              <SelectItem value="Hawaii">Hawaii</SelectItem>
                              <SelectItem value="Idaho">Idaho</SelectItem>
                              <SelectItem value="Illinois">Illinois</SelectItem>
                              <SelectItem value="Indiana">Indiana</SelectItem>
                              <SelectItem value="Iowa">Iowa</SelectItem>
                              <SelectItem value="Kansas">Kansas</SelectItem>
                              <SelectItem value="Kentucky">Kentucky</SelectItem>
                              <SelectItem value="Louisiana">Louisiana</SelectItem>
                              <SelectItem value="Maine">Maine</SelectItem>
                              <SelectItem value="Maryland">Maryland</SelectItem>
                              <SelectItem value="Massachusetts">Massachusetts</SelectItem>
                              <SelectItem value="Michigan">Michigan</SelectItem>
                              <SelectItem value="Minnesota">Minnesota</SelectItem>
                              <SelectItem value="Mississippi">Mississippi</SelectItem>
                              <SelectItem value="Missouri">Missouri</SelectItem>
                              <SelectItem value="Montana">Montana</SelectItem>
                              <SelectItem value="Nebraska">Nebraska</SelectItem>
                              <SelectItem value="Nevada">Nevada</SelectItem>
                              <SelectItem value="New Hampshire">New Hampshire</SelectItem>
                              <SelectItem value="New Jersey">New Jersey</SelectItem>
                              <SelectItem value="New Mexico">New Mexico</SelectItem>
                              <SelectItem value="New York">New York</SelectItem>
                              <SelectItem value="North Carolina">North Carolina</SelectItem>
                              <SelectItem value="North Dakota">North Dakota</SelectItem>
                              <SelectItem value="Ohio">Ohio</SelectItem>
                              <SelectItem value="Oklahoma">Oklahoma</SelectItem>
                              <SelectItem value="Oregon">Oregon</SelectItem>
                              <SelectItem value="Pennsylvania">Pennsylvania</SelectItem>
                              <SelectItem value="Rhode Island">Rhode Island</SelectItem>
                              <SelectItem value="South Carolina">South Carolina</SelectItem>
                              <SelectItem value="South Dakota">South Dakota</SelectItem>
                              <SelectItem value="Tennessee">Tennessee</SelectItem>
                              <SelectItem value="Texas">Texas</SelectItem>
                              <SelectItem value="Utah">Utah</SelectItem>
                              <SelectItem value="Vermont">Vermont</SelectItem>
                              <SelectItem value="Virginia">Virginia</SelectItem>
                              <SelectItem value="Washington">Washington</SelectItem>
                              <SelectItem value="West Virginia">West Virginia</SelectItem>
                              <SelectItem value="Wisconsin">Wisconsin</SelectItem>
                              <SelectItem value="Wyoming">Wyoming</SelectItem>
                            </>
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor={`zipOrPostal-${index}`} className="text-sm font-medium text-gray-700">
                        {location.country === "Canada" ? "Postal Code" : "Zip Code"} *
                      </Label>
                      <Input
                        id={`zipOrPostal-${index}`}
                        type="text"
                        value={location.zipOrPostal}
                        onChange={(e) => updateLocation(index, "zipOrPostal", e.target.value)}
                        placeholder={location.country === "Canada" ? "Enter postal code" : "Enter zip code"}
                        required
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor={`timezone-${index}`} className="text-sm font-medium text-gray-700">
                      Timezone *
                    </Label>
                    <Select
                      value={location.timezone}
                      onValueChange={(value) => updateLocation(index, "timezone", value)}
                      required
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select timezone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
                        <SelectItem value="America/Chicago">Central Time (CT)</SelectItem>
                        <SelectItem value="America/Denver">Mountain Time (MT)</SelectItem>
                        <SelectItem value="America/Los_Angeles">Pacific Time (PT)</SelectItem>
                        <SelectItem value="America/Anchorage">Alaska Time (AKT)</SelectItem>
                        <SelectItem value="Pacific/Honolulu">Hawaii Time (HT)</SelectItem>
                        <SelectItem value="America/Toronto">Eastern Time - Canada</SelectItem>
                        <SelectItem value="America/Winnipeg">Central Time - Canada</SelectItem>
                        <SelectItem value="America/Edmonton">Mountain Time - Canada</SelectItem>
                        <SelectItem value="America/Vancouver">Pacific Time - Canada</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Optional Add-ons Exclusions */}
                  {(includeEmployeeScheduler || includeChatFeature) && (
                    <div className="border-t pt-4 mt-4">
                      <Label className="text-base font-medium text-gray-900 mb-3 block">
                        Optional Add-ons for this Location
                      </Label>
                      <div className="space-y-3">
                        {includeEmployeeScheduler && (
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id={`excludeEmployeeScheduler-${index}`}
                              checked={location.excludeEmployeeScheduler}
                              onChange={(e) => updateLocation(index, "excludeEmployeeScheduler", e.target.checked)}
                            />
                            <Label
                              htmlFor={`excludeEmployeeScheduler-${index}`}
                              className="text-sm text-gray-700 cursor-pointer"
                            >
                              Exclude Employee Scheduler for this location
                            </Label>
                          </div>
                        )}

                        {includeChatFeature && (
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id={`excludeChatFeature-${index}`}
                              checked={location.excludeChatFeature}
                              onChange={(e) => updateLocation(index, "excludeChatFeature", e.target.checked)}
                            />
                            <Label
                              htmlFor={`excludeChatFeature-${index}`}
                              className="text-sm text-gray-700 cursor-pointer"
                            >
                              Exclude Chat Feature for this location
                            </Label>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-4 pt-6">
            <Button type="button" variant="outline" onClick={() => window.history.back()}>
              Cancel
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
              Add Location
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
