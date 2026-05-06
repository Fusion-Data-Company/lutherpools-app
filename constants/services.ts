export interface Service {
  id: string;
  name: string;
  description: string;
  startingPrice: string;
  icon: string;
  duration: string;
}

export const SERVICES: Service[] = [
  {
    id: 'weekly-maintenance',
    name: 'Weekly Maintenance',
    description:
      'Full-service weekly pool care: chemical balancing, skimming, brushing walls and tile, vacuuming, filter inspection, and equipment check. Your pool stays crystal-clear all season.',
    startingPrice: '$150/mo',
    icon: 'water',
    duration: '45–60 min/visit',
  },
  {
    id: 'green-pool-recovery',
    name: 'Green Pool Recovery',
    description:
      'Algae taking over? We shock, brush, and filter your pool back to sparkling blue — often in a single treatment. Includes follow-up visit and full chemical reset.',
    startingPrice: '$250',
    icon: 'leaf',
    duration: '2–4 hours',
  },
  {
    id: 'equipment-repair',
    name: 'Equipment Repair',
    description:
      'Pumps, filters, heaters, salt cells, and automation systems. We diagnose on-site and repair or replace with quality parts. Most repairs completed same day.',
    startingPrice: '$95 diagnostic',
    icon: 'build',
    duration: '1–3 hours',
  },
  {
    id: 'leak-detection',
    name: 'Leak Detection',
    description:
      'Losing water faster than evaporation can explain? We use pressure testing and dye testing to pinpoint leaks in plumbing, shell, and fittings — then fix them.',
    startingPrice: '$195',
    icon: 'search',
    duration: '2–4 hours',
  },
  {
    id: 'other',
    name: 'Other / Custom',
    description:
      'New pool startup, seasonal opening/closing, tile cleaning, acid washing, replastering coordination — if it's pool-related, we handle it. Call to discuss.',
    startingPrice: 'Call for quote',
    icon: 'more-horiz',
    duration: 'Varies',
  },
];

export const SERVICE_NAMES = SERVICES.map((s) => s.name);
