import {
  ActivityType,
  Environment,
  HealthStatus,
  Humidity,
  LightLevel,
} from './types'

export const ENVIRONMENTS: { value: Environment; label: string }[] = [
  { value: 'indoor', label: 'Indoor' },
  { value: 'outdoor', label: 'Outdoor' },
]

export const LIGHT_LEVELS: { value: LightLevel; label: string }[] = [
  { value: 'full_sun', label: 'Full sun' },
  { value: 'bright_indirect', label: 'Bright, indirect' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low light' },
]

export const HUMIDITY_LEVELS: { value: Humidity; label: string }[] = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
]

export const HEALTH_STATUSES: {
  value: HealthStatus
  label: string
  tone: 'leaf' | 'terra' | 'bark'
}[] = [
  { value: 'thriving', label: 'Thriving', tone: 'leaf' },
  { value: 'okay', label: 'Okay', tone: 'leaf' },
  { value: 'struggling', label: 'Struggling', tone: 'terra' },
  { value: 'dormant', label: 'Dormant', tone: 'bark' },
]

export const ACTIVITY_TYPES: { value: ActivityType; label: string }[] = [
  { value: 'watered', label: 'Watered' },
  { value: 'fertilized', label: 'Fertilized' },
  { value: 'repotted', label: 'Repotted' },
  { value: 'health_check', label: 'Health check' },
  { value: 'note', label: 'Note' },
  { value: 'photo', label: 'Photo added' },
]

export function labelFor<T extends string>(
  list: { value: T; label: string }[],
  value: T | null | undefined,
): string {
  if (!value) return '—'
  return list.find((i) => i.value === value)?.label ?? value
}
