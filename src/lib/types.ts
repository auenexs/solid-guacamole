export type Environment = 'indoor' | 'outdoor'
export type LightLevel = 'full_sun' | 'bright_indirect' | 'medium' | 'low'
export type Humidity = 'low' | 'medium' | 'high'
export type HealthStatus = 'thriving' | 'okay' | 'struggling' | 'dormant'
export type ActivityType =
  | 'watered'
  | 'fertilized'
  | 'repotted'
  | 'health_check'
  | 'note'
  | 'photo'

export interface Plant {
  id: string
  user_id: string
  name: string
  species: string | null
  scientific_name: string | null
  environment: Environment
  room: string | null
  light_level: LightLevel | null
  shade_tolerant: boolean
  water_every_days: number | null
  last_watered_at: string | null
  fertilizer_type: string | null
  feed_every_days: number | null
  last_fed_at: string | null
  humidity: Humidity | null
  temp_min: number | null
  temp_max: number | null
  soil_type: string | null
  pot_size: string | null
  has_drainage: boolean
  toxic_to_cats: boolean
  toxic_to_dogs: boolean
  toxicity_notes: string | null
  health_status: HealthStatus
  acquired_at: string | null
  notes: string | null
  primary_photo_url: string | null
  created_at: string
  updated_at: string
}

/** Fields the user can set when creating/editing a plant. */
export type PlantInput = Omit<
  Plant,
  'id' | 'user_id' | 'created_at' | 'updated_at'
>

export interface Photo {
  id: string
  plant_id: string
  user_id: string
  url: string
  storage_path: string
  caption: string | null
  taken_at: string | null
  is_primary: boolean
  created_at: string
}

export interface ActivityLog {
  id: string
  plant_id: string
  user_id: string
  type: ActivityType
  date: string
  notes: string | null
  created_at: string
}
