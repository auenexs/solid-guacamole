import { db } from '../lib/supabase'
import { todayISODate } from '../lib/format'
import type { Photo } from '../lib/types'

export const PHOTO_BUCKET = 'plant-photos'

export async function listPhotos(plantId: string): Promise<Photo[]> {
  const { data, error } = await db()
    .from('photos')
    .select('*')
    .eq('plant_id', plantId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return (data ?? []) as Photo[]
}

export async function uploadPhoto(
  file: File,
  plantId: string,
  userId: string,
  caption?: string,
): Promise<Photo> {
  const ext = (file.name.split('.').pop() || 'jpg').toLowerCase()
  const path = `${userId}/${plantId}/${crypto.randomUUID()}.${ext}`

  const { error: upErr } = await db()
    .storage.from(PHOTO_BUCKET)
    .upload(path, file, { upsert: false, contentType: file.type })
  if (upErr) throw upErr

  const { data: pub } = db().storage.from(PHOTO_BUCKET).getPublicUrl(path)

  const { data, error } = await db()
    .from('photos')
    .insert({
      plant_id: plantId,
      user_id: userId,
      url: pub.publicUrl,
      storage_path: path,
      caption: caption?.trim() ? caption.trim() : null,
      taken_at: todayISODate(),
      is_primary: false,
    })
    .select()
    .single()
  if (error) throw error
  return data as Photo
}

export async function deletePhoto(photo: Photo): Promise<void> {
  // Remove the stored file first; ignore storage errors so a missing object
  // never blocks deleting the database row.
  await db().storage.from(PHOTO_BUCKET).remove([photo.storage_path])
  const { error } = await db().from('photos').delete().eq('id', photo.id)
  if (error) throw error
}

export async function setPrimaryPhoto(
  plantId: string,
  photo: Photo,
): Promise<void> {
  await db().from('photos').update({ is_primary: false }).eq('plant_id', plantId)
  await db().from('photos').update({ is_primary: true }).eq('id', photo.id)
  const { error } = await db()
    .from('plants')
    .update({ primary_photo_url: photo.url, updated_at: new Date().toISOString() })
    .eq('id', plantId)
  if (error) throw error
}
