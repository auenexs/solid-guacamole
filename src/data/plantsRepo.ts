import { db } from '../lib/supabase'
import type { Plant, PlantInput } from '../lib/types'

const TABLE = 'plants'

export async function listPlants(): Promise<Plant[]> {
  const { data, error } = await db()
    .from(TABLE)
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return (data ?? []) as Plant[]
}

export async function getPlant(id: string): Promise<Plant | null> {
  const { data, error } = await db()
    .from(TABLE)
    .select('*')
    .eq('id', id)
    .maybeSingle()
  if (error) throw error
  return (data as Plant) ?? null
}

export async function createPlant(
  input: PlantInput,
  userId: string,
): Promise<Plant> {
  const { data, error } = await db()
    .from(TABLE)
    .insert({ ...input, user_id: userId })
    .select()
    .single()
  if (error) throw error
  return data as Plant
}

export async function updatePlant(
  id: string,
  patch: Partial<PlantInput>,
): Promise<Plant> {
  const { data, error } = await db()
    .from(TABLE)
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data as Plant
}

export async function deletePlant(id: string): Promise<void> {
  const { error } = await db().from(TABLE).delete().eq('id', id)
  if (error) throw error
}
