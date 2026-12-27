(function (global) {
  const DEFAULT_ISSUES_NEW_URL = "https://github.com/potatuuoo/Fun-Facts/issues/new";

  function buildSubmitIssueUrl(options = {}) {
    const baseUrl = options.issuesUrl || DEFAULT_ISSUES_NEW_URL;
    const category = options.category || "";

    const issueTitle = `[投稿] ${category ? `${category} - ` : ""}請填寫冷知識標題`;
    const issueBody = [
      "### 想提供的冷知識",
      `- 分類（如：生物、科學、地理、科技、國家）：${category}`,
      "- 標題：",
      "- 內容解說：",
      "- 標籤（tags，選填）：",
      "- 資料來源（選填）：",
      "",
      "---",
      "### JSON 參考格式（選填）",
      "```json",
      "{",
      `  "category": "${category || "分類名稱"}",`,
      '  "title": "冷知識標題",',
      '  "detail": "詳細說明",',
      '  "tags": ["標籤1", "標籤2"]',
      "}",
      "```"
    ].join("\n");

    const params = new URLSearchParams({
      title: issueTitle,
      body: issueBody
    });

    if (options.label) {
      params.set("labels", options.label);
    }

    return `${baseUrl}?${params.toString()}`;
  }

  function updateSubmitLink(options = {}) {
    const selector = options.selector || "#submit-fact-link";
    const link = global.document?.querySelector(selector);
    if (!link) return;

    link.href = buildSubmitIssueUrl(options);
  }

  global.FunFactsSubmit = {
    buildSubmitIssueUrl,
    updateSubmitLink
  };
})(window);