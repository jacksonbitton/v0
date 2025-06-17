import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, TrendingUp } from "lucide-react"

export default function RevenueReportPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Revenue Report</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total MRR</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$1,353.00</div>
            <p className="text-xs text-muted-foreground">+$414.00 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Revenue Per Company (ARPC)</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$193.29</div>
            <p className="text-xs text-muted-foreground">Based on 7 active companies</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New MRR This Month</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$178.00</div>
            <p className="text-xs text-muted-foreground">From 2 new companies</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>MRR Trend Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80 bg-gray-100 flex items-center justify-center rounded-md">
            <p className="text-gray-500">[Line Chart Placeholder: MRR vs. Time]</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Revenue Breakdown by Plan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-60 bg-gray-100 flex items-center justify-center rounded-md">
            <p className="text-gray-500">[Pie/Bar Chart Placeholder: Revenue from Monthly, Annual, Custom plans]</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
