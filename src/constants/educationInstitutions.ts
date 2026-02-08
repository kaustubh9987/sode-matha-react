// Shared data for Education Institutions list and detail screens.

export const INSTITUTIONS = [
  { name: 'Shri Bhavi Sameera Gurukula', location: 'Sode' },
  { name: 'SVS Pre Primary School', location: 'Innanje – Udupi' },
  { name: 'SVH Higher Primary School', location: 'Innanje – Udupi' },
  { name: 'SVH Nursery & English Medium Higher Primary School', location: '' },
  { name: 'SVH English Medium High School', location: '' },
  { name: 'SVH Kannada Medium High School', location: '' },
  { name: 'SVH Pre-University College', location: 'Innanje – Udupi' },
  { name: 'Shri Madhwa Vadiraja Institute of Technology & Management', location: 'Bantakal – Udupi' },
];

// One image per institution – add institution_1.png … institution_8.png in assets and replace below.
const institutionPlaceholder = require('../../assets/logosode.png');
export const INSTITUTION_IMAGES = Array(8).fill(institutionPlaceholder);
