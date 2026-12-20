
const API_URL =
  import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/v1'

export function getToken() {
  return localStorage.getItem('sparelink_token')
}

export async function apiRequest(
  endpoint: string,
  options: RequestInit = {},
) {
  const token = getToken()

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(
      typeof data.detail === 'string'
        ? data.detail
        : `Request failed (${response.status})`,
    )
  }

  return data
}

export async function requestOtp(phone: string) {
  return apiRequest('/auth/request-otp', {
    method: 'POST',
    body: JSON.stringify({ phone }),
  })
}

export async function verifyOtp(payload: {
  phone: string
  otp: string
  full_name: string
  role: string
  preferred_language: string
}) {
  return apiRequest('/auth/verify-otp', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function fetchShops() {
  return apiRequest('/shops')
}

export async function fetchProducts() {
  return apiRequest('/products')
}

export async function registerShop(payload: {
  name: string
  address: string
  area: string
  phone: string
  latitude: number
  longitude: number
}) {
  return apiRequest('/shops', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}
