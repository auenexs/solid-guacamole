import { useNavigate } from 'react-router-dom'
import { LogOut, Mail } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import { useTheme } from '../theme/ThemeContext'
import { Button, Section, Toggle } from '../components/ui'
import { SPECIES_PRESETS } from '../data/speciesPresets'

export default function Settings() {
  const { user, signOut } = useAuth()
  const { theme, toggle } = useTheme()
  const navigate = useNavigate()

  return (
    <div className="space-y-4">
      <h1 className="font-serif text-2xl font-semibold">Settings</h1>

      <Section title="Account">
        <div className="flex items-center gap-2 text-sm text-bark-600 dark:text-leaf-200">
          <Mail size={16} className="text-bark-400" />
          <span>{user?.email ?? 'Signed in'}</span>
        </div>
        <div className="mt-4">
          <Button
            variant="secondary"
            onClick={async () => {
              await signOut()
              navigate('/login')
            }}
          >
            <LogOut size={16} /> Sign out
          </Button>
        </div>
      </Section>

      <Section title="Appearance">
        <Toggle
          checked={theme === 'dark'}
          onChange={toggle}
          label="Dark mode"
          description="Switch between the light and forest-night themes."
        />
      </Section>

      <Section title="About">
        <p className="text-sm text-bark-500 dark:text-leaf-300">
          Verdant helps you care for your indoor plants — track water, light,
          food, pet safety, photos, health and growth, all synced to your
          account.
        </p>
        <p className="mt-2 text-sm text-bark-500 dark:text-leaf-300">
          The species care library currently includes{' '}
          <span className="font-medium text-bark-700 dark:text-leaf-100">
            {SPECIES_PRESETS.length}
          </span>{' '}
          common houseplants. Pet-toxicity guidance is a helpful starting point —
          always double-check for your specific plant and pets.
        </p>
      </Section>
    </div>
  )
}
