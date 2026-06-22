import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Calendar,
  Droplets,
  FlaskConical,
  Image as ImageIcon,
  Leaf,
  MapPin,
  PawPrint,
  Pencil,
  ShieldCheck,
  Sprout,
  Star,
  Sun,
  Thermometer,
  Trash2,
  Wind,
} from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import { deletePlant, getPlant, updatePlant } from '../data/plantsRepo'
import {
  deletePhoto,
  listPhotos,
  setPrimaryPhoto,
  uploadPhoto,
} from '../data/photosRepo'
import { addActivity, deleteActivity, listActivity } from '../data/activityRepo'
import type { ActivityLog, ActivityType, Photo, Plant } from '../lib/types'
import {
  ACTIVITY_TYPES,
  ENVIRONMENTS,
  HEALTH_STATUSES,
  HUMIDITY_LEVELS,
  LIGHT_LEVELS,
  labelFor,
} from '../lib/constants'
import { careDue, formatDate, tempRange, todayISODate } from '../lib/format'
import {
  Button,
  Field,
  Input,
  Section,
  Select,
  Stat,
  Textarea,
} from '../components/ui'
import { Badge } from '../components/Badge'
import { Spinner, FullPageLoader } from '../components/Spinner'
import { PhotoUploader } from '../components/PhotoUploader'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { EmptyState } from '../components/EmptyState'

export default function PlantDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [plant, setPlant] = useState<Plant | null>(null)
  const [photos, setPhotos] = useState<Photo[]>([])
  const [activity, setActivity] = useState<ActivityLog[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const [actType, setActType] = useState<ActivityType>('watered')
  const [actDate, setActDate] = useState(todayISODate())
  const [actNotes, setActNotes] = useState('')
  const [addingAct, setAddingAct] = useState(false)

  const load = useCallback(async () => {
    if (!id) return
    try {
      const [p, ph, ac] = await Promise.all([
        getPlant(id),
        listPhotos(id),
        listActivity(id),
      ])
      if (!p) {
        setError('Plant not found.')
        return
      }
      setPlant(p)
      setPhotos(ph)
      setActivity(ac)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load this plant.')
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    load()
  }, [load])

  async function changeHealth(value: Plant['health_status']) {
    if (!id || !plant) return
    setPlant({ ...plant, health_status: value })
    await updatePlant(id, { health_status: value })
  }

  async function quickLog(type: 'watered' | 'fertilized') {
    if (!id || !user) return
    const date = todayISODate()
    await addActivity({ plant_id: id, user_id: user.id, type, date })
    await updatePlant(
      id,
      type === 'watered' ? { last_watered_at: date } : { last_fed_at: date },
    )
    await load()
  }

  async function handleUpload(file: File) {
    if (!id || !user) return
    const created = await uploadPhoto(file, id, user.id)
    if (!plant?.primary_photo_url) await setPrimaryPhoto(id, created)
    await load()
  }

  async function makePrimary(photo: Photo) {
    if (!id) return
    await setPrimaryPhoto(id, photo)
    await load()
  }

  async function removePhoto(photo: Photo) {
    if (!id) return
    await deletePhoto(photo)
    if (plant?.primary_photo_url === photo.url) {
      const remaining = photos.filter((p) => p.id !== photo.id)
      await updatePlant(id, { primary_photo_url: remaining[0]?.url ?? null })
    }
    await load()
  }

  async function submitActivity() {
    if (!id || !user) return
    setAddingAct(true)
    try {
      await addActivity({
        plant_id: id,
        user_id: user.id,
        type: actType,
        date: actDate,
        notes: actNotes,
      })
      if (actType === 'watered') await updatePlant(id, { last_watered_at: actDate })
      if (actType === 'fertilized') await updatePlant(id, { last_fed_at: actDate })
      setActNotes('')
      await load()
    } finally {
      setAddingAct(false)
    }
  }

  async function handleDeletePlant() {
    if (!id) return
    setDeleting(true)
    try {
      await Promise.all(
        photos.map((p) =>
          deletePhoto(p).catch(() => {
            /* ignore individual photo errors during plant delete */
          }),
        ),
      )
      await deletePlant(id)
      navigate('/')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not delete this plant.')
      setDeleting(false)
      setConfirmDelete(false)
    }
  }

  if (loading) return <FullPageLoader />

  if (error || !plant) {
    return (
      <div className="space-y-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-sm text-leaf-600"
        >
          <ArrowLeft size={16} /> Back to my plants
        </Link>
        <EmptyState
          icon={<Leaf size={26} />}
          title="We couldn't find that plant"
          description={error ?? undefined}
        />
      </div>
    )
  }

  const water = careDue(plant.last_watered_at, plant.water_every_days, 'Water')
  const feed = careDue(plant.last_fed_at, plant.feed_every_days, 'Feed')

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-1 rounded-lg p-2 text-sm text-bark-500 hover:bg-leaf-100 dark:text-leaf-200 dark:hover:bg-leaf-800"
        >
          <ArrowLeft size={18} /> Back
        </Link>
        <div className="flex items-center gap-1">
          <Link to={`/plant/${plant.id}/edit`}>
            <Button variant="secondary">
              <Pencil size={16} /> Edit
            </Button>
          </Link>
          <button
            onClick={() => setConfirmDelete(true)}
            aria-label="Delete plant"
            className="rounded-lg p-2.5 text-terra-600 hover:bg-terra-50 dark:hover:bg-terra-900/30"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {/* Hero */}
      <div className="overflow-hidden rounded-2xl border border-bark-100 bg-white shadow-soft dark:border-leaf-800 dark:bg-leaf-800">
        <div className="relative aspect-[16/10] w-full bg-leaf-100 dark:bg-leaf-700">
          {plant.primary_photo_url ? (
            <img
              src={plant.primary_photo_url}
              alt={plant.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="grid h-full place-items-center text-leaf-400 dark:text-leaf-300">
              <Leaf size={56} strokeWidth={1.5} />
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4">
            <h1 className="font-serif text-2xl font-semibold text-white">
              {plant.name}
            </h1>
            <p className="text-sm text-white/80">
              {plant.species || 'Unknown species'}
              {plant.scientific_name ? ` · ${plant.scientific_name}` : ''}
            </p>
          </div>
        </div>
      </div>

      {/* Quick log */}
      <div className="grid grid-cols-2 gap-2">
        <Button variant="secondary" onClick={() => quickLog('watered')}>
          <Droplets size={16} /> Log watering
        </Button>
        <Button variant="secondary" onClick={() => quickLog('fertilized')}>
          <FlaskConical size={16} /> Log feeding
        </Button>
      </div>

      {/* Health */}
      <Section title="Health">
        <Field label="Current status">
          <Select
            value={plant.health_status}
            onChange={(e) =>
              changeHealth(e.target.value as Plant['health_status'])
            }
          >
            {HEALTH_STATUSES.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        </Field>
      </Section>

      {/* Care profile */}
      <Section title="Care profile">
        <div className="grid grid-cols-2 gap-2">
          <Stat
            icon={<Droplets size={13} />}
            label="Water"
            value={
              plant.water_every_days
                ? `Every ${plant.water_every_days}d · ${water.label}`
                : water.label
            }
          />
          <Stat
            icon={<Calendar size={13} />}
            label="Last watered"
            value={formatDate(plant.last_watered_at)}
          />
          <Stat
            icon={<Sun size={13} />}
            label="Sunlight"
            value={labelFor(LIGHT_LEVELS, plant.light_level)}
          />
          <Stat
            icon={<Leaf size={13} />}
            label="Shade tolerant"
            value={plant.shade_tolerant ? 'Yes' : 'No'}
          />
          <Stat
            icon={<FlaskConical size={13} />}
            label="Plant food"
            value={plant.fertilizer_type || '—'}
          />
          <Stat
            icon={<Sprout size={13} />}
            label="Feeding"
            value={
              plant.feed_every_days
                ? `Every ${plant.feed_every_days}d · ${feed.label}`
                : 'No schedule'
            }
          />
          <Stat
            icon={<Wind size={13} />}
            label="Humidity"
            value={labelFor(HUMIDITY_LEVELS, plant.humidity)}
          />
          <Stat
            icon={<Thermometer size={13} />}
            label="Temperature"
            value={tempRange(plant.temp_min, plant.temp_max)}
          />
          <Stat
            icon={<Leaf size={13} />}
            label="Environment"
            value={labelFor(ENVIRONMENTS, plant.environment)}
          />
          <Stat
            icon={<MapPin size={13} />}
            label="Room"
            value={plant.room || '—'}
          />
          <Stat label="Soil" value={plant.soil_type || '—'} />
          <Stat label="Pot" value={plant.pot_size || '—'} />
          <Stat
            label="Drainage"
            value={plant.has_drainage ? 'Has hole' : 'No hole'}
          />
          <Stat
            icon={<Calendar size={13} />}
            label="In your care since"
            value={formatDate(plant.acquired_at)}
          />
        </div>
      </Section>

      {/* Safety */}
      <Section title="Pet & human safety">
        <div className="flex flex-wrap gap-2">
          <Badge tone={plant.toxic_to_cats ? 'terra' : 'leaf'}>
            {plant.toxic_to_cats ? <PawPrint size={12} /> : <ShieldCheck size={12} />}
            {plant.toxic_to_cats ? 'Toxic to cats' : 'Safe for cats'}
          </Badge>
          <Badge tone={plant.toxic_to_dogs ? 'terra' : 'leaf'}>
            {plant.toxic_to_dogs ? <PawPrint size={12} /> : <ShieldCheck size={12} />}
            {plant.toxic_to_dogs ? 'Toxic to dogs' : 'Safe for dogs'}
          </Badge>
        </div>
        {plant.toxicity_notes && (
          <p className="mt-3 text-sm text-bark-600 dark:text-leaf-200">
            {plant.toxicity_notes}
          </p>
        )}
      </Section>

      {/* Notes */}
      {plant.notes && (
        <Section title="Notes">
          <p className="whitespace-pre-wrap text-sm text-bark-600 dark:text-leaf-200">
            {plant.notes}
          </p>
        </Section>
      )}

      {/* Photos */}
      <Section
        title="Photos & growth"
        action={<PhotoUploader onUpload={handleUpload} label="Add" />}
      >
        {photos.length === 0 ? (
          <p className="text-sm text-bark-400 dark:text-leaf-300">
            Add photos over time to build a growth timeline.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="group relative overflow-hidden rounded-xl border border-bark-100 dark:border-leaf-700"
              >
                <img
                  src={photo.url}
                  alt={photo.caption ?? plant.name}
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
                <div className="absolute right-1.5 top-1.5 flex gap-1">
                  <button
                    onClick={() => makePrimary(photo)}
                    aria-label="Set as main photo"
                    className={`grid h-7 w-7 place-items-center rounded-full backdrop-blur transition ${
                      photo.is_primary
                        ? 'bg-leaf-600 text-white'
                        : 'bg-black/45 text-white hover:bg-black/65'
                    }`}
                  >
                    <Star
                      size={14}
                      fill={photo.is_primary ? 'currentColor' : 'none'}
                    />
                  </button>
                  <button
                    onClick={() => removePhoto(photo)}
                    aria-label="Delete photo"
                    className="grid h-7 w-7 place-items-center rounded-full bg-black/45 text-white backdrop-blur transition hover:bg-terra-600"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-2 py-1">
                  <p className="flex items-center gap-1 text-[11px] text-white/90">
                    <ImageIcon size={11} /> {formatDate(photo.taken_at)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>

      {/* Activity log */}
      <Section title="Activity log">
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <Select
              value={actType}
              onChange={(e) => setActType(e.target.value as ActivityType)}
            >
              {ACTIVITY_TYPES.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
            <Input
              type="date"
              value={actDate}
              onChange={(e) => setActDate(e.target.value)}
            />
          </div>
          <Textarea
            rows={2}
            value={actNotes}
            onChange={(e) => setActNotes(e.target.value)}
            placeholder="Optional note (e.g. new leaf unfurling, moved to brighter spot)…"
          />
          <Button onClick={submitActivity} disabled={addingAct} className="w-full">
            {addingAct && <Spinner size={16} />}
            Add to log
          </Button>
        </div>

        {activity.length > 0 && (
          <ul className="mt-4 space-y-2">
            {activity.map((a) => (
              <li
                key={a.id}
                className="flex items-start justify-between gap-3 rounded-xl bg-leaf-50 px-3 py-2 dark:bg-leaf-900/40"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-sm font-medium text-bark-800 dark:text-leaf-50">
                    {labelFor(ACTIVITY_TYPES, a.type)}
                    <span className="text-xs font-normal text-bark-400 dark:text-leaf-300">
                      {formatDate(a.date)}
                    </span>
                  </div>
                  {a.notes && (
                    <p className="mt-0.5 whitespace-pre-wrap text-sm text-bark-500 dark:text-leaf-200">
                      {a.notes}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => deleteActivity(a.id).then(load)}
                  aria-label="Delete entry"
                  className="shrink-0 rounded-lg p-1.5 text-bark-400 hover:bg-terra-50 hover:text-terra-600 dark:hover:bg-terra-900/30"
                >
                  <Trash2 size={15} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <ConfirmDialog
        open={confirmDelete}
        title={`Delete ${plant.name}?`}
        message="This permanently removes the plant, its photos and its activity log. This can't be undone."
        confirmLabel="Delete plant"
        busy={deleting}
        onConfirm={handleDeletePlant}
        onCancel={() => setConfirmDelete(false)}
      />
    </div>
  )
}
