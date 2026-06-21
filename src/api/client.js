import axios from 'axios'
import Cookies from 'js-cookie'

export const TOKEN_KEY = 'jwt_token'

export const AUTH_URL =
  'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/auth/signin'

export const REFERRALS_URL =
  'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals'

export function getToken() {
  return Cookies.get(TOKEN_KEY)
}

export function setToken(token) {
  // Persist the JWT for one day. Used as Bearer credential on every request.
  Cookies.set(TOKEN_KEY, token, { expires: 1, sameSite: 'Lax' })
}

export function clearToken() {
  Cookies.remove(TOKEN_KEY)
}

function authHeaders() {
  const token = getToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

/**
 * POST email/password to the sign-in endpoint.
 * On success returns the JWT read from responseJson.data.token.
 * On failure throws an Error whose message is responseJson.message.
 */
export async function signIn(email, password) {
  try {
    const res = await axios.post(
      AUTH_URL,
      { email, password },
      { headers: { 'Content-Type': 'application/json' } }
    )
    const token = res?.data?.data?.token
    if (!token) {
      throw new Error('Invalid email or password')
    }
    return token
  } catch (err) {
    if (err.response) {
      const message =
        err.response.data?.message || 'Invalid email or password'
      throw new Error(message)
    }
    throw new Error(err.message || 'Something went wrong. Please try again.')
  }
}

/**
 * Normalise the referrals payload so callers can read fields off one object,
 * whether the API nests everything under `data` or sits beside `referrals`.
 */
function unwrap(payload) {
  if (!payload) return {}
  return payload.data && typeof payload.data === 'object'
    ? payload.data
    : payload
}

/**
 * Fetch the referrals dashboard data. Supports search (name or service) and
 * sort (asc | desc). The API returns the complete matching set — pagination
 * is handled client-side.
 */
export async function fetchReferrals({ search = '', sort = 'desc' } = {}) {
  const params = {}
  if (search) params.search = search
  if (sort) params.sort = sort

  const res = await axios.get(REFERRALS_URL, {
    headers: authHeaders(),
    params,
  })
  return unwrap(res.data)
}

/**
 * Fetch a single referral by id. Returns the matching row object or null.
 * The single-fetch `data` may be the row itself or contain a `referrals`
 * array — both are handled here.
 */
export async function fetchReferralById(id) {
  const res = await axios.get(REFERRALS_URL, {
    headers: authHeaders(),
    params: { id },
  })
  const data = unwrap(res.data)
  const wanted = String(id)

  // Case 1: data is the row itself.
  if (data && data.id != null && String(data.id) === wanted) {
    return data
  }
  // Case 2: data carries a referrals array.
  if (Array.isArray(data?.referrals)) {
    const match = data.referrals.find((r) => String(r.id) === wanted)
    if (match) return match
  }
  // Case 3: data itself is an array.
  if (Array.isArray(data)) {
    const match = data.find((r) => String(r.id) === wanted)
    if (match) return match
  }
  return null
}
