// utils.js - Utility functions for the Recipe Manager app

// ─── ID & Time ────────────────────────────────────────────────────────────────

export const generateId = () =>
  `recipe-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

export const formatTime = (minutes) => {
  if (!minutes || minutes === 0) return '0 min';
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}min`;
};

export const getTotalTime = (prepTime = 0, cookTime = 0) => prepTime + cookTime;

// ─── Tags ─────────────────────────────────────────────────────────────────────

// Returns array of { tag, count } sorted by count desc
export const getAllTags = (recipes) => {
  const counts = {};
  recipes.forEach(recipe => {
    (recipe.tags || []).forEach(tag => {
      counts[tag] = (counts[tag] || 0) + 1;
    });
  });
  return Object.entries(counts)
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
};

// ─── Search ───────────────────────────────────────────────────────────────────

export const searchRecipes = (recipes, query) => {
  if (!query || query.trim() === '') return recipes;
  const q = query.toLowerCase().trim();
  return recipes.filter(({ title, description, ingredients, tags }) =>
    title.toLowerCase().includes(q) ||
    (description && description.toLowerCase().includes(q)) ||
    ingredients.some(ing => ing.toLowerCase().includes(q)) ||
    (tags || []).some(tag => tag.toLowerCase().includes(q))
  );
};

// Wraps matched text in a <mark> element
export const highlightText = (text, query) => {
  if (!query || query.trim() === '') return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
};

// ─── Filter ───────────────────────────────────────────────────────────────────

export const filterRecipes = (recipes, filters = {}) => {
  const { category, difficulty, prepTimeRange, favoritesOnly, tag } = filters;

  return recipes.filter(recipe => {
    if (category && category !== 'All' && recipe.category !== category) return false;
    if (difficulty && difficulty !== 'All' && recipe.difficulty !== difficulty) return false;
    if (favoritesOnly && !recipe.isFavorite) return false;
    if (tag && !(recipe.tags || []).includes(tag)) return false;

    if (prepTimeRange && prepTimeRange !== 'All') {
      const total = getTotalTime(recipe.prepTime, recipe.cookTime);
      if (prepTimeRange === 'under15' && total >= 15) return false;
      if (prepTimeRange === '15to30' && (total < 15 || total > 30)) return false;
      if (prepTimeRange === '30to60' && (total < 30 || total > 60)) return false;
      if (prepTimeRange === 'over60' && total <= 60) return false;
    }

    return true;
  });
};

// ─── Sort ─────────────────────────────────────────────────────────────────────

export const sortRecipes = (recipes, sortBy = 'date', order = 'desc') => {
  const sorted = [...recipes].sort((a, b) => {
    switch (sortBy) {
      case 'title':
        return a.title.localeCompare(b.title);
      case 'prepTime':
        return getTotalTime(a.prepTime, a.cookTime) - getTotalTime(b.prepTime, b.cookTime);
      case 'date':
      default:
        return a.createdAt - b.createdAt;
    }
  });
  return order === 'desc' ? sorted.reverse() : sorted;
};

// ─── Form Data Parsing ────────────────────────────────────────────────────────

export const parseLines = (text) =>
  text.split('\n').map(l => l.trim()).filter(Boolean);

export const parseTags = (text) =>
  text.split(',').map(t => t.trim().toLowerCase()).filter(Boolean);

// ─── Duplicate Detection for Import ──────────────────────────────────────────

export const mergeImportedRecipes = (existing, imported) => {
  const existingIds = new Set(existing.map(r => r.id));
  const newRecipes = imported.filter(r => !existingIds.has(r.id));
  return [...existing, ...newRecipes];
};

// ─── Category & Difficulty Options ───────────────────────────────────────────

export const CATEGORIES = ['Italian', 'Asian', 'Mexican', 'American', 'Dessert', 'Other'];
export const DIFFICULTIES = ['easy', 'medium', 'hard'];
