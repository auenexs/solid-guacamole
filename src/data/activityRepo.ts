import { db } from '../lib/supabase'
import type { ActivityLog, ActivityType } from '../lib/types'

const TABLE = 'activity_logs'

export async function listActivity(plantId: string): Promise<ActivityLog[]> {
  const { data, error } = await db()
    .from(TABLE)
    .select('*')
    .eq('plant_id', plantId)
    .order('date', { ascending: false })
    .order('created_at', { ascending: false })
  if (error) throw error
  return (data ?? []) as ActivityLog[]
}

export async function addActivity(input: {
  plant_id: string
  user_id: string
  type: ActivityType
  date: string
  notes?: string | null
}): Promise<ActivityLog> {
  const { data, error } = await db()
    .from(TABLE)
    .insert({ ...input, notes: input.notes?.trim() ? input.notes.trim() : null })
    .select()
    .single()
  if (error) throw error
  return data as ActivityLog
}

export async function deleteActivity(id: string): Promise<void> {
  const { error } = await db().from(TABLE).delete().eq('id', id)
  if (error) throw error
}
