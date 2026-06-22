import { Link } from 'react-router-dom'
import { Droplets, Leaf, PawPrint, ShieldCheck } from 'lucide-react'
import type { Plant } from '../lib/types'
import { careDue, type DueStatus } from '../lib/format'
import { Badge } from './Badge'

const dueColor: Record<DueStatus, string> = {
  none: 'text-bark-400 dark:text-leaf-400',
  ok: 'text-leaf-600 dark:text-leaf-300',
  soon: 'text-terra-500',
  overdue: 'text-terra-600 font-semibold',
}

export function PlantCard({ plant }: { plant: Plant }) {
  const due = careDue(plant.last_watered_at, plant.water_every_days)
  const petToxic = plant.toxic_to_cats || plant.toxic_to_dogs

  return (
    <Link
      to={`/plant/${plant.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-bark-100 bg-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-md dark:border-leaf-800 dark:bg-leaf-800"
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-leaf-100 dark:bg-leaf-700">
        {plant.primary_photo_url ? (
          <img
            src={plant.primary_photo_url}
            alt={plant.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center text-leaf-400 dark:text-leaf-300">
            <Leaf size={40} strokeWidth={1.5} />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="truncate font-serif text-base font-semibold text-bark-800 dark:text-leaf-50">
            {plant.name}
          </h3>
          {petToxic ? (
            <Badge tone="terra">
              <PawPrint size={12} /> Toxic
            </Badge>
          ) : (
            <Badge tone="leaf">
              <ShieldCheck size={12} /> Pet-safe
            </Badge>
          )}
        </div>
        <p className="truncate text-xs text-bark-400 dark:text-leaf-300">
          {plant.species || 'Unknown species'}
        </p>
        <div
          className={`mt-2 flex items-center gap-1.5 text-xs ${dueColor[due.status]}`}
        >
          <Droplets size={14} />
          <span>{due.label}</span>
        </div>
      </div>
    </Link>
  )
}
