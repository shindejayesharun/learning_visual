(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const SVG_TAGS = new Set([
    "svg", "rect", "path", "circle", "line", "ellipse", "polygon", "polyline",
    "text", "tspan", "g", "defs", "marker", "clipPath", "linearGradient", "stop"
  ]);
  const VOID_DIL_TAGS = new Set([
    "spacer", "divider", "slider", "input", "icon", "Chart", "LearningViz",
    "math", "Entity", "AsyncImage", "rect", "path", "circle", "line", "ellipse", "polygon",
    "polyline", "segmented-control", "select"
  ]);
  const SVG_ATTR_MAP = {
    textAnchor: "text-anchor",
    fontSize: "font-size",
    fontWeight: "font-weight",
    fontFamily: "font-family",
    fillOpacity: "fill-opacity",
    strokeOpacity: "stroke-opacity",
    strokeWidth: "stroke-width",
    strokeDasharray: "stroke-dasharray",
    strokeLinecap: "stroke-linecap",
    strokeLinejoin: "stroke-linejoin",
    markerEnd: "marker-end",
    markerStart: "marker-start",
    dominantBaseline: "dominant-baseline",
    alignmentBaseline: "alignment-baseline",
    clipPath: "clip-path",
    refX: "refX",
    refY: "refY",
    markerWidth: "markerWidth",
    markerHeight: "markerHeight",
    viewBox: "viewBox",
    preserveAspectRatio: "preserveAspectRatio"
  };

  const ICONS = {
    "arrow-down": '<path d="M12 5v14M19 12l-7 7-7-7"/>',
    "arrow-up": '<path d="M12 19V5M5 12l7-7 7 7"/>',
    "arrow-right": '<path d="M5 12h14M12 5l7 7-7 7"/>',
    "arrow-down-up": '<path d="m3 16 4 4 4-4M7 20V4M21 8l-4-4-4 4M17 4v16"/>',
    "chevron-left": '<path d="m15 18-6-6 6-6"/>',
    "chevron-right": '<path d="m9 18 6-6-6-6"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    "corner-down-right": '<polyline points="15 10 20 15 15 20"/><path d="M4 4v7a4 4 0 0 0 4 4h12"/>',
    "check": '<polyline points="20 6 9 17 4 12"/>',
    "check-circle": '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    "check-circle-filled": '<circle cx="12" cy="12" r="10" fill="currentColor" fill-opacity="0.15"/><polyline points="20 6 9 17 4 12"/>',
    "circle": '<circle cx="12" cy="12" r="9"/>',
    "minus-circle": '<circle cx="12" cy="12" r="10"/><line x1="8" y1="12" x2="16" y2="12"/>',
    "workflow": '<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>',
    "package": '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
    "package-open": '<path d="M12 22v-9"/><path d="M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z"/>',
    "package-plus": '<path d="M16 16h6M19 13v6"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/>',
    "repeat": '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    "factory": '<path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/>',
    "file-code": '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><path d="m10 13-2 2 2 2M14 17l2-2-2-2"/>',
    "file-json": '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/>',
    "activity": '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    "globe": '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
    "laptop": '<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/>',
    "puzzle": '<path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.501 2.501 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707 2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.23 8.77c.24-.24.581-.353.917-.303.515.077.877.528 1.073 1.01a2.5 2.5 0 1 0 3.259-3.259c-.482-.196-.933-.558-1.01-1.073-.05-.336.062-.676.303-.917l1.525-1.525A2.402 2.402 0 0 1 12 1.998c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29.493-.074.84-.504 1.02-.968a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02Z"/>',
    "fingerprint": '<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4M14 13.12c0 2.38 0 6.38-1 8.88M17.29 21.02c.12-.6.43-2.3.5-3.02M2 12a10 10 0 0 1 18-6M2 16h.01M21.8 16c.2-2 .131-5.354 0-6M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2M8.65 22c.21-.66.45-1.32.57-2M9 6.8a6 6 0 0 1 9 5.2v2"/>',
    "shapes": '<path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z"/><rect x="3" y="14" width="7" height="7" rx="1"/><circle cx="17.5" cy="17.5" r="3.5"/>',
    "box": '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
    "refresh-cw": '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    "link": '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    "blocks": '<rect width="7" height="7" x="14" y="3" rx="1"/><path d="M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3"/>',
    "arrow-left": '<path d="m12 19-7-7 7-7M19 12H5"/>',
    "shield": '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>',
    "undo": '<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>',
    "redo": '<path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"/>',
    "arrow-right-circle": '<circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 16l4-4-4-4"/>',
    "x-circle": '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
    "alert-triangle": '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',
    "search": '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    "database": '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    "cpu": '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
    "network": '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M12 12V8"/>',
    "shield-check": '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
    "shield-alert": '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="M12 8v4M12 16h.01"/>',
    "rotate-ccw": '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    "copy": '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    "hard-drive": '<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    "server": '<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/>',
    "file-text": '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/>',
    "files": '<path d="M15.5 2H8.6c-.4 0-.8.2-1.1.5-.3.3-.5.7-.5 1.1v12.8c0 .4.2.8.5 1.1.3.3.7.5 1.1.5h9.8c.4 0 .8-.2 1.1-.5.3-.3.5-.7.5-1.1V6.5L15.5 2z"/><path d="M3 7.6v12.8c0 .4.2.8.5 1.1.3.3.7.5 1.1.5h9.8"/>',
    "image": '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    "file-image": '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><circle cx="10" cy="13" r="2"/><path d="m20 17-1.09-1.09a2 2 0 0 0-2.82 0L10 22"/>',
    "bot": '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',
    "chart-no-axes-combined": '<path d="M12 16v5M16 14v7M20 10v11M22 3l-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15M4 18v3M8 14v7"/>',
    "building-2": '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/>',
    "lock": '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    "book-open": '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    "layers": '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    "cloud": '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    "zap": '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    "code": '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    "folder": '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/>',
    "brain-circuit": '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M9 13a4.5 4.5 0 0 0 3-4M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/>',
    "git-merge": '<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',
    "users": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    "container": '<path d="M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z"/>'
  };

  function iconSvg(name, size, color) {
    const px = size === "2xl" ? 26 : size === "xl" ? 22 : size === "lg" ? 18 : size === "xs" ? 13 : 15;
    const body = ICONS[name] || '<circle cx="12" cy="12" r="5"/>';
    const c = color === "secondary" ? "#64748b" : color === "success" ? "#16a34a" : color === "warning" ? "#d97706" : color === "danger" ? "#dc2626" : color === "primary" ? "#4f6ef7" : (color || "currentColor");
    return `<svg viewBox="0 0 24 24" width="${px}" height="${px}" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  // ---- Balanced Brace Scanner ----
  function scanRegex(src, start) {
    let i = start + 1, n = src.length, inClass = false;
    while (i < n) {
      const ch = src[i];
      if (ch === "\\") { i += 2; continue; }
      if (ch === "[") inClass = true;
      else if (ch === "]" && inClass) inClass = false;
      else if (ch === "/" && !inClass) {
        i++;
        while (i < n && /[gimsuvy]/.test(src[i])) i++;
        return i;
      } else if (ch === "\n") return -1;
      i++;
    }
    return -1;
  }
  function isRegexStart(src, pos) {
    let k = pos - 1;
    while (k >= 0 && /\s/.test(src[k])) k--;
    if (k < 0) return true;
    const prev = src[k];
    return "(=[,:;!&|?{}~^+-*%<>".includes(prev);
  }
  function scanBrace(src, start) {
    let depth = 0, i = start, n = src.length, str = null;
    while (i < n) {
      const ch = src[i];
      if (str) {
        if (ch === "\\") { i += 2; continue; }
        if (str === "`" && ch === "$" && src[i + 1] === "{") {
          const innerEnd = scanBrace(src, i + 1);
          if (innerEnd !== -1) { i = innerEnd; continue; }
        }
        if (ch === str) str = null;
      } else {
        if (ch === '"' || ch === "'" || ch === "`") str = ch;
        else if (ch === "/" && src[i + 1] !== "/" && src[i + 1] !== "*" && isRegexStart(src, i)) {
          const reEnd = scanRegex(src, i);
          if (reEnd !== -1) { i = reEnd; continue; }
        }
        else if (ch === "{") depth++;
        else if (ch === "}") {
          depth--;
          if (depth === 0) return i + 1;
        }
      }
      i++;
    }
    return -1;
  }

  // ---- DIL Parser ----
  function parseDIL(src) {
    let pos = 0;
    const n = src.length;

    function parseAttrs() {
      const attrs = [];
      while (pos < n) {
        while (pos < n && /\s/.test(src[pos])) pos++;
        if (pos >= n || src[pos] === ">" || (src[pos] === "/" && src[pos + 1] === ">")) break;
        const m = /^([a-zA-Z_:][a-zA-Z0-9_.:-]*)/.exec(src.slice(pos));
        if (!m) { pos++; continue; }
        const name = m[1];
        pos += name.length;
        while (pos < n && /[ \t]/.test(src[pos])) pos++;
        if (src[pos] === "=") {
          pos++;
          while (pos < n && /[ \t]/.test(src[pos])) pos++;
          const ch = src[pos];
          if (ch === '"' || ch === "'") {
            pos++;
            let val = "";
            while (pos < n && src[pos] !== ch) {
              if (src[pos] === "\\" && pos + 1 < n) { val += src[pos + 1]; pos += 2; }
              else { val += src[pos]; pos++; }
            }
            if (src[pos] === ch) pos++;
            attrs.push({ name, kind: "lit", val });
          } else if (ch === "{") {
            const end = scanBrace(src, pos);
            if (end !== -1) {
              const expr = src.slice(pos + 1, end - 1).trim();
              pos = end;
              attrs.push({ name, kind: "expr", val: expr });
            }
          } else {
            const um = /^([^\s/>]+)/.exec(src.slice(pos));
            if (um) {
              pos += um[1].length;
              const v = um[1] === "true" ? true : um[1] === "false" ? false : (!isNaN(Number(um[1])) ? Number(um[1]) : um[1]);
              attrs.push({ name, kind: "lit", val: v });
            }
          }
        } else {
          attrs.push({ name, kind: "lit", val: true });
        }
      }
      return attrs;
    }

    function parseNodes(stopPred) {
      const nodes = [];
      while (pos < n) {
        if (stopPred && stopPred()) break;
        if (src[pos] === "{") {
          const end = scanBrace(src, pos);
          if (end !== -1) {
            const inner = src.slice(pos + 1, end - 1);
            if (inner.startsWith("@body")) {
              pos = end;
              nodes.push({ type: "body", code: inner.slice(5).trim() });
              continue;
            }
            if (inner.startsWith("#if ")) {
              pos = end;
              const branches = [{ cond: inner.slice(4).trim(), children: [] }];
              while (pos < n) {
                const sub = parseNodes(() => {
                  if (src.startsWith("{/if}", pos)) return true;
                  if (src.startsWith("{:else", pos)) return true;
                  return false;
                });
                branches[branches.length - 1].children = sub;
                if (src.startsWith("{/if}", pos)) {
                  pos += 5;
                  break;
                } else if (src.startsWith("{:else", pos)) {
                  const eb = scanBrace(src, pos);
                  const eInner = src.slice(pos + 1, eb - 1).trim();
                  pos = eb;
                  if (eInner.startsWith(":else if ")) {
                    branches.push({ cond: eInner.slice(9).trim(), children: [] });
                  } else {
                    branches.push({ cond: "true", children: [] });
                  }
                } else {
                  break;
                }
              }
              nodes.push({ type: "if", branches });
              continue;
            }
            if (inner.startsWith("#each ")) {
              pos = end;
              const spec = inner.slice(6).trim();
              const asIdx = spec.lastIndexOf(" as ");
              let arrExpr = spec, itemVar = "item", idxVar = null;
              if (asIdx !== -1) {
                arrExpr = spec.slice(0, asIdx).trim();
                const vars = spec.slice(asIdx + 4).split(",").map(s => s.trim());
                itemVar = vars[0] || "item";
                idxVar = vars[1] || null;
              }
              const children = parseNodes(() => src.startsWith("{/each}", pos));
              if (src.startsWith("{/each}", pos)) pos += 7;
              nodes.push({ type: "each", arrExpr, itemVar, idxVar, children });
              continue;
            }
            pos = end;
            nodes.push({ type: "expr", expr: inner.trim() });
            continue;
          }
        }
        if (src[pos] === "<") {
          if (src[pos + 1] === "/") {
            if (stopPred) break;
          }
          const tm = /^<([a-zA-Z][a-zA-Z0-9_-]*)(?=[\s>/])/.exec(src.slice(pos));
          if (tm) {
            const tag = tm[1];
            pos += tm[0].length;
            const attrs = parseAttrs();
            let selfClose = false;
            if (src[pos] === "/" && src[pos + 1] === ">") {
              selfClose = true;
              pos += 2;
            } else if (src[pos] === ">") {
              pos++;
            }
            let children = [];
            if (!selfClose && !VOID_DIL_TAGS.has(tag)) {
              const closeStr = `</${tag}>`;
              children = parseNodes(() => {
                return /^<\/\s*[a-zA-Z0-9_-]+\s*>/.test(src.slice(pos)) && src.slice(pos).startsWith(`</${tag}`);
              });
              const cm = new RegExp(`^</${tag}\\s*>`).exec(src.slice(pos));
              if (cm) pos += cm[0].length;
            } else if (!selfClose && VOID_DIL_TAGS.has(tag)) {
              // check if there's an immediate closing tag like <math ...></math>
              const cm = new RegExp(`^\\s*</${tag}\\s*>`).exec(src.slice(pos));
              if (cm) pos += cm[0].length;
            }
            nodes.push({ type: "el", tag, attrs, children });
            continue;
          }
        }
        // text node up to next '{' or '<' that looks like tag/brace
        let start = pos;
        pos++;
        while (pos < n) {
          if (src[pos] === "{") break;
          if (src[pos] === "<" && /^<\/?[a-zA-Z]/.test(src.slice(pos))) break;
          pos++;
        }
        const txt = src.slice(start, pos);
        if (txt) nodes.push({ type: "text", val: txt });
      }
      return nodes;
    }

    return parseNodes(null);
  }

  // ---- Compile AST into JS function ----
  function compileAST(ast) {
    let fnBody = "const __roots = [];\n";
    function emitNodes(nodes, targetVar) {
      for (const nd of nodes) {
        if (nd.type === "body") {
          fnBody += nd.code + "\n";
        } else if (nd.type === "text") {
          if (nd.val.trim() === "" && !nd.val.includes("\n")) continue;
          fnBody += `${targetVar}.push(${JSON.stringify(nd.val)});\n`;
        } else if (nd.type === "expr") {
          fnBody += `${targetVar}.push({__expr: (${nd.expr})});\n`;
        } else if (nd.type === "if") {
          nd.branches.forEach((br, idx) => {
            fnBody += idx === 0 ? `if (${br.cond}) {\n` : (br.cond === "true" ? `else {\n` : `else if (${br.cond}) {\n`);
            emitNodes(br.children, targetVar);
            fnBody += `}\n`;
          });
        } else if (nd.type === "each") {
          const arrTmp = `__arr_${Math.random().toString(36).slice(2, 8)}`;
          const idxName = nd.idxVar || `__idx_${Math.random().toString(36).slice(2, 6)}`;
          fnBody += `const ${arrTmp} = (${nd.arrExpr}) || [];\n`;
          fnBody += `for (let ${idxName} = 0; ${idxName} < ${arrTmp}.length; ${idxName}++) {\n`;
          fnBody += `  const ${nd.itemVar} = ${arrTmp}[${idxName}];\n`;
          emitNodes(nd.children, targetVar);
          fnBody += `}\n`;
        } else if (nd.type === "el") {
          const propsPairs = nd.attrs.map(a => {
            const v = a.kind === "lit" ? JSON.stringify(a.val) : `(${a.val})`;
            return `${JSON.stringify(a.name)}: ${v}`;
          });
          const chVar = `__ch_${Math.random().toString(36).slice(2, 8)}`;
          fnBody += `{\n  const ${chVar} = [];\n`;
          emitNodes(nd.children, chVar);
          fnBody += `  ${targetVar}.push({__tag: ${JSON.stringify(nd.tag)}, props: {${propsPairs.join(", ")}}, children: ${chVar}});\n}\n`;
        }
      }
    }
    emitNodes(ast, "__roots");
    fnBody += "return __roots;\n";
    return new Function("DIL", "GenUI", fnBody);
  }

  // ---- Inline Markdown & Text Formatter ----
  function escHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function formatInlineMd(str) {
    let s = escHtml(str);
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, "$1<em>$2</em>");
    return s;
  }

  function renderMathText(tex, block) {
    const span = document.createElement(block ? "div" : "span");
    span.className = block ? "lv-math-block" : "lv-math-inline";
    span.dataset.tex = tex;
    applyMath(span);
    return span;
  }

  function prettyLatexFallback(tex) {
    let t = String(tex)
      .replace(/\\text\{([^}]*)\}/g, "$1")
      .replace(/\\operatorname\{([^}]*)\}/g, "$1")
      .replace(/\\mathbf\{([^}]*)\}/g, "<b>$1</b>")
      .replace(/\\hat\s*([a-zA-Z])/g, "$1\u0302")
      .replace(/\\vec\s*([a-zA-Z])/g, "$1\u20D7")
      .replace(/\\sqrt\{([^}]*)\}/g, "\u221A($1)")
      .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "($1)/($2)")
      .replace(/\\left\(/g, "(").replace(/\\right\)/g, ")")
      .replace(/\\left\[/g, "[").replace(/\\right\]/g, "]")
      .replace(/\\times/g, "\u00D7").replace(/\\cdot/g, "\u00B7")
      .replace(/\\approx/g, "\u2248").replace(/\\le/g, "\u2264").replace(/\\ge/g, "\u2265")
      .replace(/\\neq/g, "\u2260").replace(/\\in/g, "\u2208").replace(/\\mid/g, "|")
      .replace(/\\sum/g, "\u2211").replace(/\\prod/g, "\u220F").replace(/\\infty/g, "\u221E")
      .replace(/\\nabla/g, "\u2207").replace(/\\partial/g, "\u2202").replace(/\\ldots/g, "\u2026")
      .replace(/\\theta/g, "\u03B8").replace(/\\eta/g, "\u03B7").replace(/\\lambda/g, "\u03BB")
      .replace(/\\alpha/g, "\u03B1").replace(/\\beta/g, "\u03B2").replace(/\\sigma/g, "\u03C3")
      .replace(/\\mu/g, "\u03BC").replace(/\\ln/g, "ln").replace(/\\log/g, "log")
      .replace(/\\exp/g, "exp").replace(/\\|/g, "\u2016")
      .replace(/_\{([^}]*)\}/g, "<sub>$1</sub>").replace(/_([a-zA-Z0-9])/g, "<sub>$1</sub>")
      .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>").replace(/\^([a-zA-Z0-9])/g, "<sup>$1</sup>");
    return t;
  }

  function applyMath(el) {
    const tex = el.dataset.tex || "";
    const displayMode = el.classList.contains("lv-math-block");
    if (window.katex && typeof window.katex.render === "function") {
      try {
        window.katex.render(tex, el, { displayMode, throwOnError: false, strict: false });
        return;
      } catch (e) {}
    }
    el.innerHTML = `<span class="lv-math-fallback">${prettyLatexFallback(tex)}</span>`;
  }

  // ---- Built-in Chart SVG Renderer ----
  function renderChartNode(content) {
    const wrap = document.createElement("div");
    wrap.className = "dil-chart-card";
    if (!content || !Array.isArray(content.data) || !content.data.length) {
      wrap.textContent = "Chart data unavailable";
      return wrap;
    }
    const data = content.data;
    const xKey = content.xKey || "x";
    const series = Array.isArray(content.series) ? content.series : [];
    const palette = ["#4f6ef7", "#0d9488", "#d97706", "#7c3aed", "#dc2626"];
    const type = content.chartType || "line";
    if (type === "pie") {
      const nameKey = content.nameKey || "name";
      const valueKey = content.valueKey || "value";
      const total = data.reduce((s, d) => s + Math.max(0, Number(d[valueKey] || 0)), 0) || 1;
      const leg = document.createElement("div");
      leg.className = "dil-chart-legend";
      const svg = document.createElementNS(SVG_NS, "svg");
      svg.setAttribute("viewBox", "0 0 240 200");
      svg.setAttribute("width", "240");
      let angle = -Math.PI / 2;
      const cx = 120, cy = 100, r = 78;
      data.forEach((d, idx) => {
        const val = Math.max(0, Number(d[valueKey] || 0));
        const slice = (val / total) * Math.PI * 2;
        const col = palette[idx % palette.length];
        const x1 = cx + r * Math.cos(angle), y1 = cy + r * Math.sin(angle);
        const x2 = cx + r * Math.cos(angle + slice), y2 = cy + r * Math.sin(angle + slice);
        const large = slice > Math.PI ? 1 : 0;
        const p = document.createElementNS(SVG_NS, "path");
        p.setAttribute("d", `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`);
        p.setAttribute("fill", col); p.setAttribute("stroke", "#fff"); p.setAttribute("stroke-width", "1.5");
        const ttl = document.createElementNS(SVG_NS, "title");
        ttl.textContent = `${d[nameKey]}: ${val} (${((val/total)*100).toFixed(1)}%)`;
        p.appendChild(ttl);
        svg.appendChild(p);
        const item = document.createElement("span");
        item.className = "dil-chart-legend-item";
        item.innerHTML = `<span class="dil-chart-swatch" style="background:${col}"></span><span>${escHtml(d[nameKey])} (${val})</span>`;
        leg.appendChild(item);
        angle += slice;
      });
      wrap.appendChild(leg);
      wrap.appendChild(svg);
      return wrap;
    }

    // Legend
    const leg = document.createElement("div");
    leg.className = "dil-chart-legend";
    series.forEach((s, idx) => {
      const col = s.color || palette[idx % palette.length];
      const item = document.createElement("span");
      item.className = "dil-chart-legend-item";
      item.innerHTML = `<span class="dil-chart-swatch" style="background:${col}"></span><span>${escHtml(s.label || s.dataKey)}</span>`;
      leg.appendChild(item);
    });
    wrap.appendChild(leg);

    const W = 620, H = 220, PL = 48, PR = 18, PT = 14, PB = 34;
    const PW = W - PL - PR, PH = H - PT - PB;

    let vals = [];
    data.forEach(d => series.forEach(s => {
      const v = Number(d[s.dataKey]);
      if (!isNaN(v)) vals.push(v);
    }));
    let yMin = content.yAxisMin !== undefined ? Number(content.yAxisMin) : Math.min(0, ...vals);
    let yMax = content.yAxisMax !== undefined ? Number(content.yAxisMax) : Math.max(1, ...vals);
    if (yMax <= yMin) yMax = yMin + 1;

    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("width", "100%");

    // Y gridlines
    for (let g = 0; g <= 4; g++) {
      const frac = g / 4;
      const y = PT + PH * (1 - frac);
      const val = yMin + (yMax - yMin) * frac;
      const line = document.createElementNS(SVG_NS, "line");
      line.setAttribute("x1", PL); line.setAttribute("x2", W - PR);
      line.setAttribute("y1", y.toFixed(1)); line.setAttribute("y2", y.toFixed(1));
      line.setAttribute("stroke", "#e2e8f0");
      svg.appendChild(line);

      const lbl = document.createElementNS(SVG_NS, "text");
      lbl.setAttribute("x", PL - 6); lbl.setAttribute("y", (y + 4).toFixed(1));
      lbl.setAttribute("text-anchor", "end"); lbl.setAttribute("font-size", "10.5");
      lbl.setAttribute("fill", "#64748b");
      lbl.textContent = Number.isInteger(val) ? String(val) : val.toFixed(1);
      svg.appendChild(lbl);
    }

    const nPts = data.length;
    const stepX = nPts > 1 ? PW / (type === "bar" ? nPts : nPts - 1) : PW;

    // X labels
    const maxLabels = 10;
    const labelEvery = Math.max(1, Math.ceil(nPts / maxLabels));
    data.forEach((d, idx) => {
      if (idx % labelEvery !== 0 && idx !== nPts - 1) return;
      const cx = type === "bar" ? PL + (idx + 0.5) * (PW / nPts) : PL + (nPts === 1 ? PW / 2 : idx * stepX);
      const lbl = document.createElementNS(SVG_NS, "text");
      lbl.setAttribute("x", cx.toFixed(1)); lbl.setAttribute("y", H - 10);
      lbl.setAttribute("text-anchor", "middle"); lbl.setAttribute("font-size", "10.5");
      lbl.setAttribute("fill", "#64748b");
      lbl.textContent = String(d[xKey] ?? "");
      svg.appendChild(lbl);
    });

    if (type === "bar") {
      const groupW = (PW / nPts) * 0.74;
      const barW = Math.max(4, groupW / Math.max(1, series.length) - 2);
      series.forEach((s, sIdx) => {
        const col = s.color || palette[sIdx % palette.length];
        data.forEach((d, idx) => {
          const v = Number(d[s.dataKey] ?? 0);
          const frac = Math.max(0, Math.min(1, (v - yMin) / (yMax - yMin)));
          const bh = frac * PH;
          const x = PL + idx * (PW / nPts) + ((PW / nPts) - groupW) / 2 + sIdx * (barW + 2);
          const y = PT + PH - bh;
          const rect = document.createElementNS(SVG_NS, "rect");
          rect.setAttribute("x", x.toFixed(1)); rect.setAttribute("y", y.toFixed(1));
          rect.setAttribute("width", barW.toFixed(1)); rect.setAttribute("height", Math.max(1, bh).toFixed(1));
          rect.setAttribute("rx", "3"); rect.setAttribute("fill", col);
          const title = document.createElementNS(SVG_NS, "title");
          title.textContent = `${d[xKey]} · ${s.label || s.dataKey}: ${v}${s.valueSuffix || ""}`;
          rect.appendChild(title);
          svg.appendChild(rect);
        });
      });
    } else {
      series.forEach((s, sIdx) => {
        const col = s.color || palette[sIdx % palette.length];
        let pathD = "";
        data.forEach((d, idx) => {
          const v = Number(d[s.dataKey]);
          if (isNaN(v)) return;
          const cx = PL + (nPts === 1 ? PW / 2 : idx * stepX);
          const cy = PT + PH * (1 - (v - yMin) / (yMax - yMin));
          pathD += (pathD ? " L " : "M ") + cx.toFixed(1) + " " + cy.toFixed(1);
          const dot = document.createElementNS(SVG_NS, "circle");
          dot.setAttribute("cx", cx.toFixed(1)); dot.setAttribute("cy", cy.toFixed(1));
          dot.setAttribute("r", type === "scatter" ? "4.5" : "3.5");
          dot.setAttribute("fill", col);
          const title = document.createElementNS(SVG_NS, "title");
          title.textContent = `${d[xKey]} · ${s.label || s.dataKey}: ${v}${s.valueSuffix || ""}`;
          dot.appendChild(title);
          svg.appendChild(dot);
        });
        if (type !== "scatter" && pathD) {
          const path = document.createElementNS(SVG_NS, "path");
          path.setAttribute("d", pathD); path.setAttribute("fill", "none");
          path.setAttribute("stroke", col); path.setAttribute("stroke-width", "2.2");
          svg.insertBefore(path, svg.querySelector("circle"));
        }
      });
    }

    wrap.appendChild(svg);
    return wrap;
  }

  // ---- Built-in <LearningViz> Interactive Widgets ----
  function renderLearningViz(typeId, init) {
    const card = document.createElement("div");
    card.className = "dil-card";
    init = init || {};
    if (typeId === "VECTOR_COMPONENTS") {
      let mag = Number(init.magnitude ?? 5), ang = Number(init.angleDeg ?? 36.87);
      const draw = () => {
        const rad = (ang * Math.PI) / 180;
        const vx = mag * Math.cos(rad), vy = mag * Math.sin(rad);
        const sx = 40 + vx * 24, sy = 180 - vy * 24;
        card.innerHTML = `
          <div class="dil-title sz-md">Interactive Vector Components Visualizer</div>
          <div class="dil-row"><span class="dil-caption">Magnitude ||v|| = <strong>${mag.toFixed(1)}</strong></span><span class="dil-spacer"></span><span class="dil-caption">Angle = <strong>${ang.toFixed(0)}°</strong></span></div>
          <input class="dil-slider" type="range" min="1" max="6" step="0.5" value="${mag}" data-k="mag">
          <input class="dil-slider" type="range" min="0" max="90" step="1" value="${ang}" data-k="ang">
          <div class="dil-svg-wrap"><svg viewBox="0 0 260 210" width="260">
            <line x1="40" y1="20" x2="40" y2="180" stroke="#cbd5e1"/><line x1="40" y1="180" x2="230" y2="180" stroke="#cbd5e1"/>
            <line x1="40" y1="180" x2="${sx.toFixed(1)}" y2="180" stroke="#0d9488" stroke-width="2.2" stroke-dasharray="4 3"/>
            <line x1="${sx.toFixed(1)}" y1="180" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="#d97706" stroke-width="2.2" stroke-dasharray="4 3"/>
            <line x1="40" y1="180" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="#4f6ef7" stroke-width="3"/>
            <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="4.5" fill="#4f6ef7"/>
            <text x="${((40+sx)/2).toFixed(1)}" y="196" text-anchor="middle" font-size="11" fill="#0d9488">x = ${vx.toFixed(2)}</text>
            <text x="${(sx+8).toFixed(1)}" y="${((180+sy)/2).toFixed(1)}" font-size="11" fill="#d97706">y = ${vy.toFixed(2)}</text>
          </svg></div>
          <div class="dil-caption">v = (${vx.toFixed(2)}, ${vy.toFixed(2)}) · √(x² + y²) = ${Math.hypot(vx, vy).toFixed(2)}</div>`;
        card.querySelector('[data-k="mag"]').oninput = e => { mag = Number(e.target.value); draw(); };
        card.querySelector('[data-k="ang"]').oninput = e => { ang = Number(e.target.value); draw(); };
      };
      draw();
    } else if (typeId === "VECTOR_DOT_PRODUCT") {
      let a1 = 3, a2 = 4, b1 = 4, b2 = 1;
      const draw = () => {
        const dot = a1 * b1 + a2 * b2;
        const cos = dot / (Math.hypot(a1, a2) * Math.hypot(b1, b2) || 1);
        card.innerHTML = `
          <div class="dil-title sz-md">Interactive Vector Dot Product Explorer</div>
          <div class="dil-grid" style="grid-template-columns:1fr 1fr">
            <div><label class="dil-label">Vector A: (${a1}, ${a2})</label><input class="dil-slider" type="range" min="1" max="5" value="${a1}" data-k="a1"><input class="dil-slider" type="range" min="0" max="5" value="${a2}" data-k="a2"></div>
            <div><label class="dil-label">Vector B: (${b1}, ${b2})</label><input class="dil-slider" type="range" min="1" max="5" value="${b1}" data-k="b1"><input class="dil-slider" type="range" min="0" max="5" value="${b2}" data-k="b2"></div>
          </div>
          <div class="dil-row"><div><div class="dil-caption">Dot product A·B</div><div class="dil-title sz-xl">${dot}</div></div><span class="dil-spacer"></span><div><div class="dil-caption">Cosine similarity</div><div class="dil-title sz-xl">${cos.toFixed(3)}</div></div></div>`;
        card.querySelectorAll("input").forEach(inp => inp.oninput = e => {
          if (e.target.dataset.k === "a1") a1 = Number(e.target.value);
          if (e.target.dataset.k === "a2") a2 = Number(e.target.value);
          if (e.target.dataset.k === "b1") b1 = Number(e.target.value);
          if (e.target.dataset.k === "b2") b2 = Number(e.target.value);
          draw();
        });
      };
      draw();
    } else if (typeId === "STANDARD_SCORE_Z") {
      let x = Number(init.x ?? 1.2), mu = Number(init.mu ?? 0), sigma = Number(init.sigma ?? 1);
      const draw = () => {
        const z = (x - mu) / Math.max(0.1, sigma);
        card.innerHTML = `
          <div class="dil-title sz-md">Z-Score Normalization Explorer</div>
          <div class="dil-caption">Score x = ${x.toFixed(2)} · Mean μ = ${mu.toFixed(2)} · Std Dev σ = ${sigma.toFixed(2)}</div>
          <input class="dil-slider" type="range" min="-3" max="3" step="0.1" value="${x}" data-k="x">
          <div class="dil-title sz-xl">z = (x - μ) / σ = ${z.toFixed(2)}</div>`;
        card.querySelector('[data-k="x"]').oninput = e => { x = Number(e.target.value); draw(); };
      };
      draw();
    } else {
      let th = Number(init.threshold ?? 0.8);
      const docs = [{n:"Exact policy match", s:0.91, rel:true},{n:"Related guideline", s:0.82, rel:true},{n:"Tangential FAQ", s:0.74, rel:false},{n:"Off-topic notice", s:0.55, rel:false}];
      const draw = () => {
        const kept = docs.filter(d => d.s >= th);
        const tp = kept.filter(d => d.rel).length;
        const prec = kept.length ? tp / kept.length : 1;
        const rec = tp / 2;
        card.innerHTML = `
          <div class="dil-title sz-md">Similarity Threshold Precision / Recall Explorer</div>
          <div class="dil-caption">Threshold τ = <strong>${th.toFixed(2)}</strong> · Kept ${kept.length}/4 docs · Precision ${(prec*100).toFixed(0)}% · Recall ${(rec*100).toFixed(0)}%</div>
          <input class="dil-slider" type="range" min="0.5" max="0.95" step="0.02" value="${th}" data-k="th">`;
        card.querySelector('[data-k="th"]').oninput = e => { th = Number(e.target.value); draw(); };
      };
      draw();
    }
    return card;
  }

  // ---- Build Real DOM from Virtual Tree ----
  function resolveColor(c) {
    if (!c) return "";
    if (c === "surface") return "#ffffff";
    if (c === "surface-secondary") return "#f8fafc";
    if (c === "surface-tertiary") return "#e2e8f0";
    if (c === "secondary") return "#64748b";
    return c;
  }

  function toDomNode(vnode, inSvg, inst) {
    if (vnode === null || vnode === undefined || vnode === false) return null;
    if (typeof vnode === "string" || typeof vnode === "number") {
      const s = String(vnode);
      if (inSvg) return document.createTextNode(s);
      const span = document.createElement("span");
      span.innerHTML = formatInlineMd(s);
      return span;
    }
    if (vnode && typeof vnode === "object" && "__expr" in vnode) {
      const val = vnode.__expr;
      if (val === null || val === undefined || val === false) return null;
      if (inSvg) return document.createTextNode(String(val));
      return document.createTextNode(String(val));
    }
    if (!vnode || !vnode.__tag) return null;

    const tag = vnode.__tag;
    const p = vnode.props || {};
    const children = vnode.children || [];

    // SVG elements
    if (tag === "svg" || inSvg) {
      const el = document.createElementNS(SVG_NS, tag);
      for (const [k, val] of Object.entries(p)) {
        if (val === undefined || val === null || val === false) continue;
        const attrName = SVG_ATTR_MAP[k] || k;
        el.setAttribute(attrName, String(val));
      }
      children.forEach(ch => {
        const d = toDomNode(ch, true, inst);
        if (d) el.appendChild(d);
      });
      if (tag === "svg") {
        const wrap = document.createElement("div");
        wrap.className = "dil-svg-wrap";
        wrap.appendChild(el);
        return wrap;
      }
      return el;
    }

    const appendChildren = (parent) => {
      // Detect inline markdown paragraphs/lists inside containers like <box> or <card>
      children.forEach(ch => {
        if (typeof ch === "string" && /\n\s*-\s+/.test(ch)) {
          const blocks = ch.split(/\n{2,}/);
          blocks.forEach(b => {
            const trimmed = b.trim();
            if (!trimmed) return;
            if (/^- /m.test(trimmed)) {
              const ul = document.createElement("ul");
              ul.style.margin = "4px 0";
              ul.style.paddingLeft = "1.4em";
              trimmed.split("\n").forEach(line => {
                const li = document.createElement("li");
                li.innerHTML = formatInlineMd(line.replace(/^\s*-\s+/, ""));
                ul.appendChild(li);
              });
              parent.appendChild(ul);
            } else {
              const div = document.createElement("div");
              div.innerHTML = formatInlineMd(trimmed);
              parent.appendChild(div);
            }
          });
        } else {
          const d = toDomNode(ch, false, inst);
          if (d) parent.appendChild(d);
        }
      });
    };

    if (tag === "card") {
      const el = document.createElement("div");
      el.className = "dil-card";
      if (p.gap) el.style.gap = `${Number(p.gap) * 4}px`;
      appendChildren(el);
      return el;
    }
    if (tag === "grid") {
      const el = document.createElement("div");
      el.className = "dil-grid";
      const cols = Number(p.columns || 2);
      el.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
      if (p.gap) el.style.gap = `${Number(p.gap) * 4}px`;
      appendChildren(el);
      return el;
    }
    if (tag === "grid-item") {
      const el = document.createElement("div");
      el.className = "dil-grid-item";
      appendChildren(el);
      return el;
    }
    if (tag === "box" || tag === "col") {
      const el = document.createElement("div");
      el.className = "dil-box" + (p.border ? " is-border" : "");
      if (p.gap !== undefined) el.style.gap = `${Number(p.gap) * 4}px`;
      if (p.padding !== undefined) el.style.padding = `${Number(p.padding) * 4}px`;
      if (p.flex !== undefined) el.style.flex = String(p.flex);
      if (p.width !== undefined) el.style.width = typeof p.width === "number" ? `${p.width}px` : String(p.width);
      if (p.height !== undefined) el.style.height = typeof p.height === "number" ? `${p.height}px` : String(p.height);
      if (p.size !== undefined) { el.style.width = String(p.size); el.style.height = String(p.size); }
      if (p.background) el.style.background = resolveColor(p.background);
      if (p.radius === "full") el.style.borderRadius = "999px";
      else if (p.radius === "lg") el.style.borderRadius = "14px";
      else if (p.radius === "md") el.style.borderRadius = "10px";
      else if (p.radius === "sm") el.style.borderRadius = "6px";
      if (p.border && typeof p.border === "object") {
        el.style.border = `${p.border.size || 1}px solid ${p.border.color || "#e5e9f1"}`;
      }
      if (p.align) el.style.alignItems = p.align;
      if (p.justify) el.style.justifyContent = p.justify;
      if (p.height && !children.length) el.style.display = "block";
      appendChildren(el);
      return el;
    }
    if (tag === "row") {
      const el = document.createElement("div");
      el.className = "dil-row";
      if (p.align === "start") el.style.alignItems = "flex-start";
      else if (p.align === "center") el.style.alignItems = "center";
      if (p.gap !== undefined) el.style.gap = `${Number(p.gap) * 4}px`;
      appendChildren(el);
      return el;
    }
    if (tag === "spacer") {
      const el = document.createElement("span");
      el.className = "dil-spacer";
      return el;
    }
    if (tag === "divider") {
      return document.createElement("hr");
    }
    if (tag === "title") {
      const el = document.createElement("div");
      el.className = `dil-title sz-${p.size || "lg"}${p.tabularNums ? " dil-tabular" : ""}`;
      appendChildren(el);
      return el;
    }
    if (tag === "caption") {
      const el = document.createElement("div");
      el.className = "dil-caption";
      appendChildren(el);
      return el;
    }
    if (tag === "text") {
      const el = document.createElement("span");
      let cls = "dil-text";
      if (p.size) cls += ` sz-${p.size}`;
      if (p.color) cls += ` c-${p.color}`;
      if (p.weight) cls += ` w-${p.weight}`;
      if (p.tabularNums) cls += " dil-tabular";
      el.className = cls;
      if (p.preserveWhitespace) {
        el.style.whiteSpace = "pre-wrap";
        el.style.fontFamily = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
        el.style.display = "block";
      }
      appendChildren(el);
      return el;
    }
    if (tag === "label") {
      const el = document.createElement("label");
      el.className = "dil-label";
      appendChildren(el);
      return el;
    }
    if (tag === "badge") {
      const el = document.createElement("span");
      el.className = `dil-badge${p.color ? " c-" + p.color : ""}`;
      appendChildren(el);
      return el;
    }
    if (tag === "icon") {
      const el = document.createElement("span");
      el.className = "dil-icon";
      el.innerHTML = iconSvg(p.name, p.size, p.color);
      return el;
    }
    if (tag === "slider") {
      const inp = document.createElement("input");
      inp.type = "range";
      inp.className = "dil-slider";
      inp.min = p.min !== undefined ? String(p.min) : "0";
      inp.max = p.max !== undefined ? String(p.max) : "100";
      inp.step = p.step !== undefined ? String(p.step) : "1";
      inp.value = p.value !== undefined ? String(p.value) : "0";
      inp._dilOnInput = typeof p.onChange === "function" ? (e => p.onChange(Number(e.target.value))) : null;
      inp.addEventListener("input", e => { if (inp._dilOnInput) inp._dilOnInput(e); });
      return inp;
    }
    if (tag === "checkbox") {
      const lbl = document.createElement("label");
      lbl.className = "dil-checkbox";
      const inp = document.createElement("input");
      inp.type = "checkbox";
      inp.checked = Boolean(p.checked);
      inp._dilOnChange = typeof p.onChange === "function" ? (e => p.onChange(e.target.checked)) : null;
      inp.addEventListener("change", e => { if (inp._dilOnChange) inp._dilOnChange(e); });
      lbl.appendChild(inp);
      const body = document.createElement("span");
      appendChildren(body);
      lbl.appendChild(body);
      return lbl;
    }
    if (tag === "radio-group") {
      const grp = document.createElement("div");
      grp.className = `dil-radio-group${p.direction === "col" ? " dir-col" : ""}`;
      const rName = "rg_" + (inst ? inst.uid : Math.random().toString(36).slice(2, 8));
      children.forEach((ch, rIdx) => {
        if (!ch || ch.__tag !== "radio") return;
        const rp = ch.props || {};
        const lbl = document.createElement("label");
        const isChecked = String(p.value) === String(rp.value);
        lbl.className = "dil-radio" + (isChecked ? " checked" : "");
        const inp = document.createElement("input");
        inp.type = "radio";
        inp.name = rName + "_" + (p.direction || "r");
        inp.checked = isChecked;
        inp._dilOnChange = typeof p.onChange === "function" ? (() => p.onChange(rp.value)) : null;
        inp.addEventListener("change", e => { if (inp._dilOnChange) inp._dilOnChange(e); });
        lbl.appendChild(inp);
        const span = document.createElement("span");
        (ch.children || []).forEach(c => {
          const d = toDomNode(c, false, inst);
          if (d) span.appendChild(d);
        });
        lbl.appendChild(span);
        grp.appendChild(lbl);
      });
      return grp;
    }
    if (tag === "segmented-control") {
      const wrap = document.createElement("div");
      wrap.className = "dil-seg";
      (p.options || []).forEach(opt => {
        const val = typeof opt === "object" ? opt.value : opt;
        const label = typeof opt === "object" ? opt.label : opt;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = String(p.value) === String(val) ? "active" : "";
        btn.textContent = String(label);
        btn._dilOnClick = typeof p.onChange === "function" ? (() => p.onChange(val)) : null;
        btn.addEventListener("click", e => { if (btn._dilOnClick) btn._dilOnClick(e); });
        wrap.appendChild(btn);
      });
      return wrap;
    }
    if (tag === "select") {
      const sel = document.createElement("select");
      sel.className = "dil-select";
      (p.options || []).forEach(opt => {
        const val = typeof opt === "object" ? opt.value : opt;
        const label = typeof opt === "object" ? opt.label : opt;
        const op = document.createElement("option");
        op.value = String(val);
        op.textContent = String(label);
        if (String(p.value) === String(val)) op.selected = true;
        sel.appendChild(op);
      });
      sel._dilOnChange = typeof p.onChange === "function" ? (e => p.onChange(e.target.value)) : null;
      sel.addEventListener("change", e => { if (sel._dilOnChange) sel._dilOnChange(e); });
      return sel;
    }
    if (tag === "input") {
      const inp = document.createElement("input");
      inp.className = "dil-input";
      inp.type = p.inputType || p.type || "text";
      if (p.placeholder) inp.placeholder = String(p.placeholder);
      inp.value = p.value !== undefined ? String(p.value) : "";
      inp._dilOnInput = typeof p.onChange === "function" ? (e => p.onChange(e.target.value)) : null;
      inp.addEventListener("input", e => { if (inp._dilOnInput) inp._dilOnInput(e); });
      return inp;
    }
    if (tag === "textarea") {
      const ta = document.createElement("textarea");
      ta.className = "dil-textarea";
      ta.rows = p.rows || 3;
      ta.value = p.value !== undefined ? String(p.value) : "";
      ta._dilOnInput = typeof p.onChange === "function" ? (e => p.onChange(e.target.value)) : null;
      ta.addEventListener("input", e => { if (ta._dilOnInput) ta._dilOnInput(e); });
      return ta;
    }
    if (tag === "button") {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dil-btn" + (p.variant === "outline" ? " outline" : "") + (p.block ? " block" : "") + (p.size === "sm" ? " sm" : "");
      if (p.disabled) btn.disabled = true;
      btn._dilOnClick = typeof p.onClick === "function" ? p.onClick : null;
      btn.addEventListener("click", e => { if (btn._dilOnClick) btn._dilOnClick(e); });
      appendChildren(btn);
      return btn;
    }
    if (tag === "pressable") {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dil-pressable";
      if (p.background) btn.style.background = resolveColor(p.background);
      if (p.border && typeof p.border === "object") {
        btn.style.border = `${p.border.size || 1}px solid ${p.border.color || "#e2e8f0"}`;
      }
      btn._dilOnClick = typeof p.onClick === "function" ? p.onClick : null;
      btn.addEventListener("click", e => { if (btn._dilOnClick) btn._dilOnClick(e); });
      appendChildren(btn);
      return btn;
    }
    if (tag === "list") {
      const el = document.createElement("div");
      el.className = "dil-list";
      let idx = 0;
      children.forEach(ch => {
        if (!ch || ch.__tag !== "list-item") return;
        idx++;
        const row = document.createElement("div");
        row.className = "dil-list-item";
        const marker = document.createElement("span");
        marker.className = "dil-list-marker";
        marker.textContent = p.marker === "number" ? String(idx) : "•";
        row.appendChild(marker);
        const content = document.createElement("div");
        content.style.flex = "1";
        (ch.children || []).forEach(c => {
          const d = toDomNode(c, false, inst);
          if (d) content.appendChild(d);
        });
        row.appendChild(content);
        el.appendChild(row);
      });
      return el;
    }
    if (tag === "table") {
      const wrap = document.createElement("div");
      wrap.className = "lv-table-wrap";
      const tbl = document.createElement("table");
      tbl.className = "dil-table";
      appendChildren(tbl);
      wrap.appendChild(tbl);
      return wrap;
    }
    if (tag === "table-row") {
      const tr = document.createElement("tr");
      appendChildren(tr);
      return tr;
    }
    if (tag === "table-cell") {
      const td = document.createElement("td");
      if (p.align === "end") td.className = "align-end";
      appendChildren(td);
      return td;
    }
    if (tag === "Chart") {
      return renderChartNode(p.content);
    }
    if (tag === "LearningViz") {
      return renderLearningViz(p.type_id, p.initial_values);
    }
    if (tag === "math") {
      return renderMathText(p.value || "", Boolean(p.block));
    }
    if (tag === "AsyncImage") {
      const el = document.createElement("div");
      el.className = "dil-caption";
      el.style.cssText = "padding:8px 10px;border:1px dashed #cbd5e1;border-radius:8px;background:#f8fafc;max-width:" + (p.maxWidth || "220px");
      el.textContent = "Visual concept: " + (p.query || "diagram");
      return el;
    }
    if (tag === "Entity") {
      const span = document.createElement("span");
      span.className = "dil-entity";
      span.textContent = p.value || "";
      if (p.category) span.title = String(p.category);
      return span;
    }
    if (tag === "a") {
      const el = document.createElement("a");
      if (p.href) el.href = String(p.href);
      if (p.class) el.className = String(p.class);
      appendChildren(el);
      return el;
    }
    if (tag === "popover") {
      const wrap = document.createElement("div");
      wrap.className = "dil-box";
      const trigNode = children.find(c => c && c.__tag === "popover-trigger");
      const contNode = children.find(c => c && c.__tag === "popover-content");
      const trigWrap = document.createElement("div");
      const contWrap = document.createElement("div");
      contWrap.style.display = "none";
      contWrap.style.marginTop = "8px";
      contWrap.style.padding = "10px 12px";
      contWrap.style.borderRadius = "10px";
      contWrap.style.background = "var(--surface)";
      contWrap.style.border = "1px solid var(--line)";
      if (trigNode) (trigNode.children || []).forEach(c => { const d = toDomNode(c, false, inst); if (d) trigWrap.appendChild(d); });
      if (contNode) (contNode.children || []).forEach(c => { const d = toDomNode(c, false, inst); if (d) contWrap.appendChild(d); });
      trigWrap.addEventListener("click", () => {
        contWrap.style.display = contWrap.style.display === "none" ? "block" : "none";
      });
      wrap.appendChild(trigWrap);
      wrap.appendChild(contWrap);
      return wrap;
    }
    if (tag === "WritingBlock") {
      const el = document.createElement("div");
      el.className = "dil-writing-block";
      el.innerHTML = `<div class="dil-writing-label">Reference Answer / Narrative</div>`;
      const body = document.createElement("div");
      appendChildren(body);
      el.appendChild(body);
      return el;
    }

    const fallback = document.createElement("div");
    appendChildren(fallback);
    return fallback;
  }

  // ---- In-place DOM Morphing so sliders/inputs keep pointer capture & focus ----
  function morphNode(oldNode, newNode) {
    if (oldNode.nodeType === 3 && newNode.nodeType === 3) {
      if (oldNode.nodeValue !== newNode.nodeValue) oldNode.nodeValue = newNode.nodeValue;
      return;
    }
    if (oldNode.nodeType !== 1 || newNode.nodeType !== 1 ||
        oldNode.tagName !== newNode.tagName ||
        oldNode.namespaceURI !== newNode.namespaceURI) {
      oldNode.replaceWith(newNode);
      return;
    }
    // Never morph inside rendered KaTeX or custom LearningViz widgets if unchanged
    if (oldNode.classList && (oldNode.classList.contains("lv-math-block") || oldNode.classList.contains("lv-math-inline"))) {
      if (oldNode.dataset.tex === newNode.dataset.tex) return;
      oldNode.replaceWith(newNode);
      return;
    }
    // Sync attributes
    const oldAttrs = oldNode.attributes;
    const newAttrs = newNode.attributes;
    for (let i = oldAttrs.length - 1; i >= 0; i--) {
      const a = oldAttrs[i].name;
      if (!newNode.hasAttribute(a)) oldNode.removeAttribute(a);
    }
    for (let i = 0; i < newAttrs.length; i++) {
      const a = newAttrs[i].name, v = newAttrs[i].value;
      if (a === "value" && (oldNode.tagName === "INPUT" || oldNode.tagName === "TEXTAREA" || oldNode.tagName === "SELECT")) continue;
      if (oldNode.getAttribute(a) !== v) oldNode.setAttribute(a, v);
    }
    // Sync interactive properties & handlers
    if ("_dilOnInput" in newNode) oldNode._dilOnInput = newNode._dilOnInput;
    if ("_dilOnChange" in newNode) oldNode._dilOnChange = newNode._dilOnChange;
    if ("_dilOnClick" in newNode) oldNode._dilOnClick = newNode._dilOnClick;
    if (oldNode.tagName === "INPUT") {
      if (oldNode.type === "checkbox" || oldNode.type === "radio") {
        if (oldNode.checked !== newNode.checked) oldNode.checked = newNode.checked;
      } else if (document.activeElement !== oldNode && oldNode.value !== newNode.value) {
        oldNode.value = newNode.value;
      }
      if (oldNode.disabled !== newNode.disabled) oldNode.disabled = newNode.disabled;
    } else if (oldNode.tagName === "TEXTAREA") {
      if (document.activeElement !== oldNode && oldNode.value !== newNode.value) {
        oldNode.value = newNode.value;
      }
    } else if (oldNode.tagName === "SELECT") {
      if (oldNode.value !== newNode.value) oldNode.value = newNode.value;
    } else if (oldNode.tagName === "BUTTON") {
      if (oldNode.disabled !== newNode.disabled) oldNode.disabled = newNode.disabled;
    }
    morphChildren(oldNode, newNode);
  }

  function morphChildren(oldParent, newParent) {
    const oldCh = Array.from(oldParent.childNodes);
    const newCh = Array.from(newParent.childNodes);
    const maxLen = Math.max(oldCh.length, newCh.length);
    for (let i = 0; i < maxLen; i++) {
      if (i >= newCh.length) {
        oldParent.removeChild(oldCh[i]);
      } else if (i >= oldCh.length) {
        oldParent.appendChild(newCh[i]);
      } else {
        morphNode(oldCh[i], newCh[i]);
      }
    }
  }

  let dilUidCounter = 0;
  function mountDILHost(host) {
    const srcEl = host.querySelector("script.lv-dil-src");
    if (!srcEl) return;
    const raw = srcEl.textContent || "";
    const ast = parseDIL(raw);
    const compiled = compileAST(ast);

    const states = [];
    let hookIdx = 0;
    const inst = { uid: "d" + (++dilUidCounter) };
    const mounted = document.createElement("div");
    host.innerHTML = "";
    host.appendChild(mounted);

    const GenUI = {
      copy: (txt) => {
        if (typeof navigator !== "undefined" && navigator.clipboard) {
          navigator.clipboard.writeText(String(txt || "")).catch(() => {});
        }
      },
      issueNewTurn: () => {}
    };

    const DIL = {
      useState: (initVal) => {
        const idx = hookIdx++;
        if (states.length <= idx) {
          states[idx] = typeof initVal === "function" ? initVal() : initVal;
        }
        const setState = (next) => {
          const val = typeof next === "function" ? next(states[idx]) : next;
          if (val !== states[idx]) {
            states[idx] = val;
            render();
          }
        };
        return [states[idx], setState];
      },
      useMemo: (fn) => fn()
    };

    function render() {
      hookIdx = 0;
      const vnodes = compiled(DIL, GenUI);
      const nextContainer = document.createElement("div");
      vnodes.forEach(v => {
        const dom = toDomNode(v, false, inst);
        if (dom) nextContainer.appendChild(dom);
      });
      if (!mounted.firstChild) {
        while (nextContainer.firstChild) mounted.appendChild(nextContainer.firstChild);
      } else {
        morphChildren(mounted, nextContainer);
      }
    }

    render();
  }

  // Export for Node.js verification if running outside browser
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { parseDIL, compileAST };
    return;
  }

  // ---- Browser Initialization ----
  document.addEventListener("DOMContentLoaded", function () {
    // 1. Render all math spans/blocks outside DIL first
    document.querySelectorAll(".lv-math-block, .lv-math-inline").forEach(applyMath);

    // 2. Mount all DIL interactive blocks
    document.querySelectorAll(".lv-dil-host").forEach(host => {
      try {
        mountDILHost(host);
      } catch (err) {
        console.error("DIL render error:", err);
      }
    });

    // 3. Copy buttons on code blocks
    document.querySelectorAll(".lv-copy-btn").forEach(btn => {
      btn.addEventListener("click", function () {
        const wrap = btn.closest(".lv-code-wrap");
        const code = wrap ? wrap.querySelector("pre") : null;
        if (!code || !navigator.clipboard) return;
        navigator.clipboard.writeText(code.innerText).then(() => {
          const orig = btn.textContent;
          btn.textContent = "Copied!";
          setTimeout(() => { btn.textContent = orig; }, 1400);
        }).catch(() => {});
      });
    });

    // 4. Mobile TOC drawer & TOC filter
    const tocSidebar = document.getElementById("lv-toc-sidebar");
    const tocToggle = document.getElementById("lv-toc-toggle");
    const tocClose = document.getElementById("lv-toc-close");
    if (tocToggle && tocSidebar) {
      tocToggle.addEventListener("click", () => tocSidebar.classList.toggle("open"));
    }
    if (tocClose && tocSidebar) {
      tocClose.addEventListener("click", () => tocSidebar.classList.remove("open"));
    }
    const tocFilter = document.getElementById("lv-toc-filter");
    if (tocFilter && tocSidebar) {
      const links = Array.from(tocSidebar.querySelectorAll(".lv-toc-list a"));
      tocFilter.addEventListener("input", () => {
        const q = tocFilter.value.trim().toLowerCase();
        links.forEach(a => {
          a.style.display = !q || a.textContent.toLowerCase().includes(q) ? "block" : "none";
        });
      });
      links.forEach(a => a.addEventListener("click", () => tocSidebar.classList.remove("open")));
    }

    // 5. Module selector jump
    const modSelect = document.getElementById("lv-module-select");
    if (modSelect) {
      modSelect.addEventListener("change", () => {
        if (modSelect.value) window.location.href = modSelect.value;
      });
    }

    // 6. Save last-opened lesson in localStorage for rag.html resume bar
    const slug = document.body.dataset.slug;
    const title = document.body.dataset.title;
    if (slug && title) {
      try {
        localStorage.setItem("lv_advpy_last", JSON.stringify({
          href: "advanced_python/" + slug + ".html" + (window.location.hash || ""),
          title: title
        }));
      } catch (e) {}
    }

    // 7. Mark module complete button
    const doneBtn = document.getElementById("lv-mark-done");
    if (doneBtn && slug) {
      const key = "lv_advpy_done";
      const loadDone = () => {
        try { return new Set(JSON.parse(localStorage.getItem(key) || "[]")); } catch (e) { return new Set(); }
      };
      const syncBtn = () => {
        const s = loadDone();
        const isDone = s.has(slug);
        doneBtn.classList.toggle("lv-btn-done", isDone);
        doneBtn.textContent = isDone ? "✓ Completed" : "Mark complete";
      };
      doneBtn.addEventListener("click", () => {
        const s = loadDone();
        if (s.has(slug)) s.delete(slug); else s.add(slug);
        try { localStorage.setItem(key, JSON.stringify(Array.from(s))); } catch (e) {}
        syncBtn();
      });
      syncBtn();
    }
  });
})();
