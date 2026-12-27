(function (global) {
  let query = "";

  function setQuery(value) {
    query = String(value || "").trim().toLowerCase();
  }

  function getQuery() {
    return query;
  }

  function filterFacts(facts, folder = "all") {
    const list = Array.isArray(facts) ? facts : [];
    const byFolder = folder === "all"
      ? list
      : list.filter(f => f.folder === folder);

    if (!query) return byFolder;

    return byFolder.filter(f =>
      Array.isArray(f.tags) &&
      f.tags.some(tag => String(tag).toLowerCase().includes(query))
    );
  }

  function handleSearch(value, { getFacts, getFolder, renderFact, onEmpty }) {
    setQuery(value);
    const pool = filterFacts(getFacts(), getFolder());

    if (pool.length === 0) {
      if (typeof onEmpty === "function") onEmpty(query);
      return pool;
    }

    if (typeof renderFact === "function") {
      const badge = query
        ? `🔎 標籤搜尋「${value.trim()}」（共 ${pool.length} 則）`
        : undefined;
      renderFact(pool[0], badge);
    }

    return pool;
  }

  global.FunFactsSearch = {
    setQuery,
    getQuery,
    filterFacts,
    handleSearch
  };
})(window);