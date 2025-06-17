export interface LocationData {
  name: string
  country: string
  streetAddress: string
  city: string
  stateOrProvince: string
  zipOrPostal: string
  timezone: string
}

export type PaymentPlanType = "monthly" | "annual" | "custom"

export interface Company {
  name: string
  locations: number // count of locations for table display
  status: "Active" | "Pending" | "Deactivated"
  stripePlan: string // "Monthly" or "Annual" - for display in table
  monthlyPrice: number // calculated total for table display
  accountOwner: {
    name: string
    email: string
    phone: string
  }
  selectedPlan: PaymentPlanType // actual plan type for logic
  customPrice?: string
  hasTermCommitment?: boolean
  customCommitment?: string // e.g. "12" for 12 months, or "none"
  includeEmployeeScheduler: boolean
  includeChatFeature: boolean
  locationDetails: LocationData[] // Detailed list of locations
}

export const companiesData: Company[] = [
  {
    name: "Cadillac Express",
    locations: 1,
    status: "Active",
    stripePlan: "Monthly",
    monthlyPrice: 89,
    accountOwner: { name: "John Doe", email: "john@cadillac.com", phone: "123-456-7890" },
    selectedPlan: "monthly",
    includeEmployeeScheduler: false,
    includeChatFeature: false,
    locationDetails: [
      {
        name: "Cadillac Main St",
        country: "United States",
        streetAddress: "123 Main St",
        city: "Anytown",
        stateOrProvince: "CA",
        zipOrPostal: "90210",
        timezone: "America/Los_Angeles",
      },
    ],
  },
  {
    name: "Cliff's Car Wash",
    locations: 3,
    status: "Pending",
    stripePlan: "Annual",
    monthlyPrice: 207,
    accountOwner: { name: "Cliff Hanger", email: "cliff@cliffs.com", phone: "987-654-3210" },
    selectedPlan: "annual",
    includeEmployeeScheduler: true,
    includeChatFeature: false,
    locationDetails: [
      {
        name: "Cliff's Downtown",
        country: "United States",
        streetAddress: "456 Downtown Ave",
        city: "Cliff City",
        stateOrProvince: "TX",
        zipOrPostal: "75001",
        timezone: "America/Chicago",
      },
      {
        name: "Cliff's North",
        country: "United States",
        streetAddress: "789 North Rd",
        city: "Cliff City",
        stateOrProvince: "TX",
        zipOrPostal: "75002",
        timezone: "America/Chicago",
      },
      {
        name: "Cliff's West",
        country: "United States",
        streetAddress: "101 West End",
        city: "Cliff City",
        stateOrProvince: "TX",
        zipOrPostal: "75003",
        timezone: "America/Chicago",
      },
    ],
  },
  {
    name: "Demo Car Wash",
    locations: 1,
    status: "Deactivated",
    stripePlan: "Monthly",
    monthlyPrice: 89,
    accountOwner: { name: "Demo User", email: "demo@demo.com", phone: "555-0100" },
    selectedPlan: "monthly",
    includeEmployeeScheduler: false,
    includeChatFeature: false,
    locationDetails: [
      {
        name: "Demo Site 1",
        country: "United States",
        streetAddress: "2468 Demo Ave",
        city: "Demo City",
        stateOrProvince: "TX",
        zipOrPostal: "75001",
        timezone: "America/Chicago",
      },
    ],
  },
  {
    name: "Gorilla Car Wash",
    locations: 4,
    status: "Active",
    stripePlan: "Annual",
    monthlyPrice: 276,
    accountOwner: { name: "George Gorilla", email: "george@gorilla.com", phone: "555-0101" },
    selectedPlan: "annual",
    includeEmployeeScheduler: true,
    includeChatFeature: true,
    locationDetails: [
      {
        name: "Gorilla HQ",
        country: "United States",
        streetAddress: "1 Jungle Rd",
        city: "Gorilla Town",
        stateOrProvince: "FL",
        zipOrPostal: "33001",
        timezone: "America/New_York",
      },
      {
        name: "Gorilla Branch 1",
        country: "United States",
        streetAddress: "2 Jungle Rd",
        city: "Gorilla Town",
        stateOrProvince: "FL",
        zipOrPostal: "33002",
        timezone: "America/New_York",
      },
      {
        name: "Gorilla Branch 2",
        country: "United States",
        streetAddress: "3 Jungle Rd",
        city: "Gorilla Town",
        stateOrProvince: "FL",
        zipOrPostal: "33003",
        timezone: "America/New_York",
      },
      {
        name: "Gorilla Branch 3",
        country: "United States",
        streetAddress: "4 Jungle Rd",
        city: "Gorilla Town",
        stateOrProvince: "FL",
        zipOrPostal: "33004",
        timezone: "America/New_York",
      },
    ],
  },
  {
    name: "Groove/Living H2O",
    locations: 5,
    status: "Active",
    stripePlan: "Monthly",
    monthlyPrice: 445,
    accountOwner: { name: "Groovy Dude", email: "groovy@h2o.com", phone: "555-0102" },
    selectedPlan: "monthly",
    includeEmployeeScheduler: false,
    includeChatFeature: false,
    locationDetails: [
      {
        name: "H2O Main",
        country: "United States",
        streetAddress: "1 Water St",
        city: "Aqua City",
        stateOrProvince: "CA",
        zipOrPostal: "90211",
        timezone: "America/Los_Angeles",
      },
      {
        name: "H2O Branch 1",
        country: "United States",
        streetAddress: "2 Water St",
        city: "Aqua City",
        stateOrProvince: "CA",
        zipOrPostal: "90212",
        timezone: "America/Los_Angeles",
      },
      {
        name: "H2O Branch 2",
        country: "United States",
        streetAddress: "3 Water St",
        city: "Aqua City",
        stateOrProvince: "CA",
        zipOrPostal: "90213",
        timezone: "America/Los_Angeles",
      },
      {
        name: "H2O Branch 3",
        country: "United States",
        streetAddress: "4 Water St",
        city: "Aqua City",
        stateOrProvince: "CA",
        zipOrPostal: "90214",
        timezone: "America/Los_Angeles",
      },
      {
        name: "H2O Branch 4",
        country: "United States",
        streetAddress: "5 Water St",
        city: "Aqua City",
        stateOrProvince: "CA",
        zipOrPostal: "90215",
        timezone: "America/Los_Angeles",
      },
    ],
  },
  {
    name: "Heritage Express",
    locations: 1,
    status: "Active",
    stripePlan: "Annual",
    monthlyPrice: 69,
    accountOwner: { name: "Harry Heritage", email: "harry@heritage.com", phone: "555-0103" },
    selectedPlan: "annual",
    includeEmployeeScheduler: false,
    includeChatFeature: false,
    locationDetails: [
      {
        name: "Heritage Old Town",
        country: "United States",
        streetAddress: "1 Old Rd",
        city: "Historicville",
        stateOrProvince: "VA",
        zipOrPostal: "22001",
        timezone: "America/New_York",
      },
    ],
  },
  {
    name: "Jetz Car Wash",
    locations: 2,
    status: "Active",
    stripePlan: "Monthly",
    monthlyPrice: 178,
    accountOwner: { name: "Jenny Jetz", email: "jenny@jetz.com", phone: "555-0104" },
    selectedPlan: "monthly",
    includeEmployeeScheduler: false,
    includeChatFeature: false,
    locationDetails: [
      {
        name: "Jetz Airport",
        country: "United States",
        streetAddress: "1 Airport Ln",
        city: "Flight City",
        stateOrProvince: "GA",
        zipOrPostal: "30301",
        timezone: "America/New_York",
      },
      {
        name: "Jetz Downtown",
        country: "United States",
        streetAddress: "2 City Center",
        city: "Flight City",
        stateOrProvince: "GA",
        zipOrPostal: "30302",
        timezone: "America/New_York",
      },
    ],
  },
]

export const locationsTableData = [
  {
    id: 7,
    name: "Self-Serve",
    company: "Gorilla Car Wash",
    status: "Active",
    address: "1234 Main St, Atlanta, GA 30309",
  },
  {
    id: 5,
    name: "Tunnel",
    company: "Gorilla Car Wash",
    status: "Active",
    address: "5678 Peachtree Rd, Atlanta, GA 30326",
  },
  {
    id: 46,
    name: "Anderson #1",
    company: "Papa Bear Carwash",
    status: "Active",
    address: "910 Anderson Blvd, Anderson, SC 29621",
  },
  // ... (rest of your locations data)
]

export const usersTableData = [
  {
    id: 1,
    name: "John Smith",
    email: "john.smith@gorillacarwash.com",
    company: "Gorilla Car Wash",
    role: "Admin",
    status: "Active",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@gorillacarwash.com",
    company: "Gorilla Car Wash",
    role: "Manager",
    status: "Active",
  },
  // ... (rest of your users data)
]
