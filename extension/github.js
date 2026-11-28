/* SPDX-License-Identifier: GPL-3.0-or-later */
(() => {
    if (globalThis.yoreadGitHub || location.origin !== 'https://github.com') return;
    const upstream = globalThis.I18N;
    const dictionary = upstream?.['zh-CN'];
    if (!dictionary) return;

    const reactHeader = 'react-partial[partial-name="global-nav-bar"], react-partial[partial-name="marketing-header"]';
    const globalHeader = `.AppHeader, header.GlobalNav, ${reactHeader}`;
    const pendingSearch = 'qbsearch-input:not(:defined)';
    const headerLabelControls = 'header[aria-label], button[aria-label]';
    const footerLink = `footer[role="contentinfo"] nav[aria-label="Footer"] a[href][data-analytics-event*='"category":"Footer"']`;
    const repositoryNav = 'nav[aria-label="Repository"], nav[aria-label="Repository navigation"], nav[data-testid="repository-navbar"]';
    const codeArchiveLabel = 'ul[data-component="ActionList"][aria-label="Repository actions"] a[href*="/archive/refs/heads/"][href$=".zip"] [data-component="ActionList.Item.Label"]';
    const commitHistoryControl = 'a[data-component="LinkButton"][href*="/commits/"]';
    const commitHistoryLabel = ':scope > [data-component="text"], :scope > [data-component="buttonContent"] > [data-component="text"]';
    const commitCount = /^(?:\d+|\d{1,3}(?:,\d{3})+) [Cc]ommits?$/;
    const releaseSidebar = 'nav[data-component="Sidebar.Main"][aria-label="Releases and tags"]';
    const releaseFilter = 'input#release-filter[type="search"]';
    const releaseLabels = `${releaseFilter}, button[data-component="Sidebar.CollapseButton"], select-panel [role="listbox"]`;
    const releaseControls = [
        'header[data-component="PageLayout.Header"] h1[data-component="PH_Title"]',
        `${releaseSidebar} h2`, `${releaseSidebar} a:not([href^="#"])`,
        'nav[aria-label="Breadcrumb"] .breadcrumb-item > a',
        '.pagination[aria-label="Pagination"] :is(.previous_page, .next_page)',
        '[data-release-anchor] .Label', '.Box-body .Label--large',
        'details-toggle a.wb-break-all[href*="/archive/refs/tags/"] > .text-bold',
        'select-panel .Overlay-title', 'select-panel label[for]',
        'select-panel [data-target="select-panel.noResults"] h2', 'select-panel a[href$="/tags"]',
    ].join(',');
    const relativeTime = 'relative-time[datetime]';
    const localizedLanguage = 'zh-CN';
    const contextAttributes = ['hidden', 'inert', 'aria-hidden', 'translate', 'href'];
    const fixed = [
        globalHeader, repositoryNav, footerLink, '.UnderlineNav', '.tabnav-tabs',
        'a[data-dd-action-name^="pull_requests.navigation."]',
        '#repository-container-header', 'button', 'summary', '[role="button"]',
        'a.btn', 'a.Button', 'a[href$="/issues/new"]', 'a[href$="/issues/new/choose"]',
        '[role="tab"]', '[role="menuitem"]', '[role="menuitemcheckbox"]',
        '.State', '.StateLabel', '[data-testid="issue-state-badge"]',
        '[data-testid="state-label"]', '[class*="StateLabel"]', commitHistoryControl,
    ].join(',');
    const actionsRoute = /^\/[^/]+\/[^/]+\/actions(?:\/workflows\/[^/]+|\/runs\/\d+(?:\/attempts\/\d+)?(?:\/job\/\d+)?)?\/?$/;
    const actionsList = 'react-app [data-listview-component="items-list"]';
    const workflowNames = new Map([
        ['Candidate packages', '候选安装包'],
        ['Auto-merge team PRs', '自动合并团队拉取请求'],
        ['CI', '持续集成'],
        ['GitHub live localization inspection', 'GitHub 在线汉化巡检'],
    ]);
    const workflowDisplay = [
        'nav[data-component="Sidebar.Main"] a[href*="/actions/workflows/"]',
        '[data-component="PH_Title"]', '[data-listview-item-title-container] a[href*="/actions/runs/"]',
        `${actionsList} strong`, '.PageHeader-parentLink a[href*="/actions/workflows/"]',
        'page-header h1 .markdown-title',
    ].join(',');
    const actionsFilter = 'react-app search[class^="FilterBar__"]';
    const actionsSearchInput = `${actionsFilter} input[role="combobox"]`;
    const searchInputs = `${releaseFilter}, ${actionsSearchInput}`;
    const attribution = `${actionsList} strong ~ span`;
    const duration = `${actionsList} svg.octicon-stopwatch + span`;
    const runDate = `${actionsList} relative-time[data-component="RelativeTime"]:not([datetime])`;
    const actionsTooltip = 'react-app [data-component="Tooltip"][aria-hidden="true"]';
    const managementLock = 'nav[data-component="Sidebar.Main"] a[href$="/.github/workflows/actions.lock"]';
    const actionsSelectPanel = '[data-component="SelectPanel"]';
    const actionsFilterTitle = '[data-component="SelectPanel.Title"]';
    const actionsFilterOption = `${actionsSelectPanel} [role="option"] [data-component="ActionList.Item.Label"]`;
    const actionsAnnotations = '[data-url$="/annotations_partial"]';
    const actionsJobs = 'react-partial[partial-name="actions-run-jobs-list"]';
    const actionsRerunDialog = 'dialog.Overlay:has(form[method="post"])';
    const actionsRerunHeading = '.Overlay-title';
    const actionsRerunText = `${actionsRerunDialog} ${actionsRerunHeading}, ${actionsRerunDialog} .Overlay-body`;
    const actionsRerunTitles = new Set(['Re-run jobs', 'Re-run failed jobs', 'Re-run all jobs']);
    const actionsFixed = [
        workflowDisplay, attribution, duration, runDate, actionsTooltip,
        'react-app nav[data-component="Sidebar.Main"] h2', 'react-app [id$="-list-view-metadata"] :is(h2, h3)',
        'react-app [data-component="PH_Title"]', 'react-app [data-component="PageHeader.Description"]',
        'react-app [data-component="Sidebar.Item"]', 'react-app h2[id$="-list-view-container-title"]',
        `${actionsFilter} label`, actionsFilterTitle, actionsFilterOption, `${actionsList} .sr-only`,
        '.actions-workflow-stats > div > div > span', '.actions-workflow-stats .col-triggered-content span',
        `${actionsAnnotations} h2`, `${actionsJobs} h4[class^="jobsHeading__"]`, actionsRerunText,
    ].join(',');
    const actionsProtected = [
        '[data-listview-item-title-container]', `${actionsList} strong`, '.PageHeader-parentLink',
        '.WorkflowJob-title', 'action-graph', 'annotation-message',
        '.js-full-logs-container', '[role="log"]', '.terminal', 'table.highlight',
    ].join(',');
    const actionsLabels = [
        actionsFilter, `${actionsFilter} [role="form"]`, 'react-app nav[data-component="Sidebar.Main"]',
        'react-app section[aria-label]', 'react-app [role="group"][aria-label]',
        'react-app [data-component="ActionBar"] [role="toolbar"]', `${actionsList} li[aria-label]`,
        '.actions-workflow-stats', actionsAnnotations, 'react-app aside[aria-label]:has(nav[data-component="Sidebar.Main"])',
        'react-app button[data-component="Sidebar.CollapseButton"]', `${actionsFilter} [role="listbox"]`,
    ].join(',');
    const actionsLabelTerms = {
        'Actions': '工作流', 'Suggestions': '建议',
        'More items': '更多项目', 'Workflow options': '工作流选项', 'More workflow actions': '更多工作流操作',
        'Workflow run filters': '工作流运行筛选',
        'Workflow runs results': '工作流运行结果',
        'Workflow run summary': '工作流运行摘要',
    };
    const reviewThreadLabel = 'review-thread-collapsible tool-tip[for][data-type="label"]';
    const collaborationPages = ['repository/issues', 'repository/pulls', 'repository/pull', 'repository/compare'];
    const collaborationControls = [
        'react-app[app-name="repo"] [data-testid="header-title"]',
        'react-app[app-name="repo"] [id$="-list-view-container-title"]',
        'react-app[app-name="repo"] a[data-component="NavList.Item"]',
        'react-app[app-name="repo"] ul[class*="stateFilters__"] a[data-component="Text"]',
        'react-app[app-name="repo"] [id$="-list-view-metadata"] a[data-component="Text"]',
        'react-app[app-name="repo"] a[data-component="Pagination.Page"]',
        'react-app[app-name="repo"] a[data-component="Button"]',
        '[data-testid="header-state"][data-component="StateLabel"]',
        'nav a[data-telemetry-action^="pull_requests.navigation."]',
        'react-app[app-name="repo"] [class*="metadataTitle__"]',
        'react-app[app-name="repo"] [data-testid^="sidebar-"] h3[data-component="Heading"]',
        '.gh-header-meta .State', '.gh-header-show .tabnav-tab',
        '.js-merge-box .merge-message', 'dialog > h2', '[role="dialog"] > h2',
        '.js-discussion .timeline-comment-header button',
        '.compare-pr .subhead-heading', 'main .Subhead-heading', 'main .Subhead-description',
        'main .SelectMenu-title', reviewThreadLabel,
    ].join(',');
    const collaborationProtected = [
        '[data-testid="issue-listitem-title-link"]', '[data-testid="listitem-title-link"]',
        '.js-issue-row .Link--primary', '.EditableTitle', '[data-component="IssueLabel"]',
        '[class*="IssueLabel-"]', 'button[aria-label^="Filter by label "]',
        '[aria-label^="Filter by author "]', '.gh-header-title', '.js-preview-body',
        '.commit-desc', '[class*="inlineTitle__"]',
        '.commitish-suggester [data-menu-button]', '.commitish-suggester [id^="ref-list-"]',
        'td.blob-code', '.diff-text-inner', '.react-diff-view',
        'span.PRIVATE_TreeView-item-content-text', '[data-testid="file-name"]',
    ].join(',');
    const compareRefSearch = '.commitish-suggester input[id^="context-commitish-filter-field-"]';
    const collaborationAria = [
        `${compareRefSearch}[aria-label]`,
        'button[data-component="Button"][aria-label]', 'dialog[aria-label]', '[role="dialog"][aria-label]',
        'dialog button[aria-label]', '[role="dialog"] button[aria-label]',
        'nav[aria-label]', 'div[role="toolbar"][aria-label]',
        '#issues-index-filter[aria-label]', '#repo-pulls-dashboard-filter[aria-label]',
        '#issues-index-filter-results[aria-label]', '#repo-pulls-dashboard-filter-results[aria-label]',
        'div[role="search"][aria-label]', 'ul[data-component="SegmentedControl"][aria-label]',
        'svg.octicon[role="img"][aria-label]',
    ].join(',');
    const collaborationLabels = new Map([
        ['Search issues', null], ['Search pull requests', null], ['Suggestions', null], ['Pull requests', null],
        ['Filter by author', null], ['Filter by label', null], ['Filter by projects', null],
        ['Filter by milestones', null], ['Filter by reviews', null], ['Filter by assignee', null],
        ['Issue filters', '议题筛选'], ['Pull request filters', '拉取请求筛选'],
        ['Pull requests display density', '拉取请求列表显示密度'], ['Close dialog', '关闭对话框'],
        ['Pull request navigation', null], ['Pull request', null],
        ['Find a branch', null], ['Find a tag', null], ['Close menu', null], ['Comment thread', '评论讨论串'],
        ['Open', null], ['Closed', null], ['Merged', null], ['Issue', '议题'],
        ['Open pull request', '开放的拉取请求'], ['Draft pull request', '拉取请求草稿'],
        ['Closed pull request', '已关闭的拉取请求'], ['Merged pull request', '已合并的拉取请求'],
    ]);
    const milestoneStates = '[data-testid="open-milestone-tab"], [data-testid="milestone-status"] [data-component="StateLabel"]';
    const milestoneControls = [
        milestoneStates, '[data-testid="closed-milestone-tab"]', '[data-testid="milestone-status"]',
        '[class*="milestoneListWrapper__"] [id$="-list-view-container-title"]',
        '[class*="milestoneRow__"] [class*="milestoneIssueCount__"]',
        '[class*="milestoneRow__"] [class*="milestoneData__"]',
        '[class*="milestoneRow__"] [class*="listProgressSection__"]',
        '[class*="milestoneDetailsWrapper__"] [class*="progressSection__"]',
        '[class*="stateFilters__"] a[data-component="Text"]',
        'nav a[data-component="NavList.Item"][href$="/milestones"]', '[role="menuitemradio"]',
    ].join(',');
    const milestoneProtected = [
        '#milestone-description', '[class*="milestoneDescription__"]',
        '[data-testid="issue-listitem-title-link"]', '[class*="milestoneRow__"] h3',
        '[class*="milestoneDetailsWrapper__"] [data-component="PH_Title"]',
        '[class*="IssueLabel-"]', 'button[aria-label^="Filter by label "]',
    ].join(',');
    const milestoneLabels = [
        '[class*="milestoneListWrapper__"][role="group"][aria-label]',
        '[role="region"][aria-label]', '[class*="stateFilters__"][aria-label]',
    ].join(',');
    const milestoneWording = new Map([
        ['Milestones', '里程碑'], ['Milestone issues', '里程碑议题'],
        ['Filter issues by state', '按状态筛选议题'], ['List view', '列表视图'],
        ['New milestone', '新建里程碑'],
    ]);
    const builtInIssuesView = /^\/issues(?:\/(?:created|assigned|mentioned|recent))?\/?$/;
    const savedIssuesView = /^\/issues\/(?:views?(?:\/[\w-]+)?|SSC_[\w-]+)\/?$/;
    const dashboardPageTitle = 'main h1, [data-component="PageHeader.Description"]';
    const dashboardResults = '[data-listview-component="header"], h2[id$="-list-view-container-title"]';
    const dashboardResultCount = /^(\d+|\d{1,3}(?:,\d{3})+) results?$/;
    const dashboardDialog = ':is(dialog, [role="dialog"])';
    const dashboardViewForm = 'form:has(input[placeholder="Untitled view"])';
    const dashboardTooltip = 'span[data-component="Tooltip"][id][aria-hidden="true"]:not([hidden],[inert],[translate="no"])';
    const dashboardBlankSlate = 'main [data-component="Blankslate.Description"]';
    const dashboardFixed = [
        ':is(main nav, aside nav) a[href]', ':is(main nav, aside nav) h2', dashboardPageTitle,
        '[class^="headerRow__"]:has(+ nav[data-component="NavList"]) > [class^="headerRowText__"]',
        `${dashboardViewForm} [data-component="FormControl.Label"]`, dashboardTooltip,
        'main [role="search"] label', 'main search label', dashboardResults,
        `${dashboardDialog} [data-component="Dialog.Title"]`, `${dashboardDialog} label`,
        'main [data-component="Blankslate.Heading"]', dashboardBlankSlate,
    ].join(',');
    const dashboardProtected = [
        '[data-listview-item-title-container]', '[data-component="CounterLabel"]',
        '[data-component="IssueLabel"]', '[class*="IssueLabel"]',
    ].join(',');
    const dashboardLabelControls = 'button[aria-label], [role="button"][aria-label], [role="search"][aria-label], search[aria-label]';
    const dashboardLabels = new Set(['New view', 'Create a view', 'Create view', 'View options', 'Saved views menu', 'Search Issues', 'Filters', 'Sort']);
    const userContent = [
        'article', '.markdown-body', '.js-comment-body', '.comment-body',
        '.js-issue-title', '.markdown-title', '[data-testid="issue-title"]',
        '[data-testid="issue-body"]', '[data-testid="comment-body"]',
    ].join(',');
    const identifiers = [
        '.AppHeader-context', '.branch-name', '[class*="branchName"]',
        '.commit-ref', '[class*="CommitRef"]',
        '[data-testid*="branch"]', '[data-testid*="ref-name"]',
        '#ref-picker-repos-header-ref-selector', '.commit-author',
        '.commit-title', '.sha', '[data-commit-sha]',
        'a[data-hovercard-type="user"]', 'a[data-hovercard-type="repository"]',
        '.user-mention', '.author', '.repo-and-owner', '.react-directory-filename-column',
        'nav[data-component="Breadcrumbs"]', 'a[href*="/commit/"]',
        'strong[itemprop="name"]', '[data-testid="repository-name"]',
    ].join(',');
    const protectedContexts = [
        userContent, identifiers,
        'input', 'textarea', 'select', 'option', '[contenteditable]',
        'script', 'style', 'template', 'code', 'pre', 'kbd', 'samp', 'svg',
        '[hidden]', '[inert]', '[aria-hidden="true"]', '[translate="no"]',
    ].join(',');
    const protectedContent = `${protectedContexts},relative-time`;
    const changed = new Map();
    const changedLabels = new Map();
    const changedPlaceholders = new Map();
    const changedTimes = new Map();
    const queued = new Set();
    const cache = new Map();
    let enabled = false;
    let showingOriginal = false;
    let mode = 'beginner';
    let terms = globalThis.yoreadGitHubTerms;
    let receivedUpdate = false;
    let route;
    let pageKey;
    let page;
    let fixedOnPage = fixed;
    let milestonePage = false;
    let repoPath;
    let labelsOnPage = headerLabelControls;
    let ignore;
    let timer;
    let searchTimer;

    function readRoute() {
        clearTimeout(searchTimer);
        searchTimer = undefined;
        if (route !== location.pathname) showingOriginal = false;
        restore();
        cache.clear();
        route = location.pathname;
        const [owner, repo, section, subpage, slug] = route.split('/').filter(Boolean);
        const kind = route.match(upstream.conf.rePagePathRepo)?.[1];
        const releasePage = section === 'releases' &&
            (!subpage || subpage === 'latest' || (subpage === 'tag' && slug));
        const actions = kind === 'actions' && actionsRoute.test(route);
        const milestoneList = section === 'milestones' && !subpage;
        milestonePage = milestoneList || (section === 'milestone' && /^\d+$/.test(subpage) && !slug);
        const supported = !section || actions || releasePage || milestonePage || (section === kind && ['issues', 'pull', 'pulls', 'compare'].includes(kind));
        const reserved = owner && ('/' + owner.toLowerCase() + '/').match(upstream.conf.rePagePath)?.[1] === owner.toLowerCase();
        const dashboard = builtInIssuesView.test(route) || savedIssuesView.test(route);
        pageKey = dashboard ? 'issues' : (kind ? `repository/${kind}` : 'repository');
        const repositoryPage = owner && repo && !reserved && supported;
        page = dashboard || repositoryPage ? dictionary[pageKey] : null;
        repoPath = repositoryPage ? `/${owner}/${repo}`.toLowerCase() : '';
        const collaboration = collaborationPages.includes(pageKey);
        fixedOnPage = [fixed, !section && codeArchiveLabel, actions && actionsFixed, collaboration && collaborationControls,
            releasePage && releaseControls, milestonePage && milestoneControls, dashboard && dashboardFixed,
            milestoneList && 'main h1[data-component="PH_Title"], main a[data-component="Button"][href$="/milestones/new"]',
        ].filter(Boolean).join(',');
        labelsOnPage = [headerLabelControls, actions && actionsLabels, collaboration && collaborationAria,
            releasePage && releaseLabels, milestonePage && milestoneLabels, dashboard && dashboardLabelControls].filter(Boolean).join(',');
        // The upstream feature varies these exclusions by page and combines its global entries.
        const skip = upstream.conf.ignoreSelectorPage;
        ignore = [...(skip['*'] || []), ...(skip[pageKey] || [])].join(',');
    }

    function restore() {
        for (const [node, { original, rendered }] of changed) {
            if (node.data === rendered) node.data = original;
        }
        changed.clear();
        for (const [element, change] of changedLabels) restoreAttribute(element, 'aria-label', change);
        changedLabels.clear();
        for (const [element, change] of changedPlaceholders) restoreAttribute(element, 'placeholder', change);
        changedPlaceholders.clear();
        for (const [element, change] of changedTimes) restoreAttribute(element, 'lang', change);
        changedTimes.clear();
    }

    function restoreAttribute(element, attribute, { original, rendered }) {
        if (element.getAttribute(attribute) !== rendered) return;
        if (original === null) element.removeAttribute(attribute);
        else element.setAttribute(attribute, original);
    }

    function headerReady(header) {
        // GitHub's react-partial adds "loaded" after the React commit.
        const partial = header.closest(reactHeader);
        return partial ? partial.classList.contains('loaded') : document.readyState === 'complete';
    }

    function originalText(element) {
        if (!element) return '';
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        let original = '';
        while (walker.nextNode()) {
            const node = walker.currentNode;
            const change = changed.get(node);
            original += change?.rendered === node.data ? change.original : node.data;
        }
        return original.trim().replace(/\s+/g, ' ');
    }

    function isIdentifier(element) {
        if (pageKey === 'repository/actions') {
            if (element.closest(actionsProtected)) return true;
            if (element.closest('[data-component="PH_Title"]') &&
                route.slice(repoPath.length).startsWith('/actions/workflows/')) return true;
            if (element.closest(actionsFilterOption)) {
                const kind = originalText(element.closest(actionsSelectPanel).querySelector(actionsFilterTitle));
                if (kind !== 'Filter by Status' && kind !== 'Filter by Event') return true;
            }
            if (element.closest(actionsRerunText) && !element.closest(fixed)) {
                const dialog = element.closest(actionsRerunDialog);
                const title = originalText(dialog.querySelector(actionsRerunHeading));
                if (!actionsRerunTitles.has(title)) return true;
            }
            const actionLink = element.closest('a[href]');
            if (actionLink?.origin === location.origin && actionLink.pathname.toLowerCase().startsWith(repoPath + '/actions/')) {
                const actionPath = actionLink.pathname.slice(repoPath.length);
                if (/^\/actions\/(?:workflows\/[^/]+|runs\/\d+(?:\/attempts\/\d+)?\/job\/\d+)\/?$/.test(actionPath)) return true;
            }
        }
        const link = element.closest('a[href]');
        if (pageKey === 'issues') {
            return Boolean(element.closest(dashboardProtected) ||
                (savedIssuesView.test(route) && element.closest(dashboardPageTitle) && !element.closest(dashboardDialog)) ||
                (link && link.closest(fixedOnPage) && !link.closest(globalHeader) &&
                    !link.closest(dashboardBlankSlate) && (link.origin !== location.origin || !builtInIssuesView.test(link.pathname))));
        }
        if (!link) return false;
        const path = link.pathname.toLowerCase().replace(/\/+$/, '');
        if (pageKey === 'repository/issues' && path === '/login' && link.origin === location.origin &&
            link.matches('a[data-component="Button"]')) {
            const destination = new URL(link.href).searchParams.get('return_to');
            if (destination === location.origin + location.pathname) return false;
        }
        if (link.origin !== location.origin || !path.startsWith(repoPath + '/')) {
            // GitHub marks its Code tab, which can share a label and URL with the repository name.
            return path !== repoPath || !/^(?:Code|代码)$/.test(link.textContent.trim()) ||
                (path.split('/').at(-1) === 'code' &&
                    (link.origin !== location.origin || link.dataset.tabItem !== 'code'));
        }
        return /^\/(?:tree|commit|blob|releases\/(?:tag|download)|compare)\//.test(path.slice(repoPath.length));
    }

    function workflowTranslation(node) {
        if (pageKey !== 'repository/actions') return;
        const change = changed.get(node);
        const source = change?.rendered === node.data ? change.original : node.data;
        const translation = workflowNames.get(source.trim());
        const element = node.parentElement;
        if (!translation || !element?.closest(workflowDisplay)) return;
        if (element.closest('article, .markdown-body, pre, code, kbd, samp, svg, [inert], [translate="no"], .notranslate, [contenteditable], [hidden], [aria-hidden="true"], .terminal, [role="log"], .js-full-logs-container')) return;
        return translation;
    }

    function owns(node) {
        if (!enabled) return false;
        if (route !== location.pathname) readRoute();
        if (showingOriginal) return false;
        const element = node.parentElement;
        if (!page || !element) return false;
        if (workflowTranslation(node)) return true;
        if (!element.closest(fixedOnPage)) return false;
        // GitHub hides this tooltip visually but its button still uses the accessible name.
        const reviewLabel = pageKey === 'repository/pull' && element.matches(reviewThreadLabel) &&
            element.matches('[aria-hidden="true"]:not([translate="no"],[hidden],[inert])');
        const viewLabel = pageKey === 'issues' && element.matches(dashboardTooltip) &&
            dashboardLabels.has(originalText(element)) &&
            element.parentElement.querySelector(`button[data-component="IconButton"][aria-labelledby~="${CSS.escape(element.id)}"]`);
        const actionTooltip = pageKey === 'repository/actions' && element.matches(actionsTooltip) &&
            !element.matches('[hidden],[inert],[translate="no"]') && element.id &&
            element.parentElement.querySelector(`button[aria-labelledby~="${CSS.escape(element.id)}"]`);
        const date = pageKey === 'repository/actions' && element.matches(runDate);
        const content = reviewLabel || viewLabel || actionTooltip ? element.parentElement : element;
        if (content.closest(date ? protectedContexts : protectedContent) ||
            (collaborationPages.includes(pageKey) && element.closest(collaborationProtected)) ||
            (milestonePage && element.closest(milestoneProtected)) ||
            (!element.closest(footerLink) && !(pageKey === 'repository/actions' && element.closest(managementLock)) && isIdentifier(element))) return false;
        const archive = element.closest(codeArchiveLabel);
        if (archive) {
            const { origin, pathname, search, hash } = archive.closest('a[href]');
            if (pageKey !== 'repository' || origin !== location.origin || search || hash ||
                !pathname.toLowerCase().startsWith(repoPath + '/archive/refs/heads/') ||
                originalText(archive) !== 'Download ZIP') return false;
        }
        const history = element.closest(commitHistoryControl);
        if (history) {
            const label = history.querySelector(commitHistoryLabel);
            if (pageKey !== 'repository' || !history.pathname.toLowerCase().startsWith(repoPath + '/commits/') ||
                !label?.contains(node) || label.textContent.trim() !== node.data.trim()) return false;
        }
        const header = element.closest(globalHeader);
        if (header && (element.closest(pendingSearch) ||
            (!element.closest(repositoryNav) && !headerReady(header)))) return false;
        return !ignore || !element.closest(ignore);
    }

    function reservedForInterface(node) {
        if (!enabled) return false;
        if (route !== location.pathname) readRoute();
        const element = node.parentElement;
        return Boolean(page && element && (element.closest(identifiers) || element.closest('relative-time') ||
            (collaborationPages.includes(pageKey) && element.closest(collaborationProtected)) ||
            (pageKey === 'repository/actions' && isIdentifier(element)) ||
            (pageKey === 'issues' && !element.closest(userContent) && isIdentifier(element)) ||
            (element.closest(fixedOnPage) && !element.closest(userContent))));
    }

    function excludes(node) {
        if (!enabled) return false;
        if (route !== location.pathname) readRoute();
        if (showingOriginal) return reservedForInterface(node);
        return changed.get(node)?.rendered === node.data ||
            Boolean(node.parentElement?.closest(identifiers));
    }

    function lookup(source, exactOnly = false, useScopedTerms = true) {
        const scopedTerms = useScopedTerms && globalThis.yoreadGitHubPageTerms?.[pageKey];
        if (pageKey === 'issues' && (source === 'New view' || source === 'Create a view' || source === 'Create view')) {
            return '新建视图';
        }
        for (const entries of [scopedTerms, terms]) {
            if (!entries || !Object.hasOwn(entries, source)) continue;
            const override = entries[source][mode];
            if (typeof override === 'string') return override;
        }
        const common = dictionary.public;
        const localValue = Object.hasOwn(page.static || {}, source) ? page.static[source] : null;
        let result = typeof localValue === 'string' ? localValue :
            (Object.hasOwn(common.static || {}, source) ? common.static[source] : null);
        if (typeof result === 'string' || exactOnly) return result;
        if (cache.has(source)) return cache.get(source);
        for (const [pattern, replacement] of [...(page.regexp || []), ...(common.regexp || [])]) {
            try {
                const next = source.replace(pattern, replacement);
                if (next !== source) {
                    result = next;
                    break;
                }
            } catch {
                // Some upstream contextual rules depend on userscript-only globals.
            }
        }
        if (cache.size >= 1000) cache.clear();
        cache.set(source, result);
        return result;
    }

    function translate(node, refreshTerms = false) {
        if (!owns(node)) return;
        const previous = changed.get(node);
        const stillLocalized = previous?.rendered === node.data;
        if (stillLocalized && !refreshTerms) return;
        const original = stillLocalized ? previous.original : node.data;
        const workflowName = workflowTranslation(node);
        changed.delete(node);
        const trimmed = original.trim();
        if (!/[A-Za-z]/.test(trimmed) || trimmed.length > 260) return;
        const source = trimmed.replace(/\s+/g, ' ');
        const element = node.parentElement;
        const separateCountLabel = element.closest(commitHistoryControl);
        const actionPage = pageKey === 'repository/actions';
        const inRepositoryNav = element.closest(repositoryNav);
        const reviewTooltip = pageKey === 'repository/pull' &&
            element.matches(reviewThreadLabel);
        const rerunText = actionPage && element.closest(actionsRerunText);
        const exactOnly = pageKey === 'repository/releases' || (separateCountLabel && !commitCount.test(source)) ||
            (actionPage && element.closest(actionsFilterOption)) || rerunText;
        let value;
        if (workflowName) {
            value = workflowName;
        } else if (element.closest(footerLink)) {
            const labels = dictionary.public.static;
            if (Object.hasOwn(labels, source)) value = labels[source];
        } else if (actionPage && element.matches('.sr-only') && element.closest(actionsList)) {
            value = translateActionStatus(source);
        } else if (actionPage && element.matches(attribution)) {
            value = source === 'by' ? '，执行者：' : source === 'completed by' ? '已完成，执行者：' : lookup(source, true);
        } else if (actionPage && element.matches(duration)) {
            if (/^\d+[hms](?:\s+\d+[hms])*$/.test(source)) {
                value = source.replace(/(\d+)([hms])/g, (_, n, unit) => n + { h: '小时', m: '分', s: '秒' }[unit]);
            }
        } else if (actionPage && element.matches(runDate)) {
            const date = /^([A-Z][a-z]{2}) (\d{1,2}), (\d{4})$/.exec(source);
            const month = date && ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(date[1]) + 1;
            if (month) value = `${date[3]}年${month}月${date[2]}日`;
        } else if (actionPage && element.matches(actionsTooltip)) {
            value = actionListLabel(source) ?? lookup(source, true);
        } else if (actionPage && element.matches('h2[id$="-list-view-container-title"]')) {
            value = actionListLabel(source) ?? lookup(source);
        } else if (rerunText && source === 'Enable debug logging') {
            value = '启用调试日志';
        } else {
            value = (pageKey === 'issues' ? dashboardText(element, source) : null) ??
                (milestonePage ? milestoneText(element, source) : null) ??
                (reviewTooltip ? collaborationLabels.get(source) : null) ??
                lookup(source, Boolean(exactOnly), !inRepositoryNav);
        }
        const rendered = value && value !== source ? original.replace(trimmed, () => value) : original;
        if (rendered !== original) changed.set(node, { original, rendered });
        if (node.data !== rendered) node.data = rendered;
    }

    function milestoneText(element, source) {
        if (source === 'Open' && element.closest(milestoneStates)) return '进行中';
        if (element.closest('[class*="milestoneIssueCount__"]')) {
            const matched = source.match(/^([\d,]+\/[\d,]+ )?issues closed$/);
            if (matched) return (matched[1] ?? '') + '议题关闭';
        }
        return milestoneWording.get(source);
    }

    function dashboardLabelControl(element) {
        return pageKey === 'issues' && element.matches(dashboardLabelControls) &&
            !element.closest(globalHeader) && !isIdentifier(element);
    }

    function dashboardText(element, source) {
        if (element.closest(dashboardResults) && dashboardResultCount.test(source)) {
            return source.replace(dashboardResultCount, '$1 个结果');
        }
        if (source === 'Duplicate' && element.closest('[role="menu"] [role="menuitem"]')) return '复制';
        return null;
    }

    function ownsLabel(element) {
        if (!page) return false;
        if (dashboardLabelControl(element)) {
            return !element.closest(protectedContent) && (!ignore || !element.closest(ignore));
        }
        if (pageKey === 'repository/actions' && element.closest(actionsProtected)) return false;
        if (pageKey === 'repository/actions' && element.matches(actionsLabels) &&
            !element.closest(protectedContent) && (!ignore || !element.closest(ignore))) return true;
        if (isReleaseControl(element, releaseLabels)) return true;
        if (milestonePage && element.matches(milestoneLabels)) {
            return !element.closest(protectedContent) && !element.closest(milestoneProtected) &&
                (!ignore || !element.closest(ignore));
        }
        const header = element.closest(globalHeader);
        if (header) {
            return headerReady(header) && element.matches(headerLabelControls) &&
                !element.closest(protectedContent) && !element.closest(pendingSearch) &&
                (!ignore || !element.closest(ignore));
        }
        if (!collaborationPages.includes(pageKey) || !element.matches(collaborationAria) ||
            !element.closest('main, react-app[app-name="repo"]') || element.closest(collaborationProtected)) {
            return false;
        }
        // Status icon names are announced by the browser. Their SVG descendants stay untouched.
        const nonText = element.matches(`svg.octicon[role="img"],${compareRefSearch}`);
        if (nonText && element.matches('[aria-hidden="true"],[hidden],[inert],[translate="no"]')) return false;
        const protectedElement = nonText ? element.parentElement : element;
        return protectedElement && !protectedElement.closest(protectedContent) &&
            (!ignore || !protectedElement.closest(ignore));
    }

    function actionListLabel(source) {
        const group = /^Workflow runs for (.+?)( results)?$/.exec(source);
        if (group) return (workflowNames.get(group[1]) ?? group[1]) + (group[2] ? '的运行结果' : '的运行记录');
        const more = /^More actions for workflow run (\d+)$/.exec(source);
        if (more) return `第 ${more[1]} 次运行的更多操作`;
        return Object.hasOwn(actionsLabelTerms, source) ? actionsLabelTerms[source] : null;
    }

    function translateActionStatus(source) {
        const match = /^([a-z ]+):(.*)$/s.exec(source);
        if (!match) return null;
        const status = lookup(match[1], true) ?? lookup(match[1] + ':', true)?.replace(/[:：]$/, '');
        if (!status) return null;
        const run = /^ Run ([\d,]+) of (.+?)\.(?: (.*))?$/.exec(match[2]);
        if (run) {
            const workflow = workflowNames.get(run[2]) ?? run[2];
            return `${status}：${workflow} 的第 ${run[1]} 次运行${run[3] ? '。' + run[3] : ''}`;
        }
        return `${status}：${match[2]}`;
    }

    function translateLabel(element, refreshTerms) {
        if (!ownsLabel(element)) return;
        const current = element.getAttribute('aria-label');
        const previous = changedLabels.get(element);
        const stillLocalized = previous?.rendered === current;
        if (stillLocalized && !refreshTerms) return;
        const original = stillLocalized ? previous.original : current;
        changedLabels.delete(element);
        let rendered;
        if (element.closest(globalHeader)) {
            const headerLabels = globalThis.yoreadGitHubHeaderLabels;
            if (headerLabels && Object.hasOwn(headerLabels, original)) rendered = headerLabels[original];
        } else if (pageKey === 'repository/actions' && element.matches(actionsLabels)) {
            if (element.matches('li')) rendered = translateActionStatus(original);
            else rendered = actionListLabel(original) ?? lookup(original, true);
        } else if (isReleaseControl(element, releaseLabels)) {
            rendered = lookup(original, true);
        } else if (milestonePage && element.matches(milestoneLabels)) {
            rendered = milestoneWording.get(original);
        } else if (dashboardLabelControl(element)) {
            rendered = dashboardLabels.has(original) ? lookup(original, true) : null;
        } else if (collaborationLabels.has(original)) {
            rendered = collaborationLabels.get(original) ?? lookup(original, true);
        }
        if (rendered && rendered !== original) changedLabels.set(element, { original, rendered });
        const value = rendered ?? original;
        if (current !== value) element.setAttribute('aria-label', value);
    }

    function isReleaseControl(element, selector) {
        return page && pageKey === 'repository/releases' && element.matches(selector) &&
            !element.parentElement?.closest(protectedContexts) &&
            !element.matches('[hidden], [inert], [aria-hidden="true"], [translate="no"]');
    }

    function isSearchInput(element) {
        return isReleaseControl(element, releaseFilter) || (page && pageKey === 'repository/actions' &&
            element.matches(actionsSearchInput) && !element.parentElement?.closest(protectedContexts));
    }

    function localizeSearchInput(element) {
        const original = element.getAttribute('placeholder');
        if (changedPlaceholders.get(element)?.rendered === original) return;
        changedPlaceholders.delete(element);
        if (!original) return;
        const rendered = pageKey === 'repository/actions' && original === 'Search runs' ? '搜索运行记录' : lookup(original, true);
        if (typeof rendered !== 'string' || rendered === original) return;
        changedPlaceholders.set(element, { original, rendered });
        element.setAttribute('placeholder', rendered);
    }

    function ownsTime(element) {
        if (!page || !element.matches(relativeTime) || element.closest(protectedContexts) ||
            (pageKey === 'repository/actions' && element.closest(actionsProtected)) ||
            (ignore && element.closest(ignore)) || !Number.isFinite(Date.parse(element.getAttribute('datetime')))) {
            return false;
        }
        const header = element.closest(globalHeader);
        return !header || headerReady(header);
    }

    function localizeTime(element) {
        if (!ownsTime(element)) return;
        const original = element.getAttribute('lang');
        if (original === localizedLanguage) return;
        // Let GitHub's component format, update and describe the timestamp itself.
        changedTimes.set(element, { original, rendered: localizedLanguage });
        element.setAttribute('lang', localizedLanguage);
    }

    function scan(root, refreshTerms = false) {
        if (showingOriginal || !root?.isConnected || !page) return;
        if (root.nodeType === Node.TEXT_NODE) return translate(root, refreshTerms);
        if (root.nodeType !== Node.ELEMENT_NODE) return;
        if (root.matches(relativeTime)) localizeTime(root);
        for (const time of root.querySelectorAll(relativeTime)) localizeTime(time);
        if (root.matches(labelsOnPage)) translateLabel(root, refreshTerms);
        for (const element of root.querySelectorAll(labelsOnPage)) translateLabel(element, refreshTerms);
        if (isSearchInput(root)) localizeSearchInput(root);
        for (const element of root.querySelectorAll(searchInputs)) {
            if (isSearchInput(element)) localizeSearchInput(element);
        }
        const scopes = root.closest(fixedOnPage) ? [root] : [...root.querySelectorAll(fixedOnPage)]
            .filter(scope => !scope.parentElement?.closest(fixedOnPage));
        for (const scope of scopes) {
            const header = scope.closest(globalHeader);
            if (header && headerReady(header)) {
                const search = scope.closest(pendingSearch) ?? scope.querySelector(pendingSearch);
                if (search) waitForSearch(search);
            }
            const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
            while (walker.nextNode()) translate(walker.currentNode, refreshTerms);
        }
    }

    function waitForSearch(element) {
        if (searchTimer !== undefined) return;
        // A content script cannot observe the page's custom-element registry directly.
        const deadline = Date.now() + 15_000;
        function check() {
            searchTimer = undefined;
            if (!enabled || !element.isConnected) return;
            if (element.matches(':defined')) schedule(element);
            else if (Date.now() < deadline) searchTimer = setTimeout(check, 80);
        }
        searchTimer = setTimeout(check, 80);
    }

    function flush() {
        timer = undefined;
        if (!enabled) return;
        if (route !== location.pathname) {
            readRoute();
            queued.clear();
            queued.add(document.body);
        }
        for (const [node, { original, rendered }] of changed) {
            if (node.isConnected && owns(node)) continue;
            if (node.data === rendered) node.data = original;
            changed.delete(node);
        }
        for (const [element, change] of changedLabels) {
            if (element.isConnected && ownsLabel(element)) continue;
            restoreAttribute(element, 'aria-label', change);
            changedLabels.delete(element);
        }
        for (const [element, change] of changedPlaceholders) {
            if (element.isConnected && isSearchInput(element)) continue;
            restoreAttribute(element, 'placeholder', change);
            changedPlaceholders.delete(element);
        }
        for (const [element, change] of changedTimes) {
            if (element.isConnected && ownsTime(element)) continue;
            restoreAttribute(element, 'lang', change);
            changedTimes.delete(element);
        }
        for (const root of queued) scan(root);
        queued.clear();
    }

    function schedule(node) {
        if (showingOriginal && route === location.pathname) return;
        if (queued.size >= 60) {
            queued.clear();
            queued.add(document.body);
        } else if (node) {
            queued.add(node);
        }
        if (timer === undefined) timer = setTimeout(flush, 0);
    }

    const observer = new MutationObserver(records => {
        if (showingOriginal && route === location.pathname) return;
        for (const record of records) {
            const filterPanel = pageKey === 'repository/actions' &&
                (record.type === 'characterData' ? record.target.parentElement : record.target)?.closest?.(actionsSelectPanel);
            if (record.type === 'characterData') {
                if (changed.get(record.target)?.rendered !== record.target.data) schedule(filterPanel || record.target);
            } else if (record.type === 'attributes') {
                if (record.attributeName === 'class' && (record.target.matches(reactHeader) || (page && pageKey !== 'repository'))) {
                    schedule(record.target);
                } else if (record.attributeName === 'aria-label' &&
                    (changedLabels.has(record.target) ||
                        record.target.matches(labelsOnPage)) &&
                    changedLabels.get(record.target)?.rendered !== record.target.getAttribute('aria-label')) {
                    schedule(record.target);
                } else if (record.attributeName === 'placeholder' && isSearchInput(record.target) &&
                    changedPlaceholders.get(record.target)?.rendered !== record.target.getAttribute('placeholder')) {
                    schedule(record.target);
                } else if (record.target.matches('relative-time') && (record.attributeName === 'datetime' ||
                    (record.attributeName === 'lang' &&
                        changedTimes.get(record.target)?.rendered !== record.target.getAttribute('lang')))) {
                    schedule(record.target);
                } else if (contextAttributes.includes(record.attributeName)) {
                    schedule(record.target);
                }
            } else if (filterPanel) {
                schedule(filterPanel);
            } else {
                if (record.removedNodes.length && record.target.closest?.(commitHistoryControl)) {
                    // The surviving count can become eligible when its label loses a sibling.
                    schedule(record.target);
                } else {
                    for (const node of record.addedNodes) schedule(node);
                    if (record.removedNodes.length && timer === undefined) timer = setTimeout(flush, 0);
                }
            }
        }
    });
    const onNavigation = () => schedule(document.body);
    const onHeaderReady = () => {
        if (enabled) document.querySelectorAll(globalHeader).forEach(schedule);
    };

    function resetRendering() {
        clearTimeout(timer);
        clearTimeout(searchTimer);
        timer = undefined;
        searchTimer = undefined;
        queued.clear();
        cache.clear();
        restore();
    }

    function togglePageOriginal(event) {
        if (event.code !== 'KeyY' || !event.ctrlKey || !event.shiftKey ||
            event.altKey || event.metaKey || event.defaultPrevented ||
            event.repeat || event.isComposing || event.keyCode === 229) return;
        const editor = 'input,textarea,select,[role="textbox"],[role="searchbox"],[role="combobox"],[role="spinbutton"]';
        if (event.composedPath().some(target =>
            target instanceof Element && (target.isContentEditable || target.matches(editor)))) return;
        if (route !== location.pathname) readRoute();
        if (!page) return;

        event.preventDefault();
        showingOriginal = !showingOriginal;
        if (showingOriginal) resetRendering();
        else scan(document.body);
    }

    function setLocalization(next, nextMode = mode) {
        const selection = nextMode === 'professional' ? 'professional' : 'beginner';
        const modeChanged = mode !== selection;
        const nextTerms = globalThis.yoreadGitHubTerms;
        const termsChanged = terms !== nextTerms;
        terms = nextTerms;
        mode = selection;
        if (enabled === next) {
            if (enabled && (modeChanged || termsChanged)) scan(document.body, true);
            return;
        }
        enabled = next;
        if (!enabled) {
            observer.disconnect();
            removeEventListener('keydown', togglePageOriginal);
            removeEventListener('load', onHeaderReady);
            globalThis.navigation?.removeEventListener('currententrychange', onNavigation);
            removeEventListener('popstate', onNavigation);
            showingOriginal = false;
            resetRendering();
            return;
        }
        readRoute();
        globalThis.yoreadPage?.release?.(reservedForInterface);
        observer.observe(document.documentElement, {
            subtree: true, childList: true, characterData: true,
            attributeFilter: ['class', 'aria-label', 'placeholder', 'datetime', 'lang', ...contextAttributes],
        });
        if (document.readyState !== 'complete') addEventListener('load', onHeaderReady, { once: true });
        globalThis.navigation?.addEventListener('currententrychange', onNavigation);
        addEventListener('popstate', onNavigation);
        addEventListener('keydown', togglePageOriginal);
        scan(document.body);
    }

    globalThis.yoreadGitHub = { owns, excludes };
    chrome.runtime.onMessage.addListener((message, sender, respond) => {
        if (sender.id !== chrome.runtime.id || message?.type !== 'content.github') return;
        receivedUpdate = true;
        setLocalization(message.enabled === true, message.mode);
        respond({ ok: true });
    });

    async function initialize() {
        let settings;
        try {
            settings = await chrome.runtime.sendMessage({ type: 'github.mode.get' });
        } catch {
            // Older extension controllers use the default terminology.
        }
        if (!receivedUpdate) setLocalization(settings?.enabled !== false, settings?.mode);
    }
    void initialize();
})();
