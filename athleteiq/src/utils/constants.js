export const SPORTS = [
  'Football', 'Basketball', 'Soccer', 'Tennis', 'Swimming',
  'Track & Field', 'Rugby', 'Cycling', 'Boxing', 'Volleyball',
  'Baseball', 'Gymnastics', 'Rowing', 'CrossFit', 'MMA',
]

export const POSITIONS = {
  Football:      ['Quarterback', 'Running Back', 'Wide Receiver', 'Linebacker', 'Defensive Back', 'Offensive Lineman'],
  Basketball:    ['Point Guard', 'Shooting Guard', 'Small Forward', 'Power Forward', 'Center'],
  Soccer:        ['Goalkeeper', 'Defender', 'Midfielder', 'Striker', 'Winger'],
  Tennis:        ['Singles', 'Doubles'],
  Baseball:      ['Pitcher', 'Catcher', 'Infielder', 'Outfielder', 'Designated Hitter'],
  Rugby:         ['Prop', 'Hooker', 'Lock', 'Flanker', 'Number 8', 'Scrum-half', 'Fly-half', 'Wing', 'Centre', 'Fullback'],
  Volleyball:    ['Setter', 'Outside Hitter', 'Middle Blocker', 'Opposite Hitter', 'Libero'],
  default:       ['N/A'],
}

/** Returns position list for a given sport, falling back to default. */
export function getPositions(sport) {
  return POSITIONS[sport] ?? POSITIONS.default
}

export const EXPERIENCE_LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Elite']

export const TRAINING_INTENSITIES = ['Low', 'Moderate', 'High', 'Elite']

export const NUTRITION_GOALS = [
  'Performance & muscle gain',
  'Fat loss while maintaining performance',
  'Endurance optimization',
  'Recovery & injury healing',
  'Bulk (mass gain)',
]

export const NAV_ITEMS = [
  { id: 'dashboard', icon: '⚡', label: 'Dashboard' },
  { id: 'analyzer',  icon: '🔬', label: 'Performance' },
  { id: 'injury',    icon: '🦵', label: 'Injury Risk' },
  { id: 'training',  icon: '📅', label: 'Training Plan' },
  { id: 'nutrition', icon: '🥗', label: 'Nutrition' },
  { id: 'progress',  icon: '📈', label: 'Progress' },
]
