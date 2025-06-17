"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import { ArrowLeft, Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox" // Added import

interface LocationData {
  name: string
  country: string
  streetAddress: string
  city: string
  stateOrProvince: string
  zipOrPostal: string
  timezone: string
  excludeEmployeeScheduler?: boolean
  excludeChatFeature?: boolean
}

type PaymentPlan = "monthly" | "annual" | "custom"

export default function NewCompanyPage() {
  const [companyName, setCompanyName] = useState("")
  const [accountOwner, setAccountOwner] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  })
  const [numberOfLocations, setNumberOfLocations] = useState<number>(1)
  const [selectedPlan, setSelectedPlan] = useState<PaymentPlan>("monthly")
  const [locations, setLocations] = useState<LocationData[]>([
    {
      name: "Location 1",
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

  const [customPrice, setCustomPrice] = useState<string>("")
  const [hasTermCommitment, setHasTermCommitment] = useState<boolean>(false)
  const [customCommitment, setCustomCommitment] = useState<string>("none")

  const [includeEmployeeScheduler, setIncludeEmployeeScheduler] = useState<boolean>(false)
  const [includeChatFeature, setIncludeChatFeature] = useState<boolean>(false)

  const schedulerCostPerLocation = 25
  const chatCostPerLocation = 15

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
      accountOwner,
      numberOfLocations,
      selectedPlan,
      locations,
      monthlyCost,
      monthlySavings,
      ...(selectedPlan === "custom" && {
        customPrice,
        customCommitment: hasTermCommitment && customCommitment !== "" ? customCommitment : "none",
      }),
      includeEmployeeScheduler,
      includeChatFeature,
    }

    localStorage.setItem("newCompanyData", JSON.stringify(formData))

    // Navigate to review page
    window.location.href = "/new-company/review"
  }

  // Calculate monthly cost based on selected plan with location-specific add-ons
  const baseMonthlyRate =
    selectedPlan === "monthly"
      ? 89
      : selectedPlan === "annual"
        ? 69
        : selectedPlan === "custom"
          ? Number.parseFloat(customPrice) || 0
          : 0

  let totalAddOnsCost = 0
  if (includeEmployeeScheduler || includeChatFeature) {
    locations.forEach((location) => {
      if (includeEmployeeScheduler && !location.excludeEmployeeScheduler) {
        totalAddOnsCost += schedulerCostPerLocation
      }
      if (includeChatFeature && !location.excludeChatFeature) {
        totalAddOnsCost += chatCostPerLocation
      }
    })
  }

  const baseCost = numberOfLocations * baseMonthlyRate
  const monthlyCost = baseCost + totalAddOnsCost

  const monthlySavings =
    selectedPlan === "annual"
      ? numberOfLocations * (89 - 69) // Savings based on standard monthly vs annual
      : selectedPlan === "custom" && customPrice
        ? numberOfLocations * (89 - (Number.parseFloat(customPrice) || 0)) // Savings based on standard monthly vs custom price (base rate only)
        : 0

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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create New Company</h1>
          <p className="text-gray-600">Set up a new company with locations and account details.</p>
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
                  Company Name *
                </Label>
                <Input
                  id="companyName"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Enter company name"
                  required
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>

          {/* Account Owner Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Account Owner</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="ownerFirstName" className="text-sm font-medium text-gray-700">
                      First Name *
                    </Label>
                    <Input
                      id="ownerFirstName"
                      type="text"
                      value={accountOwner.firstName}
                      onChange={(e) => setAccountOwner({ ...accountOwner, firstName: e.target.value })}
                      placeholder="Enter first name"
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="ownerLastName" className="text-sm font-medium text-gray-700">
                      Last Name *
                    </Label>
                    <Input
                      id="ownerLastName"
                      type="text"
                      value={accountOwner.lastName}
                      onChange={(e) => setAccountOwner({ ...accountOwner, lastName: e.target.value })}
                      placeholder="Enter last name"
                      required
                      className="mt-1"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="ownerEmail" className="text-sm font-medium text-gray-700">
                      Email Address *
                    </Label>
                    <Input
                      id="ownerEmail"
                      type="email"
                      value={accountOwner.email}
                      onChange={(e) => setAccountOwner({ ...accountOwner, email: e.target.value })}
                      placeholder="Enter email address"
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="ownerPhone" className="text-sm font-medium text-gray-700">
                      Phone Number *
                    </Label>
                    <Input
                      id="ownerPhone"
                      type="tel"
                      value={accountOwner.phone}
                      onChange={(e) => setAccountOwner({ ...accountOwner, phone: e.target.value })}
                      placeholder="Enter phone number"
                      required
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          {/* Number of Locations */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Locations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Label htmlFor="numberOfLocations" className="text-sm font-medium text-gray-700">
                  How many locations will be created under this company? *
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
          {/* Payment Options */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Payment Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-6">
                <div
                  className={`border rounded-lg p-4 hover:border-blue-500 hover:shadow-md transition-all ${selectedPlan === "monthly" ? "border-blue-500 bg-blue-50" : ""}`}
                >
                  <div className="flex items-start gap-2">
                    <input
                      type="radio"
                      id="payment-monthly"
                      name="payment-option"
                      className="mt-1"
                      checked={selectedPlan === "monthly"}
                      onChange={() => setSelectedPlan("monthly")}
                    />
                    <div>
                      <Label htmlFor="payment-monthly" className="text-base font-medium text-gray-900">
                        Monthly Plan
                      </Label>
                      <p className="text-sm text-gray-600 mt-1">$89/month per location</p>
                      <p className="text-sm text-green-600 font-medium mt-1">First 14 days free</p>
                      <p className="text-xs text-gray-500 mt-2">No long-term commitment, cancel anytime</p>
                    </div>
                  </div>
                </div>
                <div
                  className={`border rounded-lg p-4 hover:border-blue-500 hover:shadow-md transition-all ${selectedPlan === "annual" ? "border-blue-500 bg-blue-50" : ""}`}
                >
                  <div className="flex items-start gap-2">
                    <input
                      type="radio"
                      id="payment-annual"
                      name="payment-option"
                      className="mt-1"
                      checked={selectedPlan === "annual"}
                      onChange={() => setSelectedPlan("annual")}
                    />
                    <div>
                      <Label htmlFor="payment-annual" className="text-base font-medium text-gray-900">
                        Annual Plan
                      </Label>
                      <p className="text-sm text-gray-600 mt-1">$69/month per location</p>
                      <p className="text-sm text-green-600 font-medium mt-1">First 14 days free</p>
                      <p className="text-sm font-medium mt-1 text-[rgba(0,103,179,1)]">Save $240 per location annually</p>
                      <p className="text-xs text-gray-500 mt-2">Billed monthly with 1-year commitment</p>
                    </div>
                  </div>
                </div>
                <div
                  className={`border rounded-lg p-4 hover:border-blue-500 hover:shadow-md transition-all ${selectedPlan === "custom" ? "border-blue-500 bg-blue-50" : ""}`}
                >
                  <div className="flex items-start gap-2">
                    <input
                      type="radio"
                      id="payment-custom"
                      name="payment-option"
                      className="mt-1"
                      checked={selectedPlan === "custom"}
                      onChange={() => setSelectedPlan("custom")}
                    />
                    <div>
                      <Label htmlFor="payment-custom" className="text-base font-medium text-gray-900">
                        Custom Plan
                      </Label>
                      <p className="text-xs text-gray-500 mt-2">Set a custom price and commitment term.</p>
                      {selectedPlan === "custom" && (
                        <div className="mt-4 space-y-4">
                          <div>
                            <Label htmlFor="customPrice" className="text-sm font-medium text-gray-700">
                              Monthly Price per Location ($)
                            </Label>
                            <Input
                              id="customPrice"
                              type="number"
                              value={customPrice}
                              onChange={(e) => setCustomPrice(e.target.value)}
                              placeholder="e.g., 75"
                              required={selectedPlan === "custom"}
                              className="mt-1"
                              min="0"
                              step="any"
                            />
                          </div>
                          <div>
                            <Label className="text-sm font-medium text-gray-700">Commitment Length</Label>
                            <div className="mt-1">
                              {!hasTermCommitment ? (
                                <p className="text-sm text-gray-600 py-2">No Commitment | Month-to-Month</p>
                              ) : (
                                <div className="flex items-center gap-2">
                                  <Input
                                    id="customCommitmentMonths"
                                    type="number"
                                    value={customCommitment === "none" ? "" : customCommitment}
                                    onChange={(e) => {
                                      const val = e.target.value
                                      // Allow empty string for clearing, or positive integers
                                      if (val === "" || (Number(val) > 0 && Number.isInteger(Number(val)))) {
                                        setCustomCommitment(val === "" ? "" : val)
                                      }
                                    }}
                                    placeholder="e.g., 12"
                                    required={selectedPlan === "custom" && hasTermCommitment && customCommitment === ""}
                                    className="w-24"
                                    min="1"
                                  />
                                  <span className="text-sm text-gray-700">months</span>
                                </div>
                              )}
                            </div>
                            <div className="mt-2 flex items-center">
                              <Checkbox
                                id="hasTermCommitment"
                                checked={hasTermCommitment}
                                onCheckedChange={(checked) => {
                                  setHasTermCommitment(Boolean(checked))
                                  if (!checked) {
                                    setCustomCommitment("none")
                                  } else {
                                    setCustomCommitment("")
                                  }
                                }}
                                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                              />
                              <Label htmlFor="hasTermCommitment" className="ml-2 text-sm font-medium text-gray-700">
                                Add Term Commitment
                              </Label>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-sm text-gray-500 mt-2">
                <p>All plans include full access to all features and customer support.</p>
                <p className="mt-1">Total cost will be calculated based on the number of locations.</p>
              </div>
              <div className="border-t pt-4 mt-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-lg font-semibold text-gray-900">
                    Monthly Estimated Total: ${monthlyCost.toFixed(2)} for {numberOfLocations} location
                    {numberOfLocations > 1 ? "s" : ""} on the{" "}
                    {selectedPlan === "monthly" ? "Monthly" : selectedPlan === "annual" ? "Annual" : `Custom`} plan
                    {selectedPlan === "custom" &&
                      hasTermCommitment &&
                      customCommitment !== "none" &&
                      customCommitment !== "" &&
                      ` with a ${customCommitment}-month commitment`}
                    .
                  </p>
                  {(includeEmployeeScheduler || includeChatFeature) && (
                    <div className="text-sm text-gray-700 mt-1">
                      <span className="font-medium">Includes:</span>
                      {includeEmployeeScheduler && (
                        <span>
                          {" "}
                          Employee Scheduler (+$
                          <span className="font-semibold">
                            {(
                              schedulerCostPerLocation * locations.filter((loc) => !loc.excludeEmployeeScheduler).length
                            ).toFixed(2)}
                          </span>
                          /month for {locations.filter((loc) => !loc.excludeEmployeeScheduler).length} location
                          {locations.filter((loc) => !loc.excludeEmployeeScheduler).length !== 1 ? "s" : ""})
                        </span>
                      )}
                      {includeEmployeeScheduler && includeChatFeature && ", "}
                      {includeChatFeature && (
                        <span>
                          {" "}
                          Chat Feature (+$
                          <span className="font-semibold">
                            {(chatCostPerLocation * locations.filter((loc) => !loc.excludeChatFeature).length).toFixed(
                              2,
                            )}
                          </span>
                          /month for {locations.filter((loc) => !loc.excludeChatFeature).length} location
                          {locations.filter((loc) => !loc.excludeChatFeature).length !== 1 ? "s" : ""})
                        </span>
                      )}
                    </div>
                  )}
                  {selectedPlan === "annual" && monthlySavings > 0 && (
                    <p className="text-sm text-green-600 font-medium mt-1">
                      You save ${monthlySavings.toFixed(2)} per month (${(monthlySavings * 12).toFixed(2)} annually)
                      with the Annual plan!
                    </p>
                  )}
                  {selectedPlan === "custom" && customPrice && monthlySavings !== 0 && (
                    <p
                      className={`text-sm font-medium mt-1 ${monthlySavings > 0 ? "text-green-600" : "text-orange-600"}`}
                    >
                      {monthlySavings > 0 ? "You save" : "This is"} ${Math.abs(monthlySavings).toFixed(2)} per month
                      {monthlySavings > 0
                        ? " compared to the standard Monthly plan!"
                        : " more than the standard Monthly plan."}
                    </p>
                  )}
                  <p className="text-sm text-gray-500 mt-1">
                    This estimate does not include any applicable sales taxes.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Optional Add-ons */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Optional Add-ons</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="employeeScheduler"
                  checked={includeEmployeeScheduler}
                  onCheckedChange={(checked) => setIncludeEmployeeScheduler(Boolean(checked))}
                  className="mt-1"
                />
                <div>
                  <Label htmlFor="employeeScheduler" className="font-medium text-gray-900">
                    Employee Scheduler
                  </Label>
                  <p className="text-sm text-gray-600">Streamline staff scheduling and management.</p>
                  <p className="text-sm font-semibold text-[rgba(0,103,179,1)]">+${schedulerCostPerLocation}/month per location</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="chatFeature"
                  checked={includeChatFeature}
                  onCheckedChange={(checked) => setIncludeChatFeature(Boolean(checked))}
                  className="mt-1"
                />
                <div>
                  <Label htmlFor="chatFeature" className="font-medium text-gray-900">
                    Chat Feature
                  </Label>
                  <p className="text-sm text-gray-600">Enable real-time communication with customers.</p>
                  <p className="text-sm font-semibold text-[rgba(0,103,179,1)]">+${chatCostPerLocation}/month per location</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Location Details */}
          <div className="space-y-6">
            {locations.map((location, index) => (
              <Card key={index} className="bg-white">
                {" "}
                {/* Changed from div to Card and added bg-white */}
                <CardHeader>
                  {" "}
                  {/* Added CardHeader */}
                  <CardTitle className="text-lg font-semibold">Location {index + 1} Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 mt-0">
                  {" "}
                  {/* Added CardContent, removed mt-4 from original div */}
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
                  {(includeEmployeeScheduler || includeChatFeature) && (
                    <div className="border-t pt-4 mt-4">
                      <Label className="text-sm font-medium text-gray-700 mb-3 block">
                        Add-on Exclusions for this Location
                      </Label>
                      <div className="space-y-3">
                        {includeEmployeeScheduler && (
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id={`excludeEmployeeScheduler-${index}`}
                              checked={location.excludeEmployeeScheduler || false}
                              onCheckedChange={(checked) =>
                                updateLocation(index, "excludeEmployeeScheduler", Boolean(checked))
                              }
                            />
                            <Label htmlFor={`excludeEmployeeScheduler-${index}`} className="text-sm text-gray-700">
                              Exclude Employee Scheduler for this location
                            </Label>
                          </div>
                        )}
                        {includeChatFeature && (
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id={`excludeChatFeature-${index}`}
                              checked={location.excludeChatFeature || false}
                              onCheckedChange={(checked) =>
                                updateLocation(index, "excludeChatFeature", Boolean(checked))
                              }
                            />
                            <Label htmlFor={`excludeChatFeature-${index}`} className="text-sm text-gray-700">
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
            <Button type="submit" className="hover:bg-blue-700 bg-[rgba(0,103,179,1)]">
              Review Details
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
