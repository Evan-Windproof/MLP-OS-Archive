import { projects } from './project-records';
import { projectCategories } from './projects';

// Partially verified entries are formally cataloged. Unverified submissions and research leads are excluded.
const confirmedProjects = projects.filter(({ verificationStatus }) =>
  verificationStatus === 'verified' || verificationStatus === 'partially-verified',
);
export const projectTotal = confirmedProjects.length;
export const categoryTotals = Object.fromEntries(projectCategories.map((category) =>
  [category, confirmedProjects.filter((project) => project.category === category).length],
));

const operatingSystems = confirmedProjects.filter(({ category }) => category !== 'desktop-customization');
const publicRecords = operatingSystems.flatMap((project) => project.firstConfirmedPublicRecord
  ? [{ project, ...project.firstConfirmedPublicRecord }]
  : [],
);

// A year or month is an interval. Keep overlapping contenders without inventing a more precise date.
const earliestEnd = publicRecords.map(({ date }) => date.value.padEnd(10, '~')).sort()[0];
export const oldestOperatingSystems = publicRecords.filter(({ date }) => date.value <= earliestEnd);
export const oldestOrderUncertain = new Set(oldestOperatingSystems.map(({ date }) => date.value)).size > 1;

const maintenanceCandidates = operatingSystems.filter(({ developmentStatus }) =>
  developmentStatus !== 'discontinued' && developmentStatus !== 'archived',
);
export const maintainedOperatingSystems = maintenanceCandidates.flatMap((project) =>
  project.maintenance?.status === 'active' || project.maintenance?.status === 'periodic'
    ? [{ project, ...project.maintenance }]
    : [],
).sort((a, b) => b.date.value.localeCompare(a.date.value, 'en'));
export const hasUnverifiedMaintenance = maintenanceCandidates.some(({ maintenance }) =>
  !maintenance || maintenance.status === 'unknown',
);
