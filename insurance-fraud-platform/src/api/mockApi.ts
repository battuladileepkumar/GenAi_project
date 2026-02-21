export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export interface Claim {
  id: string
  claimantName: string
  policyNumber: string
  claimAmount: number
  status: 'pending' | 'flagged' | 'approved' | 'rejected' | 'investigating'
  fraudScore: number
  submittedAt: string
  category: string
}

export interface AnalyticsData {
  fraudTrends: { month: string; value: number }[]
  claimsVolume: { category: string; count: number }[]
  riskCategories: { name: string; value: number; color: string }[]
  regionalData: { region: string; fraudRate: number }[]
}

export const mockClaims: Claim[] = Array.from({ length: 20 }, (_, i) => ({
  id: `CLM-${2024}${String(i + 1).padStart(4, '0')}`,
  claimantName: ['John Smith', 'Jane Doe', 'Robert Johnson', 'Emily Davis', 'Michael Wilson'][i % 5],
  policyNumber: `POL-${10000 + i}`,
  claimAmount: Math.floor(Math.random() * 50000) + 5000,
  status: ['pending', 'flagged', 'approved', 'investigating'][i % 4] as Claim['status'],
  fraudScore: Math.floor(Math.random() * 100),
  submittedAt: new Date(Date.now() - i * 86400000).toISOString(),
  category: ['Auto', 'Property', 'Health', 'Life'][i % 4],
}))

export const mockAnalytics: AnalyticsData = {
  fraudTrends: [
    { month: 'Jan', value: 12 },
    { month: 'Feb', value: 15 },
    { month: 'Mar', value: 11 },
    { month: 'Apr', value: 18 },
    { month: 'May', value: 14 },
    { month: 'Jun', value: 22 },
  ],
  claimsVolume: [
    { category: 'Auto', count: 1240 },
    { category: 'Property', count: 890 },
    { category: 'Health', count: 2100 },
    { category: 'Life', count: 450 },
  ],
  riskCategories: [
    { name: 'Low', value: 65, color: '#059669' },
    { name: 'Medium', value: 25, color: '#BFA181' },
    { name: 'High', value: 8, color: '#970747' },
    { name: 'Critical', value: 2, color: '#970747' },
  ],
  regionalData: [
    { region: 'Northeast', fraudRate: 4.2 },
    { region: 'Southeast', fraudRate: 5.8 },
    { region: 'Midwest', fraudRate: 3.1 },
    { region: 'Southwest', fraudRate: 6.4 },
    { region: 'West', fraudRate: 4.9 },
  ],
}

export async function submitClaim(data: Record<string, unknown>) {
  await delay(1500)
  return {
    success: true,
    claimId: `CLM-${Date.now()}`,
    fraudScore: Math.floor(Math.random() * 40) + 60,
    confidence: Math.floor(Math.random() * 15) + 85,
    riskCategory: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)],
  }
}

export async function getClaims(filters?: Record<string, string>) {
  await delay(500)
  let result = [...mockClaims]
  if (filters?.status) {
    result = result.filter(c => c.status === filters.status)
  }
  if (filters?.search) {
    const q = filters.search.toLowerCase()
    result = result.filter(c =>
      c.claimantName.toLowerCase().includes(q) ||
      c.id.toLowerCase().includes(q) ||
      c.policyNumber.toLowerCase().includes(q)
    )
  }
  return result
}

export async function getAnalytics() {
  await delay(400)
  return mockAnalytics
}
