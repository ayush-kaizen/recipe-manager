// app.js - Main application logic

import { sampleRecipes, getRecipes, saveRecipes, addRecipe, updateRecipe, deleteRecipe } from './recipeData.js';
import {
  generateId, formatTime, getTotalTime, getAllTags,
  searchRecipes, filterRecipes, sortRecipes,
  highlightText, parseLines, parseTags, mergeImportedRecipes,
  CATEGORIES, DIFFICULTIES
} from './utils.js';

// ─── State ────────────────────────────────────────────────────────────────────

let recipes = getRecipes() || sampleRecipes;
if (!getRecipes()) saveRecipes(recipes); // persist samples on first load

let viewMode = 'grid';       // 'grid' | 'list'
let searchQuery = '';
let filters = {};
let sortBy = 'date';
let sortOrder = 'desc';
let activeTagFilter = null;  // string or null

// ─── Derived Data ─────────────────────────────────────────────────────────────

const getDisplayRecipes = () => {
  let result = searchRecipes(recipes, searchQuery);
  result = filterRecipes(result, { ...filters, tag: activeTagFilter });
  result = sortRecipes(result, sortBy, sortOrder);
  return result;
};

// ─── Toast Notifications ──────────────────────────────────────────────────────

const showToast = (message, type = 'success') => {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  // Trigger animation
  requestAnimationFrame(() => toast.classList.add('toast--visible'));
  setTimeout(() => {
    toast.classList.remove('toast--visible');
    setTimeout(() => toast.remove(), 300);
  }, 2800);
};

// ─── Recipe Cards ─────────────────────────────────────────────────────────────

const difficultyLabel = (d) => d.charAt(0).toUpperCase() + d.slice(1);

const renderRecipeCard = (recipe) => {
  const total = getTotalTime(recipe.prepTime, recipe.cookTime);
  const titleHtml = highlightText(recipe.title, searchQuery);
  return `
    <article class="recipe-card" data-id="${recipe.id}">
      <div class="recipe-card__image-wrap">
        <img
          class="recipe-card__image"
          src="${recipe.imageUrl}"
          alt="${recipe.title}"
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600'"
        >
        <button
          class="recipe-card__favorite ${recipe.isFavorite ? 'recipe-card__favorite--active' : ''}"
          data-action="toggle-favorite"
          data-id="${recipe.id}"
          aria-label="${recipe.isFavorite ? 'Remove from favorites' : 'Add to favorites'}"
        >&#9733;</button>
        <span class="recipe-card__category">${recipe.category}</span>
      </div>
      <div class="recipe-card__body">
        <h3 class="recipe-card__title">${titleHtml}</h3>
        <p class="recipe-card__desc">${recipe.description}</p>
        <div class="recipe-card__meta">
          <span class="meta-item" title="Total time">&#9201; ${formatTime(total)}</span>
          <span class="meta-item" title="Servings">&#127869; ${recipe.servings}</span>
          <span class="badge badge--${recipe.difficulty}">${difficultyLabel(recipe.difficulty)}</span>
        </div>
        <div class="recipe-card__tags">
          ${(recipe.tags || []).slice(0, 4).map(t =>
            `<button class="tag-badge" data-action="filter-tag" data-tag="${t}">#${t}</button>`
          ).join('')}
        </div>
        <div class="recipe-card__actions">
          <button class="btn btn--sm btn--primary" data-action="view" data-id="${recipe.id}">View</button>
          <button class="btn btn--sm btn--secondary" data-action="edit" data-id="${recipe.id}">Edit</button>
          <button class="btn btn--sm btn--danger" data-action="delete" data-id="${recipe.id}">Delete</button>
        </div>
      </div>
    </article>
  `;
};

const renderRecipeListItem = (recipe) => {
  const total = getTotalTime(recipe.prepTime, recipe.cookTime);
  const titleHtml = highlightText(recipe.title, searchQuery);
  return `
    <article class="recipe-list-item" data-id="${recipe.id}">
      <img
        class="recipe-list-item__image"
        src="${recipe.imageUrl}"
        alt="${recipe.title}"
        loading="lazy"
        onerror="this.src='https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600'"
      >
      <div class="recipe-list-item__body">
        <div class="recipe-list-item__header">
          <h3 class="recipe-list-item__title">${titleHtml}</h3>
          <button
            class="recipe-card__favorite ${recipe.isFavorite ? 'recipe-card__favorite--active' : ''}"
            data-action="toggle-favorite"
            data-id="${recipe.id}"
          >&#9733;</button>
        </div>
        <p class="recipe-list-item__desc">${recipe.description}</p>
        <div class="recipe-card__meta">
          <span class="meta-item">&#9201; ${formatTime(total)}</span>
          <span class="meta-item">&#127869; ${recipe.servings}</span>
          <span class="badge badge--${recipe.difficulty}">${difficultyLabel(recipe.difficulty)}</span>
          <span class="meta-item">${recipe.category}</span>
        </div>
      </div>
      <div class="recipe-list-item__actions">
        <button class="btn btn--sm btn--primary" data-action="view" data-id="${recipe.id}">View</button>
        <button class="btn btn--sm btn--secondary" data-action="edit" data-id="${recipe.id}">Edit</button>
        <button class="btn btn--sm btn--danger" data-action="delete" data-id="${recipe.id}">Delete</button>
      </div>
    </article>
  `;
};

// ─── Main Render ──────────────────────────────────────────────────────────────

const renderRecipes = () => {
  const grid = document.getElementById('recipes-grid');
  const countEl = document.getElementById('recipe-count');
  const displayed = getDisplayRecipes();

  countEl.textContent = `${displayed.length} recipe${displayed.length !== 1 ? 's' : ''}`;

  if (displayed.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon">&#127859;</div>
        <h3>No recipes found</h3>
        <p>Try adjusting your search or filters, or add a new recipe!</p>
        <button class="btn btn--primary" data-action="add-recipe">Add Recipe</button>
      </div>
    `;
    return;
  }

  if (viewMode === 'list') {
    grid.className = 'recipes-list';
    grid.innerHTML = displayed.map(renderRecipeListItem).join('');
  } else {
    grid.className = 'recipes-grid';
    grid.innerHTML = displayed.map(renderRecipeCard).join('');
  }
};

// ─── Tags Panel ───────────────────────────────────────────────────────────────

const renderTagsPanel = () => {
  const container = document.getElementById('tags-panel');
  const tags = getAllTags(recipes);
  if (tags.length === 0) { container.innerHTML = ''; return; }
  container.innerHTML = `
    <h4 class="tags-panel__title">Tags</h4>
    <div class="tags-panel__list">
      <button class="tag-badge ${!activeTagFilter ? 'tag-badge--active' : ''}" data-action="filter-tag" data-tag="">All</button>
      ${tags.map(({ tag, count }) =>
        `<button class="tag-badge ${activeTagFilter === tag ? 'tag-badge--active' : ''}" data-action="filter-tag" data-tag="${tag}">#${tag} <span class="tag-count">${count}</span></button>`
      ).join('')}
    </div>
  `;
};

// ─── Recipe Detail Modal ──────────────────────────────────────────────────────

const renderRecipeDetail = (id) => {
  const recipe = recipes.find(r => r.id === id);
  if (!recipe) return;

  const modal = document.getElementById('modal');
  const content = document.getElementById('modal-content');
  const total = getTotalTime(recipe.prepTime, recipe.cookTime);

  content.innerHTML = `
    <button class="modal__close" data-action="close-modal" aria-label="Close">&times;</button>
    <div class="recipe-detail">
      <img class="recipe-detail__image" src="${recipe.imageUrl}" alt="${recipe.title}"
        onerror="this.src='https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600'">
      <div class="recipe-detail__header">
        <div>
          <h2 class="recipe-detail__title">${recipe.title}</h2>
          <p class="recipe-detail__desc">${recipe.description}</p>
        </div>
        <button class="recipe-card__favorite recipe-card__favorite--lg ${recipe.isFavorite ? 'recipe-card__favorite--active' : ''}"
          data-action="toggle-favorite" data-id="${recipe.id}">&#9733;</button>
      </div>
      <div class="recipe-detail__stats">
        <div class="stat"><span class="stat__value">${formatTime(recipe.prepTime)}</span><span class="stat__label">Prep</span></div>
        <div class="stat"><span class="stat__value">${formatTime(recipe.cookTime)}</span><span class="stat__label">Cook</span></div>
        <div class="stat"><span class="stat__value">${formatTime(total)}</span><span class="stat__label">Total</span></div>
        <div class="stat"><span class="stat__value">${recipe.servings}</span><span class="stat__label">Servings</span></div>
        <div class="stat"><span class="stat__value badge badge--${recipe.difficulty}">${difficultyLabel(recipe.difficulty)}</span><span class="stat__label">Difficulty</span></div>
        <div class="stat"><span class="stat__value">${recipe.category}</span><span class="stat__label">Category</span></div>
      </div>
      <div class="recipe-detail__body">
        <section class="recipe-section">
          <h3>Ingredients</h3>
          <ul class="ingredient-list">
            ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
          </ul>
        </section>
        <section class="recipe-section">
          <h3>Instructions</h3>
          <ol class="instruction-list">
            ${recipe.instructions.map(step => `<li>${step}</li>`).join('')}
          </ol>
        </section>
      </div>
      ${recipe.tags?.length ? `
        <div class="recipe-detail__tags">
          ${recipe.tags.map(t => `<span class="tag-badge">#${t}</span>`).join('')}
        </div>
      ` : ''}
      <div class="recipe-detail__actions">
        <button class="btn btn--primary" data-action="edit" data-id="${recipe.id}">Edit Recipe</button>
        <button class="btn btn--danger" data-action="delete" data-id="${recipe.id}">Delete Recipe</button>
      </div>
    </div>
  `;
  openModal();
};

// ─── Add / Edit Form ──────────────────────────────────────────────────────────

const renderForm = (recipe = null) => {
  const modal = document.getElementById('modal');
  const content = document.getElementById('modal-content');
  const isEdit = recipe !== null;

  content.innerHTML = `
    <button class="modal__close" data-action="close-modal" aria-label="Close">&times;</button>
    <h2 class="form-title">${isEdit ? 'Edit Recipe' : 'Add New Recipe'}</h2>
    <form id="recipe-form" class="recipe-form" novalidate>
      <div class="form-grid">
        <div class="form-group form-group--full">
          <label for="f-title">Title <span class="required">*</span></label>
          <input id="f-title" name="title" type="text" placeholder="Recipe name" required value="${recipe?.title || ''}">
        </div>
        <div class="form-group form-group--full">
          <label for="f-description">Description <span class="required">*</span></label>
          <textarea id="f-description" name="description" rows="2" placeholder="Short description...">${recipe?.description || ''}</textarea>
        </div>
        <div class="form-group">
          <label for="f-category">Category <span class="required">*</span></label>
          <select id="f-category" name="category" required>
            ${CATEGORIES.map(c => `<option value="${c}" ${recipe?.category === c ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label for="f-difficulty">Difficulty <span class="required">*</span></label>
          <select id="f-difficulty" name="difficulty" required>
            ${DIFFICULTIES.map(d => `<option value="${d}" ${recipe?.difficulty === d ? 'selected' : ''}>${difficultyLabel(d)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label for="f-preptime">Prep Time (min) <span class="required">*</span></label>
          <input id="f-preptime" name="prepTime" type="number" min="0" placeholder="15" value="${recipe?.prepTime ?? ''}">
        </div>
        <div class="form-group">
          <label for="f-cooktime">Cook Time (min) <span class="required">*</span></label>
          <input id="f-cooktime" name="cookTime" type="number" min="0" placeholder="20" value="${recipe?.cookTime ?? ''}">
        </div>
        <div class="form-group">
          <label for="f-servings">Servings <span class="required">*</span></label>
          <input id="f-servings" name="servings" type="number" min="1" placeholder="4" value="${recipe?.servings ?? ''}">
        </div>
        <div class="form-group">
          <label for="f-tags">Tags (comma-separated)</label>
          <input id="f-tags" name="tags" type="text" placeholder="italian, dinner, quick" value="${recipe?.tags?.join(', ') || ''}">
        </div>
        <div class="form-group form-group--full">
          <label for="f-ingredients">Ingredients <span class="required">*</span> <small>(one per line)</small></label>
          <textarea id="f-ingredients" name="ingredients" rows="6" placeholder="400g spaghetti&#10;200g pancetta&#10;4 eggs">${recipe?.ingredients?.join('\n') || ''}</textarea>
        </div>
        <div class="form-group form-group--full">
          <label for="f-instructions">Instructions <span class="required">*</span> <small>(one step per line)</small></label>
          <textarea id="f-instructions" name="instructions" rows="8" placeholder="Boil pasta in salted water&#10;Fry pancetta until crispy">${recipe?.instructions?.join('\n') || ''}</textarea>
        </div>
        <div class="form-group form-group--full">
          <label for="f-image">Image URL</label>
          <input id="f-image" name="imageUrl" type="url" placeholder="https://..." value="${recipe?.imageUrl || ''}">
        </div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn--ghost" data-action="close-modal">Cancel</button>
        <button type="submit" class="btn btn--primary">${isEdit ? 'Save Changes' : 'Add Recipe'}</button>
      </div>
    </form>
  `;
  openModal();

  document.getElementById('recipe-form').addEventListener('submit', (e) => {
    e.preventDefault();
    handleFormSubmit(e.target, isEdit ? recipe.id : null);
  });
};

// ─── Form Submission ──────────────────────────────────────────────────────────

const handleFormSubmit = (form, editId = null) => {
  const data = Object.fromEntries(new FormData(form));

  // Validation
  const required = ['title', 'description', 'category', 'difficulty', 'ingredients', 'instructions'];
  const missing = required.filter(f => !data[f]?.trim());
  if (missing.length) {
    showToast(`Please fill in: ${missing.join(', ')}`, 'error');
    return;
  }

  const recipeData = {
    title: data.title.trim(),
    description: data.description.trim(),
    category: data.category,
    difficulty: data.difficulty,
    prepTime: parseInt(data.prepTime) || 0,
    cookTime: parseInt(data.cookTime) || 0,
    servings: parseInt(data.servings) || 1,
    tags: parseTags(data.tags || ''),
    ingredients: parseLines(data.ingredients),
    instructions: parseLines(data.instructions),
    imageUrl: data.imageUrl?.trim() || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600',
  };

  if (editId) {
    recipes = updateRecipe(editId, recipeData, recipes);
    showToast('Recipe updated!');
  } else {
    const newRecipe = { ...recipeData, id: generateId(), isFavorite: false, createdAt: Date.now() };
    recipes = addRecipe(newRecipe, recipes);
    showToast('Recipe added!');
  }

  closeModal();
  renderRecipes();
  renderTagsPanel();
};

// ─── Event Handlers ───────────────────────────────────────────────────────────

const handleToggleFavorite = (id) => {
  const recipe = recipes.find(r => r.id === id);
  if (!recipe) return;
  recipes = updateRecipe(id, { isFavorite: !recipe.isFavorite }, recipes);
  const isFav = !recipe.isFavorite;
  showToast(isFav ? 'Added to favorites ★' : 'Removed from favorites');
  renderRecipes();
  // Refresh modal if open
  const modal = document.getElementById('modal');
  if (!modal.hidden) renderRecipeDetail(id);
};

const handleDeleteRecipe = (id) => {
  const recipe = recipes.find(r => r.id === id);
  if (!recipe) return;
  const confirmed = window.confirm(`Delete "${recipe.title}"? This cannot be undone.`);
  if (!confirmed) return;
  recipes = deleteRecipe(id, recipes);
  showToast('Recipe deleted', 'info');
  closeModal();
  renderRecipes();
  renderTagsPanel();
};

const handleSearch = (query) => {
  searchQuery = query;
  renderRecipes();
};

const handleFilter = (type, value) => {
  if (value === 'All' || value === '') {
    delete filters[type];
  } else {
    filters[type] = value;
  }
  renderRecipes();
};

const handleSort = (by, order) => {
  sortBy = by;
  sortOrder = order;
  renderRecipes();
};

const handleTagFilter = (tag) => {
  activeTagFilter = tag === '' || activeTagFilter === tag ? null : tag;
  renderTagsPanel();
  renderRecipes();
};

// ─── Import / Export ──────────────────────────────────────────────────────────

const handleExport = () => {
  const json = JSON.stringify(recipes, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `recipes-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(`Exported ${recipes.length} recipes`);
};

const handleImport = () => {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';
  input.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const imported = JSON.parse(ev.target.result);
        if (!Array.isArray(imported)) throw new Error('Invalid format');
        const merged = mergeImportedRecipes(recipes, imported);
        const added = merged.length - recipes.length;
        recipes = merged;
        saveRecipes(recipes);
        renderRecipes();
        renderTagsPanel();
        showToast(`Imported ${added} new recipe${added !== 1 ? 's' : ''}`);
      } catch {
        showToast('Invalid JSON file', 'error');
      }
    };
    reader.readAsText(file);
  };
  input.click();
};

// ─── Modal Helpers ────────────────────────────────────────────────────────────

const openModal = () => {
  const modal = document.getElementById('modal');
  modal.hidden = false;
  requestAnimationFrame(() => modal.classList.add('modal--visible'));
  document.body.classList.add('modal-open');
};

const closeModal = () => {
  const modal = document.getElementById('modal');
  modal.classList.remove('modal--visible');
  document.body.classList.remove('modal-open');
  setTimeout(() => { modal.hidden = true; }, 300);
};

// ─── View Toggle ──────────────────────────────────────────────────────────────

const setViewMode = (mode) => {
  viewMode = mode;
  document.getElementById('btn-grid-view').classList.toggle('active', mode === 'grid');
  document.getElementById('btn-list-view').classList.toggle('active', mode === 'list');
  renderRecipes();
};

// ─── Event Delegation ─────────────────────────────────────────────────────────

const handleClick = (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const { action, id, tag } = btn.dataset;

  switch (action) {
    case 'view':           renderRecipeDetail(id); break;
    case 'edit':           { const r = recipes.find(x => x.id === id); closeModal(); setTimeout(() => renderForm(r), 310); break; }
    case 'delete':         handleDeleteRecipe(id); break;
    case 'toggle-favorite': handleToggleFavorite(id); break;
    case 'filter-tag':     handleTagFilter(tag); break;
    case 'close-modal':    closeModal(); break;
    case 'add-recipe':     renderForm(); break;
  }
};

// ─── Filters Panel Render ─────────────────────────────────────────────────────

const renderFiltersPanel = () => {
  const categories = ['All', ...CATEGORIES];
  const difficulties = ['All', 'easy', 'medium', 'hard'];
  const prepRanges = [
    { value: 'All', label: 'Any time' },
    { value: 'under15', label: 'Under 15 min' },
    { value: '15to30', label: '15–30 min' },
    { value: '30to60', label: '30–60 min' },
    { value: 'over60', label: '60+ min' }
  ];

  document.getElementById('filter-category').innerHTML =
    categories.map(c => `<option value="${c}">${c}</option>`).join('');
  document.getElementById('filter-difficulty').innerHTML =
    difficulties.map(d => `<option value="${d}">${d === 'All' ? 'All' : difficultyLabel(d)}</option>`).join('');
  document.getElementById('filter-preptime').innerHTML =
    prepRanges.map(({ value, label }) => `<option value="${value}">${label}</option>`).join('');
};

const renderSortPanel = () => {
  document.getElementById('sort-by').innerHTML = `
    <option value="date">Date Added</option>
    <option value="title">Title</option>
    <option value="prepTime">Prep Time</option>
  `;
};

// ─── Keyboard Shortcuts ───────────────────────────────────────────────────────

const handleKeydown = (e) => {
  if (e.key === 'Escape') closeModal();
  if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
    e.preventDefault();
    document.getElementById('search-input').focus();
  }
};

// ─── Init ─────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  // Render initial state
  renderFiltersPanel();
  renderSortPanel();
  renderRecipes();
  renderTagsPanel();

  // Global click delegation
  document.body.addEventListener('click', handleClick);

  // Search
  const searchInput = document.getElementById('search-input');
  searchInput.addEventListener('input', (e) => handleSearch(e.target.value));

  // Filters
  document.getElementById('filter-category').addEventListener('change', e => handleFilter('category', e.target.value));
  document.getElementById('filter-difficulty').addEventListener('change', e => handleFilter('difficulty', e.target.value));
  document.getElementById('filter-preptime').addEventListener('change', e => handleFilter('prepTimeRange', e.target.value));
  document.getElementById('filter-favorites').addEventListener('change', e => {
    filters.favoritesOnly = e.target.checked;
    renderRecipes();
  });

  // Sort
  document.getElementById('sort-by').addEventListener('change', e => handleSort(e.target.value, sortOrder));
  document.getElementById('sort-order').addEventListener('change', e => handleSort(sortBy, e.target.value));

  // View toggle
  document.getElementById('btn-grid-view').addEventListener('click', () => setViewMode('grid'));
  document.getElementById('btn-list-view').addEventListener('click', () => setViewMode('list'));

  // Add recipe
  document.getElementById('btn-add-recipe').addEventListener('click', () => renderForm());

  // Modal overlay close
  document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeModal();
  });

  // Import / Export
  document.getElementById('btn-export').addEventListener('click', handleExport);
  document.getElementById('btn-import').addEventListener('click', handleImport);

  // Keyboard shortcuts
  document.addEventListener('keydown', handleKeydown);
});
