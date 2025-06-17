"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { ArrowLeft, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface LocationData {
  name: string
  country: string
  streetAddress: string
  city: string
  stateOrProvince: string
  zipOrPostal: string
  timezone: string
}

interface FormData {
  companyName: string
  accountOwner: {
    name: string
    email: string
    phone: string
  }
  numberOfLocations: number
  selectedPlan: "monthly" | "annual"
  locations: LocationData[]
  monthlyCost: number
  monthlySavings: number
}

export default function ReviewCompanyPage() {
  const [formData, setFormData] = useState<FormData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load data from localStorage
    const savedData = localStorage.getItem("newCompanyData")
    if (savedData) {
      try {
        setFormData(JSON.parse(savedData))
      } catch (error) {
        console.error("Error parsing form data:", error)
      }
    }
    setIsLoading(false)
  }, [])

  const handleConfirmSubmission = () => {
    // Handle actual form submission
    if (formData) {
      console.log(formData)
      // Clear localStorage
      localStorage.removeItem("newCompanyData")
      // Show success message
      alert("Company created successfully!")
      // Redirect to dashboard
      window.location.href = "/"
    }
  }

  const handleBackToEdit = () => {
    // Navigate back to the form page
    window.location.href = "/new-company"
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading review data...</p>
        </div>
      </div>
    )
  }

  if (!formData) {
    return (
      <div className="min-h-screen bg-gray-50">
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
          <Card className="bg-red-50 border-red-200">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-red-800">No Data Found</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-red-700 mb-4">
                We couldn't find any company data to review. Please go back and fill out the company form.
              </p>
              <Button onClick={() => (window.location.href = "/new-company")} className="bg-blue-600 hover:bg-blue-700">
                Go to Company Form
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={handleBackToEdit}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Edit
          </Button>
          <Image src="/washup-logo-new.jpg" alt="WashUp" width={120} height={40} className="h-8 w-auto" priority />
        </div>
      </header>

      <div className="max-w-4xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Review Company Details</h1>
          <p className="text-gray-600">Please review all information before creating the company.</p>
        </div>

        <div className="mb-8 space-y-6">
          <Card className="bg-green-50 border-green-200">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-green-800">
                <div className="flex items-center gap-2">
                  <Check className="h-5 w-5" />
                  Final Review
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-green-700 mb-4">
                Please review all information below before creating the company. Click "Confirm & Create Company" to
                proceed or "Back to Edit" to make changes.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Company Information</h3>
                  <div className="bg-white p-4 rounded-md border">
                    <p>
                      <span className="font-medium">Company Name:</span> {formData.companyName}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Account Owner</h3>
                  <div className="bg-white p-4 rounded-md border">
                    <p>
                      <span className="font-medium">Name:</span> {formData.accountOwner.name}
                    </p>
                    <p>
                      <span className="font-medium">Email:</span> {formData.accountOwner.email}
                    </p>
                    <p>
                      <span className="font-medium">Phone:</span> {formData.accountOwner.phone}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Payment Plan</h3>
                  <div className="bg-white p-4 rounded-md border">
                    <p>
                      <span className="font-medium">Selected Plan:</span>{" "}
                      {formData.selectedPlan === "monthly"
                        ? "Monthly Plan ($89/month per location)"
                        : "Annual Plan ($69/month per location)"}
                    </p>
                    <p>
                      <span className="font-medium">Number of Locations:</span> {formData.numberOfLocations}
                    </p>
                    <p>
                      <span className="font-medium">Monthly Total:</span> ${formData.monthlyCost}
                    </p>
                    {formData.selectedPlan === "annual" && (
                      <p>
                        <span className="font-medium">Annual Savings:</span> ${formData.monthlySavings * 12}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Locations</h3>
                  <div className="space-y-4">
                    {formData.locations.map((location, index) => (
                      <div key={index} className="bg-white p-4 rounded-md border">
                        <p className="font-medium mb-2">{location.name}</p>
                        <p>{location.streetAddress}</p>
                        <p>
                          {location.city}, {location.stateOrProvince} {location.zipOrPostal}
                        </p>
                        <p>{location.country}</p>
                        <p>
                          <span className="font-medium">Timezone:</span>{" "}
                          {location.timezone && location.timezone.split("/")[1]
                            ? location.timezone.split("/")[1].replace("_", " ")
                            : location.timezone}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 pt-6">
          <Button type="button" variant="outline" onClick={handleBackToEdit}>
            Back to Edit
          </Button>
          <Button type="button" className="bg-green-600 hover:bg-green-700" onClick={handleConfirmSubmission}>
            Confirm & Create Company
          </Button>
        </div>
      </div>
    </div>
  )
}
