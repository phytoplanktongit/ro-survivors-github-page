export function parseKeepCount(value) {
  if (!/^\d+$/.test(String(value).trim())) return null;
  const count = Number(value);
  return Number.isSafeInteger(count) && count >= 1 && count <= 1000000 ? count : null;
}

export function rankEquipment(items, score) {
  const rows = items.map((item, index) => ({item, index, score: score(item)}));
  rows.sort((a, b) => (Number.isFinite(b.score) ? b.score : -Infinity) -
    (Number.isFinite(a.score) ? a.score : -Infinity) || a.index - b.index);
  let rank = 0, previous;
  rows.forEach((row, index) => {
    if (index === 0 || row.score !== previous) rank = index + 1;
    previous = row.score;
    row.rank = rank;
  });
  return rows;
}

// Rank all filtered equipment, then exclude protected/worn items from sale.
// Preserve every item tied with the Nth item; unknown scores are never sold.
export function belowRank(rows, keep, worn) {
  if (parseKeepCount(keep) === null || rows.length <= keep) return [];
  const cutoff = rows[keep - 1].score;
  if (!Number.isFinite(cutoff)) return [];
  return rows.filter(row => Number.isFinite(row.score) && row.score < cutoff &&
    !row.item.safe && !worn.has(row.item.uid)).map(row => row.item.uid);
}

export function createPager(size = 120) {
  return {
    page: 0, key: null,
    view(items, key) {
      if (key !== this.key) { this.key = key; this.page = 0; }
      const pages = Math.max(1, Math.ceil(items.length / size));
      this.page = Math.max(0, Math.min(pages - 1, this.page));
      return {items: items.slice(this.page * size, (this.page + 1) * size),
        page: this.page, pages, total: items.length, size};
    }
  };
}

export function pagerControl(id, view) {
  return `<div id="${id}" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;flex-basis:100%;padding:5px 0">
    <button class="ro-btn small" data-page="${view.page - 1}"${view.page === 0 ? ' disabled' : ''}>上一頁</button>
    <span>第 ${view.page + 1} / ${view.pages} 頁 · 共 ${view.total.toLocaleString()} 件 · 每頁 ${view.size} 件</span>
    <button class="ro-btn small" data-page="${view.page + 1}"${view.page + 1 >= view.pages ? ' disabled' : ''}>下一頁</button>
  </div>`;
}

export function rankControl(keep, disabled) {
  return `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;flex-basis:100%;padding:6px 0">
    <label>保留前 <input id="shop-keep-count" aria-label="保留裝備數量" type="number" min="1" max="1000000" step="1" value="${keep}" style="width:80px;padding:5px;font-size:15px"> 名</label>
    <button id="shop-rank-select" class="ro-btn small"${disabled ? ' disabled' : ''}>選取排名之後的裝備</button>
    <span style="flex-basis:100%;font-size:12px">依目前職業、部位與 Tier 篩選，以目前角色的 GS 分數由高到低排名；同分保留。跨所有分頁選取，排除已裝備與保護物品，不選卡片。選取後按「販賣」確認。</span>
  </div>`;
}
