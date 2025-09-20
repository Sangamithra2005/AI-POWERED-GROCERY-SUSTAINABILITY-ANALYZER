const crypto = require('crypto');

const canned = [
  {
    name: 'Organic Bananas',
    description: 'Fair-trade organic bananas from Ecuador. Grown using sustainable farming practices.',
    ecoScore: 82,
    carbon: '0.8 kg',
    water: '790 L',
    recyclability: '85%',
    impact: 'Low',
    recyclabilityInfo: "Packaging mostly cardboard; remove plastic if present.",
    alternatives: [
      { name: 'Local Seasonal Fruits', image: '/uploads/placeholder_local.png', desc: 'Lower transportation emissions' },
      { name: 'Reduced Packaging Fruits', image: '/uploads/placeholder_pack.png', desc: 'Minimal plastic waste' }
    ]
  },
  {
    name: 'Free-Range Eggs',
    description: 'Free-range eggs from humanely raised chickens. Local farm with sustainable practices.',
    ecoScore: 78,
    carbon: '1.2 kg',
    water: '1350 L',
    recyclability: '90%',
    impact: 'Medium',
    recyclabilityInfo: 'Cardboard cartons are recyclable.',
    alternatives: [
      { name: 'Plant-Based Alternatives', image: '/uploads/placeholder_vegan.png', desc: 'Lower environmental impact' },
      { name: 'Local Farm Eggs', image: '/uploads/placeholder_local.png', desc: 'Reduced transportation' }
    ]
  },
  {
    name: 'Almond Milk',
    description: 'Organic almond milk in sustainable packaging. Fortified with vitamins and minerals.',
    ecoScore: 65,
    carbon: '0.9 kg',
    water: '920 L',
    recyclability: '70%',
    impact: 'Medium',
    recyclabilityInfo: 'Carton recyclable in select areas.',
    alternatives: [
      { name: 'Oat Milk', image: '/uploads/placeholder_oat.png', desc: 'Lower water usage' },
      { name: 'Local Dairy Milk', image: '/uploads/placeholder_local.png', desc: 'Support local farmers' }
    ]
  }
];

function pickDeterministic(filenameOrBuffer) {
  // Use hash of filename or buffer to index into canned array for deterministic selection
  const hash = crypto.createHash('md5').update(String(filenameOrBuffer)).digest('hex');
  const n = parseInt(hash.slice(0, 8), 16);
  return canned[n % canned.length];
}

/**
 * analyzeImage(filePath, fileBuffer)
 * returns an object containing product data
 */
async function analyzeImage({ filename, buffer }) {
  // Real implementation: call vision model or external API
  // For this project: deterministic selection using filename or buffer
  const sample = pickDeterministic(filename || buffer || Date.now());
  // copy to avoid mutating canned
  return JSON.parse(JSON.stringify(sample));
}

module.exports = { analyzeImage };
