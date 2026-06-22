import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import { createPlant, getPlant, updatePlant } from '../data/plantsRepo'
import { SPECIES_PRESETS } from '../data/speciesPresets'
import {
  ENVIRONMENTS,
  HEALTH_STATUSES,
  HUMIDITY_LEVELS,
  LIGHT_LEVELS,
} from '../lib/constants'
import type { PlantInput } from '../lib/types'
import {
  Button,
  Field,
  Input,
  Section,
  Select,
  Textarea,
  Toggle,
} from '../components/ui'
import { FullPageLoader, Spinner } from '../components/Spinner'

const emptyForm: PlantInput = {
  name: '',
  species: null,
  scientific_name: null,
  environment: 'indoor',
  room: null,
  light_level: 'bright_indirect',
  shade_tolerant: false,
  water_every_days: 7,
  last_watered_at: null,
  fertilizer_type: null,
  feed_every_days: null,
  last_fed_at: null,
  humidity: 'medium',
  temp_min: null,
  temp_max: null,
  soil_type: null,
  pot_size: null,
  has_drainage: true,
  toxic_to_cats: false,
  toxic_to_dogs: false,
  toxicity_notes: null,
  health_status: 'okay',
  acquired_at: null,
  notes: null,
  primary_photo_url: null,
}

const numOrNull = (v: string) => {
  if (v.trim() === '') return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}
const strOrNull = (v: string) => (v.trim() === '' ? null : v)

export default function PlantForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const { user } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState<PlantInput>(emptyForm)
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [presetId, setPresetId] = useState('')

  useEffect(() => {
    if (!id) return
    getPlant(id)
      .then((p) => {
        if (!p) {
          setError('Plant not found.')
          return
        }
        setForm({
          name: p.name,
          species: p.species,
          scientific_name: p.scientific_name,
          environment: p.environment,
          room: p.room,
          light_level: p.light_level,
          shade_tolerant: p.shade_tolerant,
          water_every_days: p.water_every_days,
          last_watered_at: p.last_watered_at,
          fertilizer_type: p.fertilizer_type,
          feed_every_days: p.feed_every_days,
          last_fed_at: p.last_fed_at,
          humidity: p.humidity,
          temp_min: p.temp_min,
          temp_max: p.temp_max,
          soil_type: p.soil_type,
          pot_size: p.pot_size,
          has_drainage: p.has_drainage,
          toxic_to_cats: p.toxic_to_cats,
          toxic_to_dogs: p.toxic_to_dogs,
          toxicity_notes: p.toxicity_notes,
          health_status: p.health_status,
          acquired_at: p.acquired_at,
          notes: p.notes,
          primary_photo_url: p.primary_photo_url,
        })
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load'))
      .finally(() => setLoading(false))
  }, [id])

  function set<K extends keyof PlantInput>(key: K, value: PlantInput[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  function applyPreset(pid: string) {
    setPresetId(pid)
    const preset = SPECIES_PRESETS.find((p) => p.id === pid)
    if (!preset) return
    setForm((f) => ({
      ...f,
      species: preset.commonName,
      scientific_name: preset.scientificName,
      light_level: preset.lightLevel,
      shade_tolerant: preset.shadeTolerant,
      water_every_days: preset.waterEveryDays,
      humidity: preset.humidity,
      temp_min: preset.tempMin,
      temp_max: preset.tempMax,
      soil_type: preset.soilType,
      toxic_to_cats: preset.toxicToCats,
      toxic_to_dogs: preset.toxicToDogs,
      toxicity_notes: preset.toxicityNotes ?? null,
    }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!form.name.trim()) {
      setError('Please give your plant a name.')
      return
    }
    setError(null)
    setSaving(true)
    try {
      if (isEdit && id) {
        await updatePlant(id, { ...form, name: form.name.trim() })
        navigate(`/plant/${id}`)
      } else {
        if (!user) throw new Error('You must be signed in.')
        const created = await createPlant(
          { ...form, name: form.name.trim() },
          user.id,
        )
        navigate(`/plant/${created.id}`)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save your plant.')
      setSaving(false)
    }
  }

  if (loading) return <FullPageLoader />

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center gap-2">
        <Link
          to={isEdit && id ? `/plant/${id}` : '/'}
          className="rounded-lg p-2 text-bark-500 hover:bg-leaf-100 dark:text-leaf-200 dark:hover:bg-leaf-800"
          aria-label="Back"
        >
          <ArrowLeft size={20} />
        </Link>
        <h1 className="font-serif text-2xl font-semibold">
          {isEdit ? 'Edit plant' : 'Add a plant'}
        </h1>
      </div>

      <Section title="Basics">
        <div className="space-y-3">
          <Field label="Name">
            <Input
              required
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              placeholder="e.g. Monty the Monstera"
            />
          </Field>

          {!isEdit && (
            <Field
              label="Start from a species (optional)"
              hint="Pre-fills typical care values — you can change anything afterwards."
            >
              <Select
                value={presetId}
                onChange={(e) => applyPreset(e.target.value)}
              >
                <option value="">Custom / choose a species…</option>
                {SPECIES_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.commonName}
                  </option>
                ))}
              </Select>
            </Field>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Species / common name">
              <Input
                value={form.species ?? ''}
                onChange={(e) => set('species', strOrNull(e.target.value))}
                placeholder="e.g. Monstera"
              />
            </Field>
            <Field label="Scientific name">
              <Input
                value={form.scientific_name ?? ''}
                onChange={(e) =>
                  set('scientific_name', strOrNull(e.target.value))
                }
                placeholder="e.g. Monstera deliciosa"
              />
            </Field>
          </div>
        </div>
      </Section>

      <Section title="Light & environment">
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Indoor or outdoor">
              <Select
                value={form.environment}
                onChange={(e) =>
                  set(
                    'environment',
                    e.target.value as PlantInput['environment'],
                  )
                }
              >
                {ENVIRONMENTS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Room / location">
              <Input
                value={form.room ?? ''}
                onChange={(e) => set('room', strOrNull(e.target.value))}
                placeholder="e.g. Living room"
              />
            </Field>
          </div>
          <Field label="Sunlight">
            <Select
              value={form.light_level ?? ''}
              onChange={(e) =>
                set('light_level', e.target.value as PlantInput['light_level'])
              }
            >
              {LIGHT_LEVELS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          </Field>
          <Toggle
            checked={form.shade_tolerant}
            onChange={(v) => set('shade_tolerant', v)}
            label="Shade tolerant"
            description="Copes well with low-light or shaded spots."
          />
        </div>
      </Section>

      <Section title="Water & food">
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Water every (days)">
              <Input
                type="number"
                min={1}
                inputMode="numeric"
                value={form.water_every_days ?? ''}
                onChange={(e) =>
                  set('water_every_days', numOrNull(e.target.value))
                }
                placeholder="7"
              />
            </Field>
            <Field label="Last watered">
              <Input
                type="date"
                value={form.last_watered_at ?? ''}
                onChange={(e) =>
                  set('last_watered_at', strOrNull(e.target.value))
                }
              />
            </Field>
          </div>
          <Field label="Plant food / fertilizer">
            <Input
              value={form.fertilizer_type ?? ''}
              onChange={(e) =>
                set('fertilizer_type', strOrNull(e.target.value))
              }
              placeholder="e.g. Liquid houseplant feed"
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Feed every (days)">
              <Input
                type="number"
                min={1}
                inputMode="numeric"
                value={form.feed_every_days ?? ''}
                onChange={(e) =>
                  set('feed_every_days', numOrNull(e.target.value))
                }
                placeholder="30"
              />
            </Field>
            <Field label="Last fed">
              <Input
                type="date"
                value={form.last_fed_at ?? ''}
                onChange={(e) => set('last_fed_at', strOrNull(e.target.value))}
              />
            </Field>
          </div>
        </div>
      </Section>

      <Section title="Conditions">
        <div className="space-y-3">
          <Field label="Humidity">
            <Select
              value={form.humidity ?? ''}
              onChange={(e) =>
                set('humidity', e.target.value as PlantInput['humidity'])
              }
            >
              {HUMIDITY_LEVELS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Min temp (°C)">
              <Input
                type="number"
                inputMode="numeric"
                value={form.temp_min ?? ''}
                onChange={(e) => set('temp_min', numOrNull(e.target.value))}
                placeholder="15"
              />
            </Field>
            <Field label="Max temp (°C)">
              <Input
                type="number"
                inputMode="numeric"
                value={form.temp_max ?? ''}
                onChange={(e) => set('temp_max', numOrNull(e.target.value))}
                placeholder="27"
              />
            </Field>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Soil type">
              <Input
                value={form.soil_type ?? ''}
                onChange={(e) => set('soil_type', strOrNull(e.target.value))}
                placeholder="e.g. Well-draining mix"
              />
            </Field>
            <Field label="Pot size">
              <Input
                value={form.pot_size ?? ''}
                onChange={(e) => set('pot_size', strOrNull(e.target.value))}
                placeholder='e.g. 6" / 15cm'
              />
            </Field>
          </div>
          <Toggle
            checked={form.has_drainage}
            onChange={(v) => set('has_drainage', v)}
            label="Pot has drainage"
            description="The pot has a drainage hole."
          />
        </div>
      </Section>

      <Section title="Pet & human safety">
        <div className="space-y-3">
          <Toggle
            checked={form.toxic_to_cats}
            onChange={(v) => set('toxic_to_cats', v)}
            label="Toxic to cats"
          />
          <Toggle
            checked={form.toxic_to_dogs}
            onChange={(v) => set('toxic_to_dogs', v)}
            label="Toxic to dogs"
          />
          <Field label="Toxicity / safety notes">
            <Textarea
              rows={2}
              value={form.toxicity_notes ?? ''}
              onChange={(e) =>
                set('toxicity_notes', strOrNull(e.target.value))
              }
              placeholder="e.g. Leaves cause mouth irritation if chewed."
            />
          </Field>
        </div>
      </Section>

      <Section title="Health & notes">
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Health status">
              <Select
                value={form.health_status}
                onChange={(e) =>
                  set(
                    'health_status',
                    e.target.value as PlantInput['health_status'],
                  )
                }
              >
                {HEALTH_STATUSES.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="In your care since">
              <Input
                type="date"
                value={form.acquired_at ?? ''}
                onChange={(e) => set('acquired_at', strOrNull(e.target.value))}
              />
            </Field>
          </div>
          <Field label="Notes">
            <Textarea
              rows={3}
              value={form.notes ?? ''}
              onChange={(e) => set('notes', strOrNull(e.target.value))}
              placeholder="Anything else worth remembering…"
            />
          </Field>
        </div>
      </Section>

      {error && (
        <p className="rounded-lg bg-terra-50 px-3 py-2 text-sm text-terra-700 dark:bg-terra-900/30 dark:text-terra-200">
          {error}
        </p>
      )}

      <div className="flex gap-2">
        <Button type="submit" className="flex-1" disabled={saving}>
          {saving && <Spinner size={16} />}
          {isEdit ? 'Save changes' : 'Add plant'}
        </Button>
        <Link to={isEdit && id ? `/plant/${id}` : '/'} className="contents">
          <Button type="button" variant="secondary">
            Cancel
          </Button>
        </Link>
      </div>
    </form>
  )
}
