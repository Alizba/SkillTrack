import useLocalStorage from '../../hooks/useLocalStorage'
import { THEMES, DEFAULT_GOAL } from '../../utils/constants'

const SettingsPanel = () => {
  const [theme, setTheme] = useLocalStorage('theme', THEMES.DARK)
  const [dailyGoal, setDailyGoal] = useLocalStorage(
    'dailyGoal',
    DEFAULT_GOAL
  )

  return (
    <div className="settings-panel">
      {/* Theme */}
      <div className="setting-item">
        <label>Theme</label>
        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
        >
          <option value={THEMES.DARK}>Dark</option>
          <option value={THEMES.LIGHT}>Light</option>
        </select>
      </div>

      {/* Daily Goal */}
      <div className="setting-item">
        <label>Daily Learning Goal (hrs)</label>
        <input
          type="number"
          min="1"
          value={dailyGoal}
          onChange={(e) => setDailyGoal(Number(e.target.value))}
        />
      </div>
    </div>
  )
}

export default SettingsPanel
