import type { PanchangaModel } from '../models/panchangaModel';
import { panchangaFromJson } from '../models/panchangaModel';

const panchangaData = require('../../assets/data/panchanga.json') as { panchanga?: Record<string, unknown>[] };
const festivalsData = require('../../assets/data/festivals.json') as { festivals?: { date?: string; name?: string }[] };

export function loadPanchanga(): Record<string, PanchangaModel> {
  const result: Record<string, PanchangaModel> = {};
  const list = panchangaData.panchanga || [];
  for (const item of list) {
    const model = panchangaFromJson(item as Record<string, unknown>);
    result[model.date] = model;
  }
  return result;
}

export function loadFestivals(): Record<string, string> {
  const result: Record<string, string> = {};
  const list = festivalsData.festivals || [];
  for (const item of list) {
    const dateStr = item.date || '';
    if (dateStr) result[dateStr] = item.name || '';
  }
  return result;
}
