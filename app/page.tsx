"use client"

import type React from "react"

import Link from "next/link" // Added for navigation
import { useState } from "react"
import { useRouter } from "next/navigation" // Added for navigation
import { Building2, MapPin, Search, Plus, MoreHorizontal, Menu, User, ChevronUp, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Card, CardContent } from "@/components/ui/card"
import { companiesData, locationsTableData, usersTableData } from "@/lib/data" // Import data
/*
  { name: "Cadillac Express", locations: 1, status: "Active", stripePlan: "Monthly", monthlyPrice: 89 },
  { name: "Cliff's Car Wash", locations: 3, status: "Pending", stripePlan: "Annual", monthlyPrice: 207 },
  { name: "Demo Car Wash", locations: 1, status: "Deactivated", stripePlan: "Monthly", monthlyPrice: 89 },
  { name: "Gorilla Car Wash", locations: 4, status: "Active", stripePlan: "Annual", monthlyPrice: 276 },
  { name: "Groove/Living H2O", locations: 5, status: "Active", stripePlan: "Monthly", monthlyPrice: 445 },
  { name: "Heritage Express", locations: 1, status: "Active", stripePlan: "Annual", monthlyPrice: 69 },
  { name: "Jetz Car Wash", locations: 2, status: "Active", stripePlan: "Monthly", monthlyPrice: 178 },
]
*/
const companies = companiesData // Use imported data
const locations = locationsTableData // Use imported data
const users = usersTableData // Use imported data

export default function WashUpDashboard() {
  const [activeTab, setActiveTab] = useState("Companies")
  const router = useRouter() // Initialize router
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean
    type: "deactivate" | "reactivate" | "delete" | "deactivateUser" | "deleteUser" | null
    companyName: string
    companyIndex: number
    userName?: string
    userIndex?: number
  }>({
    isOpen: false,
    type: null,
    companyName: "",
    companyIndex: -1,
  })

  const [sortConfig, setSortConfig] = useState<{
    key: string | null
    direction: "asc" | "desc"
  }>({
    key: null,
    direction: "asc",
  })

  const handleDeactivateCompany = (companyName: string, index: number) => {
    setConfirmDialog({
      isOpen: true,
      type: "deactivate",
      companyName,
      companyIndex: index,
    })
  }

  const handleReactivateCompany = (companyName: string, index: number) => {
    setConfirmDialog({
      isOpen: true,
      type: "reactivate",
      companyName,
      companyIndex: index,
    })
  }

  const handleDeleteCompany = (companyName: string, index: number) => {
    setConfirmDialog({
      isOpen: true,
      type: "delete",
      companyName,
      companyIndex: index,
    })
  }

  const handleDeactivateUser = (userName: string, index: number) => {
    setConfirmDialog({
      isOpen: true,
      type: "deactivateUser",
      companyName: "",
      companyIndex: -1,
      userName,
      userIndex: index,
    })
  }

  const handleDeleteUser = (userName: string, index: number) => {
    setConfirmDialog({
      isOpen: true,
      type: "deleteUser",
      companyName: "",
      companyIndex: -1,
      userName,
      userIndex: index,
    })
  }

  const confirmAction = () => {
    // Handle the actual action based on type
    if (confirmDialog.type?.includes("User")) {
      console.log(`${confirmDialog.type} action confirmed for ${confirmDialog.userName}`)
      alert(`User ${confirmDialog.type} action completed successfully!`)
    } else {
      console.log(`${confirmDialog.type} action confirmed for ${confirmDialog.companyName}`)
      alert(`Company ${confirmDialog.type} action completed successfully!`)
    }

    // Close dialog
    setConfirmDialog({
      isOpen: false,
      type: null,
      companyName: "",
      companyIndex: -1,
    })
  }

  const cancelAction = () => {
    setConfirmDialog({
      isOpen: false,
      type: null,
      companyName: "",
      companyIndex: -1,
    })
  }

  const handleCopyPaymentLink = (companyName: string) => {
    const paymentLink = `https://washup.com/payment/${companyName.toLowerCase().replace(/[^a-z0-9]/g, "-")}`
    navigator.clipboard.writeText(paymentLink)
    alert(`Payment link copied to clipboard for ${companyName}`)
  }

  const handleAddLocation = (companyName: string, index: number) => {
    // Create a URL-friendly version of the company name for the route
    const companySlug = companyName.toLowerCase().replace(/[^a-z0-9]/g, "-")
    // Navigate to the add location page with company info
    window.location.href = `/add-location/${companySlug}?name=${encodeURIComponent(companyName)}&plan=${companies[index].stripePlan}&price=${companies[index].monthlyPrice / companies[index].locations}`
  }

  const handleCompanyRowClick = (companyName: string, e: React.MouseEvent<HTMLTableRowElement>) => {
    // Prevent row click if the click is on the dropdown menu trigger or its children
    if ((e.target as HTMLElement).closest("[data-radix-dropdown-menu-trigger]")) {
      return
    }
    const companySlug = companyName.toLowerCase().replace(/[^a-z0-9]/g, "-")
    router.push(`/company/${companySlug}?name=${encodeURIComponent(companyName)}`)
  }

  const handleSort = (key: string) => {
    let direction: "asc" | "desc" = "asc"
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc"
    }
    setSortConfig({ key, direction })
  }

  const getSortedCompanies = () => {
    if (!sortConfig.key) {
      return companies
    }

    return [...companies].sort((a, b) => {
      switch (sortConfig.key) {
        case "name":
          const nameA = a.name.toLowerCase()
          const nameB = b.name.toLowerCase()
          if (sortConfig.direction === "asc") {
            return nameA < nameB ? -1 : nameA > nameB ? 1 : 0
          } else {
            return nameA > nameB ? -1 : nameA < nameB ? 1 : 0
          }

        case "locations":
          if (sortConfig.direction === "asc") {
            return b.locations - a.locations // Most to least
          } else {
            return a.locations - b.locations // Least to most
          }

        case "stripePlan":
          const planOrder = { Monthly: 0, Annual: 1 }
          const planA = planOrder[a.stripePlan as keyof typeof planOrder]
          const planB = planOrder[b.stripePlan as keyof typeof planOrder]
          if (sortConfig.direction === "asc") {
            return planA - planB // Monthly then Annual
          } else {
            return planB - planA // Annual then Monthly
          }

        case "monthlyPrice":
          if (sortConfig.direction === "asc") {
            return b.monthlyPrice - a.monthlyPrice // Most to least
          } else {
            return a.monthlyPrice - b.monthlyPrice // Least to most
          }

        case "status":
          const statusOrder = { Pending: 0, Active: 1, Deactivated: 2 }
          const statusA = statusOrder[a.status as keyof typeof statusOrder]
          const statusB = statusOrder[b.status as keyof typeof statusOrder]
          return statusA - statusB

        default:
          return 0
      }
    })
  }

  const getSortedLocations = () => {
    if (!sortConfig.key) {
      return locations
    }

    return [...locations].sort((a, b) => {
      switch (sortConfig.key) {
        case "id":
          if (sortConfig.direction === "asc") {
            return a.id - b.id
          } else {
            return b.id - a.id
          }

        case "name":
          const nameA = a.name.toLowerCase()
          const nameB = b.name.toLowerCase()
          if (sortConfig.direction === "asc") {
            return nameA < nameB ? -1 : nameA > nameB ? 1 : 0
          } else {
            return nameA > nameB ? -1 : nameA < nameB ? 1 : 0
          }

        case "company":
          const companyA = a.company.toLowerCase()
          const companyB = b.company.toLowerCase()
          if (sortConfig.direction === "asc") {
            return companyA < companyB ? -1 : companyA > companyB ? 1 : 0
          } else {
            return companyA > companyB ? -1 : companyA < companyB ? 1 : 0
          }

        case "address":
          const addressA = a.address.toLowerCase()
          const addressB = b.address.toLowerCase()
          if (sortConfig.direction === "asc") {
            return addressA < addressB ? -1 : addressA > addressB ? 1 : 0
          } else {
            return addressA > addressB ? -1 : addressA < addressB ? 1 : 0
          }

        case "status":
          const statusOrder = { Active: 0, Deactivated: 1 }
          const statusA = statusOrder[a.status as keyof typeof statusOrder]
          const statusB = statusOrder[b.status as keyof typeof statusOrder]
          return statusA - statusB

        default:
          return 0
      }
    })
  }

  const getSortedUsers = () => {
    if (!sortConfig.key) {
      return users
    }

    return [...users].sort((a, b) => {
      switch (sortConfig.key) {
        case "id":
          if (sortConfig.direction === "asc") {
            return a.id - b.id
          } else {
            return b.id - a.id
          }

        case "name":
          const nameA = a.name.toLowerCase()
          const nameB = b.name.toLowerCase()
          if (sortConfig.direction === "asc") {
            return nameA < nameB ? -1 : nameA > nameB ? 1 : 0
          } else {
            return nameA > nameB ? -1 : nameA < nameB ? 1 : 0
          }

        case "email":
          const emailA = a.email.toLowerCase()
          const emailB = b.email.toLowerCase()
          if (sortConfig.direction === "asc") {
            return emailA < emailB ? -1 : emailA > emailB ? 1 : 0
          } else {
            return emailA > emailB ? -1 : emailA < emailB ? 1 : 0
          }

        case "company":
          const companyA = a.company.toLowerCase()
          const companyB = b.company.toLowerCase()
          if (sortConfig.direction === "asc") {
            return companyA < companyB ? -1 : companyA > companyB ? 1 : 0
          } else {
            return companyA > companyB ? -1 : companyA < companyB ? 1 : 0
          }

        case "role":
          const roleA = a.role.toLowerCase()
          const roleB = b.role.toLowerCase()
          if (sortConfig.direction === "asc") {
            return roleA < roleB ? -1 : roleA > roleB ? 1 : 0
          } else {
            return roleA > roleB ? -1 : roleA < roleB ? 1 : 0
          }

        case "status":
          const statusOrder = { Active: 0, Pending: 1, Deactivated: 2 }
          const statusA = statusOrder[a.status as keyof typeof statusOrder]
          const statusB = statusOrder[b.status as keyof typeof statusOrder]
          return statusA - statusB

        default:
          return 0
      }
    })
  }

  const getButtonText = () => {
    switch (activeTab) {
      case "Companies":
        return "New Company"
      case "Locations":
        return "New Location"
      case "Users":
        return "New User"
      default:
        return "New"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(!sidebarOpen)}>
          <Menu className="h-5 w-5" />
        </Button>
      </header>
      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`bg-white border-r border-gray-200 w-56 min-h-screen ${sidebarOpen ? "block" : "hidden"} lg:block`}
        >
          <div className="p-4">
            <div className="flex items-center gap-2 text-gray-700">
              <User className="h-5 w-5" />
              <span className="font-medium">Admin</span>
            </div>
          </div>
        </aside>
        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Link href="/reports/companies">
              <Card className="bg-white hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-gray-600 text-sm font-medium mb-1">Total Companies</h3>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-blue-600">7</span>
                        <span className="text-gray-600 text-sm">Active</span>
                      </div>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-lg font-semibold text-green-500">+2</span>
                        <span className="text-gray-500 text-sm">this month</span>
                      </div>
                    </div>
                    <Building2 className="h-8 w-8 text-gray-400" />
                  </div>
                </CardContent>
              </Card>
            </Link>
            <Link href="/reports/locations">
              <Card className="bg-white hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-gray-600 text-sm font-medium mb-1">Total Locations</h3>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-green-600">17</span>
                        <span className="text-gray-600 text-sm">Active</span>
                      </div>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-lg font-semibold text-green-500">+5</span>
                        <span className="text-gray-500 text-sm">this month</span>
                      </div>
                    </div>
                    <MapPin className="h-8 w-8 text-gray-400" />
                  </div>
                </CardContent>
              </Card>
            </Link>
            <Link href="/reports/revenue">
              <Card className="bg-white hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-gray-600 text-sm font-medium mb-1">Monthly Revenue</h3>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-emerald-600">$1,353</span>
                        <span className="text-gray-600 text-sm">MRR</span>
                      </div>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-lg font-semibold text-green-500">+$414</span>
                        <span className="text-gray-500 text-sm">this month</span>
                      </div>
                    </div>
                    <div className="h-8 w-8 text-gray-400 flex items-center justify-center">
                      <span className="text-2xl">💰</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
            <Link href="/reports/plans">
              <Card className="bg-white hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-gray-600 text-sm font-medium mb-1">Plan Distribution</h3>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Monthly</span>
                          <span className="text-sm font-medium text-blue-600">4 companies</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Annual</span>
                          <span className="text-sm font-medium text-purple-600">3 companies</span>
                        </div>
                      </div>
                      <div className="mt-2 text-xs text-gray-500">43% on annual plans</div>
                    </div>
                    <div className="h-8 w-8 text-gray-400 flex items-center justify-center">
                      <span className="text-2xl">📊</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
          {/* Admin Section */}
          <Card className="bg-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Admin</h2>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input placeholder="Search" className="pl-10 w-64" />
                  </div>
                  <Button
                    className="hover:bg-blue-700 bg-[rgba(0,103,179,1)]"
                    onClick={() => (window.location.href = "/new-company")}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    {getButtonText()}
                  </Button>
                </div>
              </div>
              {/* Tabs */}
              <div className="border-b border-gray-200 mb-6">
                <nav className="flex space-x-8">
                  <button
                    onClick={() => setActiveTab("Companies")}
                    className={`py-2 px-1 border-b-2 font-medium text-sm ${
                      activeTab === "Companies"
                        ? "border-blue-500 text-blue-600"
                        : "border-transparent text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    Companies
                  </button>
                  <button
                    onClick={() => setActiveTab("Locations")}
                    className={`py-2 px-1 border-b-2 font-medium text-sm ${
                      activeTab === "Locations"
                        ? "border-blue-500 text-blue-600"
                        : "border-transparent text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    Locations
                  </button>
                  <button
                    onClick={() => setActiveTab("Users")}
                    className={`py-2 px-1 border-b-2 font-medium text-sm ${
                      activeTab === "Users"
                        ? "border-blue-500 text-blue-600"
                        : "border-transparent text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    Users
                  </button>
                </nav>
              </div>
              {/* Table */}
              {activeTab === "Companies" && (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-gray-600 font-medium">
                        <button
                          className="flex items-center gap-2 hover:text-gray-900"
                          onClick={() => handleSort("name")}
                        >
                          Name
                          <div className="flex flex-col">
                            <ChevronUp
                              className={`h-3 w-3 ${sortConfig.key === "name" && sortConfig.direction === "asc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                            <ChevronDown
                              className={`h-3 w-3 -mt-1 ${sortConfig.key === "name" && sortConfig.direction === "desc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                          </div>
                        </button>
                      </TableHead>
                      <TableHead className="text-gray-600 font-medium">
                        <button
                          className="flex items-center gap-2 hover:text-gray-900"
                          onClick={() => handleSort("locations")}
                        >
                          # of Locations
                          <div className="flex flex-col">
                            <ChevronUp
                              className={`h-3 w-3 ${sortConfig.key === "locations" && sortConfig.direction === "asc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                            <ChevronDown
                              className={`h-3 w-3 -mt-1 ${sortConfig.key === "locations" && sortConfig.direction === "desc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                          </div>
                        </button>
                      </TableHead>
                      <TableHead className="text-gray-600 font-medium">
                        <button
                          className="flex items-center gap-2 hover:text-gray-900"
                          onClick={() => handleSort("stripePlan")}
                        >
                          Stripe Plan
                          <div className="flex flex-col">
                            <ChevronUp
                              className={`h-3 w-3 ${sortConfig.key === "stripePlan" && sortConfig.direction === "asc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                            <ChevronDown
                              className={`h-3 w-3 -mt-1 ${sortConfig.key === "stripePlan" && sortConfig.direction === "desc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                          </div>
                        </button>
                      </TableHead>
                      <TableHead className="text-gray-600 font-medium">
                        <button
                          className="flex items-center gap-2 hover:text-gray-900"
                          onClick={() => handleSort("monthlyPrice")}
                        >
                          Monthly Revenue
                          <div className="flex flex-col">
                            <ChevronUp
                              className={`h-3 w-3 ${sortConfig.key === "monthlyPrice" && sortConfig.direction === "asc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                            <ChevronDown
                              className={`h-3 w-3 -mt-1 ${sortConfig.key === "monthlyPrice" && sortConfig.direction === "desc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                          </div>
                        </button>
                      </TableHead>
                      <TableHead className="text-gray-600 font-medium">
                        <button
                          className="flex items-center gap-2 hover:text-gray-900"
                          onClick={() => handleSort("status")}
                        >
                          Status
                          <div className="flex flex-col">
                            <ChevronUp
                              className={`h-3 w-3 ${sortConfig.key === "status" && sortConfig.direction === "asc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                            <ChevronDown
                              className={`h-3 w-3 -mt-1 ${sortConfig.key === "status" && sortConfig.direction === "desc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                          </div>
                        </button>
                      </TableHead>
                      <TableHead className="w-12"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getSortedCompanies().map((company, index) => (
                      <TableRow
                        key={index}
                        className="hover:bg-gray-50 cursor-pointer"
                        onClick={(e) => handleCompanyRowClick(company.name, e)}
                      >
                        <TableCell className="font-medium text-gray-900">{company.name}</TableCell>
                        <TableCell className="text-gray-600">{company.locations}</TableCell>
                        <TableCell className="text-gray-600">{company.stripePlan}</TableCell>
                        <TableCell className="text-gray-600">${company.monthlyPrice}</TableCell>
                        <TableCell>
                          <Badge
                            className={
                              company.status === "Active"
                                ? "bg-green-100 text-green-800 hover:bg-green-100"
                                : company.status === "Pending"
                                  ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                                  : "bg-red-100 text-red-800 hover:bg-red-100"
                            }
                          >
                            {company.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleAddLocation(company.name, index)
                                }}
                              >
                                Add Another Location
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={(e) => e.stopPropagation()}>Login As</DropdownMenuItem>
                              {company.status === "Pending" && (
                                <DropdownMenuItem
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleCopyPaymentLink(company.name)
                                  }}
                                >
                                  Copy Payment Link
                                </DropdownMenuItem>
                              )}
                              {company.status === "Active" ? (
                                <DropdownMenuItem
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleDeactivateCompany(company.name, index)
                                  }}
                                >
                                  Deactivate
                                </DropdownMenuItem>
                              ) : company.status === "Deactivated" ? (
                                <DropdownMenuItem
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleReactivateCompany(company.name, index)
                                  }}
                                >
                                  Reactivate
                                </DropdownMenuItem>
                              ) : null}
                              {/* Edit Company Item - can navigate to the same page as row click */}
                              {company.status !== "Pending" && (
                                <DropdownMenuItem
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    const companySlug = company.name.toLowerCase().replace(/[^a-z0-9]/g, "-")
                                    router.push(`/company/${companySlug}?name=${encodeURIComponent(company.name)}`)
                                  }}
                                >
                                  Edit Company
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem
                                className="text-red-600 focus:text-red-600"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleDeleteCompany(company.name, index)
                                }}
                              >
                                Delete Company
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
              {activeTab === "Locations" && (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-gray-600 font-medium">
                        <button
                          className="flex items-center gap-2 hover:text-gray-900"
                          onClick={() => handleSort("id")}
                        >
                          ID
                          <div className="flex flex-col">
                            <ChevronUp
                              className={`h-3 w-3 ${sortConfig.key === "id" && sortConfig.direction === "asc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                            <ChevronDown
                              className={`h-3 w-3 -mt-1 ${sortConfig.key === "id" && sortConfig.direction === "desc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                          </div>
                        </button>
                      </TableHead>
                      <TableHead className="text-gray-600 font-medium">
                        <button
                          className="flex items-center gap-2 hover:text-gray-900"
                          onClick={() => handleSort("name")}
                        >
                          Name
                          <div className="flex flex-col">
                            <ChevronUp
                              className={`h-3 w-3 ${sortConfig.key === "name" && sortConfig.direction === "asc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                            <ChevronDown
                              className={`h-3 w-3 -mt-1 ${sortConfig.key === "name" && sortConfig.direction === "desc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                          </div>
                        </button>
                      </TableHead>
                      <TableHead className="text-gray-600 font-medium">
                        <button
                          className="flex items-center gap-2 hover:text-gray-900"
                          onClick={() => handleSort("company")}
                        >
                          Company
                          <div className="flex flex-col">
                            <ChevronUp
                              className={`h-3 w-3 ${sortConfig.key === "company" && sortConfig.direction === "asc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                            <ChevronDown
                              className={`h-3 w-3 -mt-1 ${sortConfig.key === "company" && sortConfig.direction === "desc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                          </div>
                        </button>
                      </TableHead>
                      <TableHead className="text-gray-600 font-medium">
                        <button
                          className="flex items-center gap-2 hover:text-gray-900"
                          onClick={() => handleSort("address")}
                        >
                          Address
                          <div className="flex flex-col">
                            <ChevronUp
                              className={`h-3 w-3 ${sortConfig.key === "address" && sortConfig.direction === "asc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                            <ChevronDown
                              className={`h-3 w-3 -mt-1 ${sortConfig.key === "address" && sortConfig.direction === "desc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                          </div>
                        </button>
                      </TableHead>
                      <TableHead className="text-gray-600 font-medium">
                        <button
                          className="flex items-center gap-2 hover:text-gray-900"
                          onClick={() => handleSort("status")}
                        >
                          Status
                          <div className="flex flex-col">
                            <ChevronUp
                              className={`h-3 w-3 ${sortConfig.key === "status" && sortConfig.direction === "asc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                            <ChevronDown
                              className={`h-3 w-3 -mt-1 ${sortConfig.key === "status" && sortConfig.direction === "desc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                          </div>
                        </button>
                      </TableHead>
                      <TableHead className="w-12"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getSortedLocations().map((location, index) => (
                      <TableRow key={index} className="hover:bg-gray-50">
                        <TableCell className="text-gray-600">{location.id}</TableCell>
                        <TableCell className="font-medium text-gray-900">{location.name}</TableCell>
                        <TableCell className="text-gray-600">{location.company}</TableCell>
                        <TableCell className="text-gray-600">{location.address}</TableCell>
                        <TableCell>
                          <Badge
                            className={
                              location.status === "Active"
                                ? "bg-green-100 text-green-800 hover:bg-green-100"
                                : "bg-red-100 text-red-800 hover:bg-red-100"
                            }
                          >
                            {location.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>View Details</DropdownMenuItem>
                              <DropdownMenuItem>Edit Location</DropdownMenuItem>
                              {location.status === "Active" ? (
                                <DropdownMenuItem>Deactivate</DropdownMenuItem>
                              ) : (
                                <DropdownMenuItem>Reactivate</DropdownMenuItem>
                              )}
                              <DropdownMenuItem className="text-red-600 focus:text-red-600">
                                Delete Location
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
              {activeTab === "Users" && (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-gray-600 font-medium">
                        <button
                          className="flex items-center gap-2 hover:text-gray-900"
                          onClick={() => handleSort("name")}
                        >
                          Name
                          <div className="flex flex-col">
                            <ChevronUp
                              className={`h-3 w-3 ${sortConfig.key === "name" && sortConfig.direction === "asc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                            <ChevronDown
                              className={`h-3 w-3 -mt-1 ${sortConfig.key === "name" && sortConfig.direction === "desc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                          </div>
                        </button>
                      </TableHead>
                      <TableHead className="text-gray-600 font-medium">
                        <button
                          className="flex items-center gap-2 hover:text-gray-900"
                          onClick={() => handleSort("email")}
                        >
                          Email
                          <div className="flex flex-col">
                            <ChevronUp
                              className={`h-3 w-3 ${sortConfig.key === "email" && sortConfig.direction === "asc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                            <ChevronDown
                              className={`h-3 w-3 -mt-1 ${sortConfig.key === "email" && sortConfig.direction === "desc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                          </div>
                        </button>
                      </TableHead>
                      <TableHead className="text-gray-600 font-medium">
                        <button
                          className="flex items-center gap-2 hover:text-gray-900"
                          onClick={() => handleSort("company")}
                        >
                          Company
                          <div className="flex flex-col">
                            <ChevronUp
                              className={`h-3 w-3 ${sortConfig.key === "company" && sortConfig.direction === "asc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                            <ChevronDown
                              className={`h-3 w-3 -mt-1 ${sortConfig.key === "company" && sortConfig.direction === "desc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                          </div>
                        </button>
                      </TableHead>
                      <TableHead className="text-gray-600 font-medium">
                        <button
                          className="flex items-center gap-2 hover:text-gray-900"
                          onClick={() => handleSort("role")}
                        >
                          Role
                          <div className="flex flex-col">
                            <ChevronUp
                              className={`h-3 w-3 ${sortConfig.key === "role" && sortConfig.direction === "asc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                            <ChevronDown
                              className={`h-3 w-3 -mt-1 ${sortConfig.key === "role" && sortConfig.direction === "desc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                          </div>
                        </button>
                      </TableHead>
                      <TableHead className="text-gray-600 font-medium">
                        <button
                          className="flex items-center gap-2 hover:text-gray-900"
                          onClick={() => handleSort("status")}
                        >
                          Status
                          <div className="flex flex-col">
                            <ChevronUp
                              className={`h-3 w-3 ${sortConfig.key === "status" && sortConfig.direction === "asc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                            <ChevronDown
                              className={`h-3 w-3 -mt-1 ${sortConfig.key === "status" && sortConfig.direction === "desc" ? "text-blue-600" : "text-gray-400"}`}
                            />
                          </div>
                        </button>
                      </TableHead>
                      <TableHead className="w-12"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getSortedUsers().map((user, index) => (
                      <TableRow key={index} className="hover:bg-gray-50">
                        <TableCell className="font-medium text-gray-900">{user.name}</TableCell>
                        <TableCell className="text-gray-600">{user.email}</TableCell>
                        <TableCell className="text-gray-600">{user.company}</TableCell>
                        <TableCell className="text-gray-600">{user.role}</TableCell>
                        <TableCell>
                          <Badge
                            className={
                              user.status === "Active"
                                ? "bg-green-100 text-green-800 hover:bg-green-100"
                                : user.status === "Pending"
                                  ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                                  : "bg-red-100 text-red-800 hover:bg-red-100"
                            }
                          >
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>View Profile</DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleDeactivateUser(user.name, index)}>
                                Deactivate User
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                className="text-red-600 focus:text-red-600"
                                onClick={() => handleDeleteUser(user.name, index)}
                              >
                                Delete User
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
          {/* User Profile Footer */}
          <div className="fixed bottom-4 left-4 bg-white rounded-lg shadow-lg p-3 flex items-center gap-3 border">
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-gray-600">W</span>
            </div>
            <div className="text-sm">
              <div className="font-medium text-gray-900">WashUp Admin</div>
              <div className="text-gray-500">Gorilla Car Wash</div>
            </div>
          </div>
          {/* Confirmation Dialog */}
          {confirmDialog.isOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {confirmDialog.type === "delete"
                    ? "Delete Company"
                    : confirmDialog.type === "deactivate"
                      ? "Deactivate Company"
                      : confirmDialog.type === "deleteUser"
                        ? "Delete User"
                        : confirmDialog.type === "deactivateUser"
                          ? "Deactivate User"
                          : "Reactivate Company"}
                </h3>
                <p className="text-gray-600 mb-6">
                  {confirmDialog.type === "deactivate" &&
                    `Are you sure you want to deactivate ${confirmDialog.companyName}? All locations within their organization will lose access immediately. This won't delete the company or any of their information and can be reactivated at any time.`}
                  {confirmDialog.type === "reactivate" &&
                    `Are you sure you want to reactivate ${confirmDialog.companyName}? By doing so, every location and user within the organization will get immediate access again.`}
                  {confirmDialog.type === "delete" &&
                    `Are you sure you want to delete ${confirmDialog.companyName}? This should only be done if this company was created by mistake. By deleting the company, all location and user information will be deleted and this action cannot be undone.`}
                  {confirmDialog.type === "deactivateUser" &&
                    `Are you sure you want to deactivate ${confirmDialog.userName}? This user will lose access immediately but can be reactivated at any time.`}
                  {confirmDialog.type === "deleteUser" &&
                    `Are you sure you want to delete ${confirmDialog.userName}? This action cannot be undone and all user data will be permanently removed.`}
                </p>
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={cancelAction}>
                    Cancel
                  </Button>
                  <Button
                    className={
                      confirmDialog.type === "delete" || confirmDialog.type === "deleteUser"
                        ? "bg-red-600 hover:bg-red-700"
                        : confirmDialog.type === "deactivate" || confirmDialog.type === "deactivateUser"
                          ? "bg-orange-600 hover:bg-orange-700"
                          : "bg-green-600 hover:bg-green-700"
                    }
                    onClick={confirmAction}
                  >
                    {confirmDialog.type === "delete" || confirmDialog.type === "deleteUser"
                      ? "Delete"
                      : confirmDialog.type === "deactivate" || confirmDialog.type === "deactivateUser"
                        ? "Deactivate"
                        : "Reactivate"}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
