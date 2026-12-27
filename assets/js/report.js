(function (global) {
  const DEFAULT_ISSUES_NEW_URL = "https://github.com/potatuuoo/Fun-Facts/issues/new";

  function buildIssueUrl(fact, options = {}) {
    const baseUrl = options.issuesUrl || DEFAULT_ISSUES_NEW_URL;
    const category = fact?.category || "";
    const title = fact?.title || "";
    const tagsText = Array.isArray(fact?.tags) ? fact.tags.join(", ") : "";

    const issueTitle = `[勘誤] ${category ? `${category} - ` : ""}${title}`;
    const issueBody = [
      "### 條目資訊",
      `- 分類：${category}`,
      `- 標題：${title}`,
      tagsText ? `- 標籤：${tagsText}` : null,
      `- 頁面：${global.location.href}`,
      "",
      "### 建議修正內容",
      "請說明錯誤處與參考依據：",
      ""
    ]
      .filter(Boolean)
      .join("\n");

    const params = new URLSearchParams({
      title: issueTitle,
      body: issueBody
    });

    if (options.label) {
      params.set("labels", options.label);
    }

    return `${baseUrl}?${params.toString()}`;
  }

  function updateReportLink(fact, options = {}) {
    const selector = options.selector || "#report-fact-link";
    const link = global.document?.querySelector(selector);
    if (!link || !fact) return;

    link.href = buildIssueUrl(fact, options);
  }

  global.FunFactsReport = {
    buildIssueUrl,
    updateReportLink
  };
})(window);