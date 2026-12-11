// Reuse the game's eligibility functions, including advanced jobs and gender restrictions.
export function matchesJobFilter(definition, filter, character, canEquip, allowedJobs) {
  if (!definition) return false;
  if (filter === 'all') return true;
  if (filter === 'usable' || filter === 'unusable') {
    if (!character) return false;
    const usable = canEquip(character, definition);
    return filter === 'usable' ? usable : !usable;
  }
  if (!filter.startsWith('job:')) return false;
  return !definition.jobs || (allowedJobs(definition) || []).includes(filter.slice(4));
}

const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function jobFilterControl(id, selected, jobs, character) {
  const options = [
    ['all', '全部職業'],
    ['usable', '目前角色可裝備'],
    ['unusable', '目前角色無法裝備'],
    ...jobs.map(job => ['job:' + job.id, job.nameF ? job.name + '／' + job.nameF : job.name])
  ];
  return `<label class="inv-mine" style="display:inline-flex;gap:8px;align-items:center;flex-wrap:wrap;margin:4px 0;font-size:14px">職業篩選
    <select id="${escape(id)}" aria-label="職業篩選" style="max-width:100%;padding:6px 9px;border:1px solid #8b8064;border-radius:5px;background:#17222d;color:#fff;font-size:14px">
    ${options.map(([value, label]) => `<option value="${escape(value)}"${value === selected ? ' selected' : ''}${!character && ['usable','unusable'].includes(value) ? ' disabled' : ''}>${escape(label)}</option>`).join('')}
    </select></label>`;
}

// A hidden, protected or worn item must never remain in a bulk-sale selection.
export function pruneShopSelection(selected, selectedCards, inventory, cards, worn, matches) {
  const sellable = new Set(inventory.filter(item => !item.safe && !worn.has(item.uid) && matches(item)).map(item => item.uid));
  for (const uid of selected) if (!sellable.has(uid)) selected.delete(uid);
  const availableCards = new Map(cards);
  for (const [id, count] of selectedCards) {
    const quantity = Math.min(count, availableCards.get(id) || 0);
    if (quantity > 0) selectedCards.set(id, quantity); else selectedCards.delete(id);
  }
}
