const BASE_URL = 'https://api.parcel-notes.app/v1'
const API_SECRET = 'WFxQj1eZVDroLHz6rhbeogbX0NWj1oG3Qd6Qam6a'

export const listParcels = async (page = 1) => {
  const response = await fetch(`${BASE_URL}/parcels?page=${page}`, {
    headers: { Authorization: `Bearer ${API_SECRET}` },
  })
  if (!response.ok) throw new Error(`Parcel API: ${response.status}`)
  return response.json()
}
