
import { ref } from 'vue'

const USERS_KEY = 'cityquest_users'
const SESSION_KEY = 'cityquest_session'

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
  } catch {
    return []
  }
}

function readSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null')
  } catch {
    return null
  }
}

export const currentUser = ref(readSession())

function saveSession(user) {
  const safeUser = {
    id: user.id,
    ime: user.ime,
    prezime: user.prezime,
    email: user.email,
    korisnickoIme: user.korisnickoIme
  }

  localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser))
  currentUser.value = safeUser
}

export function register(ime, prezime, email, korisnickoIme, lozinka) {
  const users = readUsers()

  const cleanEmail = email.trim().toLowerCase()

  if (users.some(u => u.email === cleanEmail)) {
    throw new Error('Ova e-adresa već je registrirana.')
  }

  const user = {
    id: Date.now(),
    ime: ime.trim(),
    prezime: prezime.trim(),
    email: cleanEmail,
    korisnickoIme: korisnickoIme.trim(),
    lozinka: lozinka
  }

  users.push(user)

  localStorage.setItem(USERS_KEY, JSON.stringify(users))

  saveSession(user)
}

export function login(email, lozinka) {
  const cleanEmail = email.trim().toLowerCase()

  const user = readUsers().find(
    u => u.email === cleanEmail && u.lozinka === lozinka
  )

  if (!user) {
    throw new Error('Neispravna e-adresa ili lozinka.')
  }

  saveSession(user)
}

export function logout() {
  localStorage.removeItem(SESSION_KEY)
  currentUser.value = null
}
