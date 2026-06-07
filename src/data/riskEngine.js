// ── AquaAlert Rule-Based Risk Scoring Engine ──
// Structure mirrors a real Gemini/LangGraph pipeline
// Replace scoreWithAI() with real API call when ready

/**
 * Flood Risk Score (0–100)
 * High rainfall + high river level + saturated soil = flood risk
 */
function floodScore(d) {
  const rain   = Math.min((d.rainfall_mm / 150) * 40, 40)
  const river  = Math.min((d.river_level_m / 8)  * 35, 35)
  const soil   = Math.min((d.soil_moisture_pct / 100) * 25, 25)
  return Math.round(rain + river + soil)
}

/**
 * Drought Risk Score (0–100)
 * Low rainfall + low soil moisture + declining groundwater = drought
 */
function droughtScore(d) {
  const rainDef  = Math.min(((d.historical_rainfall_avg - d.rainfall_mm) / d.historical_rainfall_avg) * 40, 40)
  const soilDef  = Math.min(((100 - d.soil_moisture_pct) / 100) * 35, 35)
  const gwStress = Math.min(((d.groundwater_level_m - d.historical_gw_avg_m) / d.historical_gw_avg_m) * 25, 25)
  return Math.round(Math.max(0, rainDef) + Math.max(0, soilDef) + Math.max(0, gwStress))
}

/**
 * Groundwater Stress Score (0–100)
 * Depth vs historical average — deeper = worse
 */
function groundwaterScore(d) {
  const depthRatio = d.groundwater_level_m / d.historical_gw_avg_m
  const stress = Math.min((depthRatio - 1) * 80 + 20, 100)
  return Math.round(Math.max(10, stress))
}

/**
 * Convert numeric score to risk level label
 */
export function scoreToLevel(score) {
  if (score >= 75) return 'CRITICAL'
  if (score >= 50) return 'HIGH'
  if (score >= 25) return 'MODERATE'
  return 'LOW'
}

/**
 * Color class for a risk level
 */
export function riskColor(level) {
  return {
    LOW:      'text-green-400',
    MODERATE: 'text-yellow-400',
    HIGH:     'text-orange-400',
    CRITICAL: 'text-red-400',
  }[level] || 'text-gray-400'
}

/**
 * Badge class for a risk level
 */
export function riskBadgeClass(level) {
  return {
    LOW:      'risk-low',
    MODERATE: 'risk-moderate',
    HIGH:     'risk-high',
    CRITICAL: 'risk-critical',
  }[level] || ''
}

/**
 * Main scoring function — runs all three engines on a district
 */
export function scoreDistrict(district) {
  const flood       = floodScore(district)
  const drought     = droughtScore(district)
  const groundwater = groundwaterScore(district)

  // Overall = weighted max of all three
  const overall = Math.round(flood * 0.4 + drought * 0.35 + groundwater * 0.25)

  return {
    flood,       floodLevel:       scoreToLevel(flood),
    drought,     droughtLevel:     scoreToLevel(drought),
    groundwater, groundwaterLevel: scoreToLevel(groundwater),
    overall,     overallLevel:     scoreToLevel(overall),
  }
}

/**
 * Score all districts at once
 */
export function scoreAllDistricts(districts) {
  return districts.map(d => ({ ...d, scores: scoreDistrict(d) }))
}