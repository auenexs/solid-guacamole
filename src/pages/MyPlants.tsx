import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Sprout } from 'lucide-react'
import { listPlants } from '../data/plantsRepo'
import type { Plant } from '../lib/types'
import { careDue } from '../lib/format'
import { PlantCard } from '../components/PlantCard'
import { EmptyState } from '../components/EmptyState'
import { FullPageLoader } from '../components/Spinner'
import { Button, Input } from '../components/ui'

type Filter = 'all' | 'pet_safe' | 'indoor' | 'outdoor' | 'needs_water'

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'needs_water', label: 'Needs water' },
  { value: 'pet_safe', label: 'Pet-safe' },
  { value: 'indoor', label: 'Indoor' },
  { value: 'outdoor', label: 'Outdoor' },
]

export default function MyPlants() {
  const [plants, setPlants] = useState<Plant[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  useEffect(() => {
    listPlants()
      .then(setPlants)
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load'))
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return plants.filter((p) => {
      if (q && !`${p.name} ${p.species ?? ''}`.toLowerCase().includes(q))
        return false
      switch (filter) {
        case 'pet_safe':
          return !p.toxic_to_cats && !p.toxic_to_dogs
        case 'indoor':
          return p.environment === 'indoor'
        case 'outdoor':
          return p.environment === 'outdoor'
        case 'needs_water': {
          const d = careDue(p.last_watered_at, p.water_every_days)
          return d.status === 'overdue' || d.status === 'soon'
        }
        default:
          return true
      }
    })
  }, [plants, query, filter])

  if (loading) return <FullPageLoader />

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-semibold">My plants</h1>
          <p className="text-sm text-bark-500 dark:text-leaf-300">
            {plants.length} {plants.length === 1 ? 'plant' : 'plants'} in your
            collection
          </p>
        </div>
        <Link to="/plant/new">
          <Button>
            <Plus size={16} /> Add
          </Button>
        </Link>
      </div>

      {error && (
        <p className="rounded-lg bg-terra-50 px-3 py-2 text-sm text-terra-700 dark:bg-terra-900/30 dark:text-terra-200">
          {error}
        </p>
      )}

      {plants.length > 0 && (
        <>
          <div className="relative">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-bark-400"
            />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or species"
              className="pl-9"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  filter === f.value
                    ? 'bg-leaf-600 text-white'
                    : 'bg-white text-bark-600 hover:bg-leaf-50 dark:bg-leaf-800 dark:text-leaf-200 dark:hover:bg-leaf-700'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </>
      )}

      {plants.length === 0 ? (
        <EmptyState
          icon={<Sprout size={28} />}
          title="Plant your first one"
          description="Add a plant to start tracking its water, light, food and growth."
          action={
            <Link to="/plant/new">
              <Button>
                <Plus size={16} /> Add a plant
              </Button>
            </Link>
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Search size={26} />}
          title="No matches"
          description="Try a different search or filter."
        />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {filtered.map((p) => (
            <PlantCard key={p.id} plant={p} />
          ))}
        </div>
      )}
    </div>
  )
}
