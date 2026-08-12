(function () {
  "use strict";

  /* ============================================================
     Small base64 logo mark used as the subtle watermark stamped
     on the bottom-left corner of every generated worksheet page.
     ============================================================ */
  var LOGO_BASE64 = "data:image/png;base64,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";

  /* ============================================================
     DOM references
     ============================================================ */
  var questionCountEl = document.getElementById("questionCount");
  var fromTableEl = document.getElementById("fromTable");
  var fromMultEl = document.getElementById("fromMult");
  var toTableEl = document.getElementById("toTable");
  var toMultEl = document.getElementById("toMult");
  var rangeErrorEl = document.getElementById("rangeError");
  var previewTextEl = document.getElementById("previewText");
  var generateBtn = document.getElementById("generateBtn");
  var resultPanel = document.getElementById("resultPanel");
  var resultMetaEl = document.getElementById("resultMeta");
  var openPdfBtn = document.getElementById("openPdfBtn");
  var downloadPdfBtn = document.getElementById("downloadPdfBtn");
  var installHint = document.getElementById("installHint");
  var dismissInstall = document.getElementById("dismissInstall");

  var lastPdfBlob = null;
  var lastPdfUrl = null;

  /* ============================================================
     jsPDF is loaded lazily (on first Generate click) instead of via
     a blocking <script> tag. This means a slow or blocked CDN can
     never prevent the rest of the page - dropdowns, live preview,
     validation - from working immediately on load.
     ============================================================ */
  var jsPDFLoadPromise = null;
  function loadJsPDF() {
    if (window.jspdf && window.jspdf.jsPDF) return Promise.resolve();
    if (jsPDFLoadPromise) return jsPDFLoadPromise;
    jsPDFLoadPromise = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
      s.onload = function () {
        if (window.jspdf && window.jspdf.jsPDF) resolve();
        else reject(new Error("PDF library did not load correctly."));
      };
      s.onerror = function () {
        jsPDFLoadPromise = null;
        reject(new Error("Could not reach the PDF library. Check your internet connection and try again."));
      };
      document.head.appendChild(s);
    });
    return jsPDFLoadPromise;
  }

  /* ============================================================
     Number input helpers (From / To range fields).
     Typing is unrestricted while focused; values are clamped to
     the 1-20 range and rounded to whole numbers on blur so the
     person can freely type without fighting the field.
     ============================================================ */
  var RANGE_MIN = 1;
  var RANGE_MAX = 20;

  function rawValue(el) {
    // Returns a number if the field currently holds a usable value,
    // otherwise null (covers empty string and non-numeric input).
    if (el.value === "" || el.value === null) return null;
    var n = parseInt(el.value, 10);
    return isNaN(n) ? null : n;
  }

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  function normalizeField(el, fallback) {
    var n = rawValue(el);
    if (n === null) n = fallback;
    n = clamp(Math.round(n), RANGE_MIN, RANGE_MAX);
    el.value = String(n);
    return n;
  }

  var rangeInputs = [fromTableEl, fromMultEl, toTableEl, toMultEl];
  var lastGoodValue = { fromTable: 2, fromMult: 1, toTable: 5, toMult: 12 };

  rangeInputs.forEach(function (el) {
    el.addEventListener("blur", function () {
      var fallback = lastGoodValue[el.id] !== undefined ? lastGoodValue[el.id] : RANGE_MIN;
      normalizeField(el, fallback);

      // Keep "to" from falling below "from" (per matching dimension),
      // auto-bumping only after the person finishes editing a field.
      if (el === fromTableEl && parseInt(toTableEl.value || "0", 10) < parseInt(fromTableEl.value, 10)) {
        toTableEl.value = fromTableEl.value;
      }
      if (el === fromMultEl && parseInt(toMultEl.value || "0", 10) < parseInt(fromMultEl.value, 10)) {
        toMultEl.value = fromMultEl.value;
      }

      lastGoodValue.fromTable = parseInt(fromTableEl.value, 10);
      lastGoodValue.fromMult = parseInt(fromMultEl.value, 10);
      lastGoodValue.toTable = parseInt(toTableEl.value, 10);
      lastGoodValue.toMult = parseInt(toMultEl.value, 10);

      updatePreview();
    });
    el.addEventListener("input", updatePreview);
  });

  /* ============================================================
     Layout engine
     ============================================================ */
  function decideColumns(count) {
    if (count <= 30) return 3;
    if (count <= 60) return 4;
    return 5;
  }

  // Baseline capacities (rows) at a comfortable density. Page 1 has a
  // bigger header (title band + name/date + instructions) so it fits
  // slightly fewer rows than continuation pages.
  var FIRST_PAGE_ROWS = 16;
  var OTHER_PAGE_ROWS = 20;

  function buildPages(count, columns) {
    var numPages = 1;
    while (true) {
      var capacity =
        numPages === 1
          ? FIRST_PAGE_ROWS * columns
          : FIRST_PAGE_ROWS * columns + (numPages - 1) * OTHER_PAGE_ROWS * columns;
      if (capacity >= count) break;
      numPages++;
    }

    // Distribute rows as evenly as possible across pages so no page (in
    // particular the last one) ends up awkwardly sparse.
    var totalRows = Math.ceil(count / columns);
    var baseRows = Math.floor(totalRows / numPages);
    var extra = totalRows - baseRows * numPages;

    var pages = [];
    var remaining = count;
    for (var p = 0; p < numPages; p++) {
      var rows = baseRows + (extra > 0 ? 1 : 0);
      if (extra > 0) extra--;
      var take = p === numPages - 1 ? remaining : Math.min(rows * columns, remaining);
      pages.push({ count: take, rows: Math.ceil(take / columns), columns: columns });
      remaining -= take;
    }
    return pages;
  }

  /* ============================================================
     Question generation
     ============================================================ */
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function generateQuestions(count, tableFrom, tableTo, multFrom, multTo) {
    var qs = [];
    for (var i = 0; i < count; i++) {
      var table = randInt(tableFrom, tableTo);
      var multiplier = randInt(multFrom, multTo);
      qs.push({ a: table, b: multiplier });
    }
    return qs;
  }

  /* ============================================================
     Helpers to read current form values
     ============================================================ */
  function readRange() {
    return {
      count: parseInt(questionCountEl.value, 10),
      tableFrom: rawValue(fromTableEl),
      multFrom: rawValue(fromMultEl),
      tableTo: rawValue(toTableEl),
      multTo: rawValue(toMultEl)
    };
  }

  function formatRangeLabel(tableFrom, tableTo, multFrom, multTo) {
    var tableStr = tableFrom === tableTo ? String(tableFrom) : tableFrom + "\u2013" + tableTo;
    var multStr = multFrom === multTo ? String(multFrom) : multFrom + "\u2013" + multTo;
    return "tables " + tableStr + " \u00D7 " + multStr;
  }

  /* ============================================================
     Live preview strip + validation
     ============================================================ */
  function isValidRangeValue(n) {
    return n !== null && n >= RANGE_MIN && n <= RANGE_MAX;
  }

  function updatePreview() {
    var v = readRange();
    var allValid =
      isValidRangeValue(v.tableFrom) &&
      isValidRangeValue(v.tableTo) &&
      isValidRangeValue(v.multFrom) &&
      isValidRangeValue(v.multTo);
    var invalid = !allValid || v.tableTo < v.tableFrom || v.multTo < v.multFrom;

    rangeErrorEl.classList.toggle("show", invalid);
    generateBtn.disabled = invalid;
    rangeInputs.forEach(function (el) {
      var n = rawValue(el);
      el.classList.toggle("invalid", !isValidRangeValue(n));
    });

    if (invalid) {
      previewTextEl.textContent = allValid
        ? "Fix the range above to see a preview."
        : "Enter a number from 1 to 20 in each box.";
      return;
    }

    var columns = decideColumns(v.count);
    var pages = buildPages(v.count, columns);
    var rangeLabel = formatRangeLabel(v.tableFrom, v.tableTo, v.multFrom, v.multTo);
    var pageLabel = pages.length === 1 ? "1 tidy page" : pages.length + " neat pages";
    previewTextEl.textContent = v.count + " questions, " + rangeLabel + ", on " + pageLabel + ".";
  }

  questionCountEl.addEventListener("change", updatePreview);

  updatePreview();

  /* ============================================================
     PDF rendering
     ============================================================ */
  function renderWorksheetPdf(opts) {
    var count = opts.count;
    var tableFrom = opts.tableFrom;
    var tableTo = opts.tableTo;
    var multFrom = opts.multFrom;
    var multTo = opts.multTo;

    var columns = decideColumns(count);
    var pages = buildPages(count, columns);
    var questions = generateQuestions(count, tableFrom, tableTo, multFrom, multTo);

    var jsPDFCtor = window.jspdf.jsPDF;
    var doc = new jsPDFCtor({ unit: "mm", format: "a4", orientation: "portrait" });

    var pageWidth = 210;
    var pageHeight = 297;
    var margin = 16;
    var usableWidth = pageWidth - margin * 2;

    var primary = [47, 143, 219]; // #2f8fdb
    var ink = [22, 58, 95]; // #163a5f
    var gray = [140, 155, 170];
    var lightBlue = [230, 244, 253];

    var qIndex = 0;

    pages.forEach(function (page, pIdx) {
      if (pIdx > 0) doc.addPage();

      var cursorY = margin;

      if (pIdx === 0) {
        // Title band
        doc.setFillColor(lightBlue[0], lightBlue[1], lightBlue[2]);
        doc.roundedRect(margin, cursorY, usableWidth, 22, 4, 4, "F");
        doc.setFont("helvetica", "bold");
        doc.setFontSize(20);
        doc.setTextColor(primary[0], primary[1], primary[2]);
        doc.text("Times Table Practice", margin + 6, cursorY + 14);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(11);
        doc.setTextColor(gray[0], gray[1], gray[2]);
        var rangeLabel = formatRangeLabel(tableFrom, tableTo, multFrom, multTo);
        doc.text(rangeLabel, pageWidth - margin - 6, cursorY + 14, { align: "right" });

        cursorY += 22 + 8;

        // Name / Date row
        doc.setFontSize(11);
        doc.setTextColor(ink[0], ink[1], ink[2]);
        doc.setFont("helvetica", "bold");
        doc.text("Name:", margin, cursorY + 5);
        doc.setDrawColor(primary[0], primary[1], primary[2]);
        doc.setLineWidth(0.5);
        doc.line(margin + 16, cursorY + 6, margin + 95, cursorY + 6);

        doc.text("Date:", margin + 105, cursorY + 5);
        doc.line(margin + 118, cursorY + 6, pageWidth - margin, cursorY + 6);

        cursorY += 14;

        // instructions
        doc.setFont("helvetica", "italic");
        doc.setFontSize(9.5);
        doc.setTextColor(gray[0], gray[1], gray[2]);
        doc.text("Write your answer on each line. Good luck!", margin, cursorY + 4);
        cursorY += 10;
      } else {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        doc.setTextColor(primary[0], primary[1], primary[2]);
        doc.text("Times Table Practice - Part " + (pIdx + 1), margin, cursorY + 6);
        cursorY += 12;
      }

      // Grid - stretch row height to fill the page nicely (no awkward gaps)
      var gridTop = cursorY + 4;
      var colWidth = usableWidth / page.columns;
      var footerLineY = pageHeight - 12 - 4;
      var availableHeight = footerLineY - gridTop - 4;
      var minRowH = 11;
      var maxRowH = 27;
      var rowH = availableHeight / page.rows;
      rowH = Math.max(minRowH, Math.min(maxRowH, rowH));

      var sizeCeiling = page.columns >= 5 ? 12.5 : page.columns === 4 ? 14 : 17;
      var eqFontSize = rowH >= 22 ? 17 : rowH >= 16 ? 15 : rowH >= 13 ? 13 : 11.5;
      eqFontSize = Math.min(eqFontSize, sizeCeiling);
      var numFontSize = eqFontSize * 0.62;
      var lineFrac = page.columns >= 5 ? 0.68 : page.columns === 4 ? 0.65 : 0.62;

      doc.setFont("helvetica", "normal");
      for (var i = 0; i < page.count; i++) {
        var col = i % page.columns;
        var row = Math.floor(i / page.columns);
        var x = margin + col * colWidth;
        var y = gridTop + row * rowH;
        var baseline = y + rowH * 0.42;

        var q = questions[qIndex++];
        var num = qIndex;

        doc.setFontSize(numFontSize);
        doc.setTextColor(gray[0], gray[1], gray[2]);
        doc.text(num + ".", x, baseline);

        doc.setFontSize(eqFontSize);
        doc.setTextColor(ink[0], ink[1], ink[2]);
        doc.setFont("helvetica", "bold");
        doc.text(q.a + " \u00D7 " + q.b + " =", x + 7, baseline);
        doc.setFont("helvetica", "normal");

        var lineStart = x + colWidth * lineFrac;
        var lineEnd = x + colWidth - 3;
        doc.setDrawColor(180, 195, 210);
        doc.setLineWidth(0.4);
        doc.line(lineStart, baseline + 0.5, lineEnd, baseline + 0.5);
      }

      // Footer branding: logo bottom-left, app name bottom-right
      var footerY = pageHeight - 12;
      doc.setDrawColor(225, 235, 245);
      doc.setLineWidth(0.3);
      doc.line(margin, footerY - 4, pageWidth - margin, footerY - 4);

      try {
        doc.addImage(LOGO_BASE64, "PNG", margin, footerY - 3.2, 6, 6);
      } catch (e) {
        /* watermark is decorative only; ignore failures silently */
      }

      doc.setFontSize(8);
      doc.setTextColor(gray[0], gray[1], gray[2]);
      doc.setFont("helvetica", "bold");
      doc.text("TableTime", pageWidth - margin, footerY, { align: "right" });
      doc.setFont("helvetica", "normal");
      doc.text("Page " + (pIdx + 1) + " of " + pages.length, pageWidth / 2, footerY, { align: "center" });
    });

    return { doc: doc, pages: pages };
  }

  /* ============================================================
     Generate button flow
     ============================================================ */
  function revokeLastUrl() {
    if (lastPdfUrl) {
      URL.revokeObjectURL(lastPdfUrl);
      lastPdfUrl = null;
    }
  }

  generateBtn.addEventListener("click", function () {
    // Normalize all four fields first, in case the person clicked
    // Generate while still focused on a field (before its blur fired).
    rangeInputs.forEach(function (el) {
      normalizeField(el, lastGoodValue[el.id] !== undefined ? lastGoodValue[el.id] : RANGE_MIN);
    });
    if (parseInt(toTableEl.value, 10) < parseInt(fromTableEl.value, 10)) toTableEl.value = fromTableEl.value;
    if (parseInt(toMultEl.value, 10) < parseInt(fromMultEl.value, 10)) toMultEl.value = fromMultEl.value;
    updatePreview();

    var v = readRange();
    if (v.tableTo < v.tableFrom || v.multTo < v.multFrom) return;

    generateBtn.classList.add("loading");
    generateBtn.disabled = true;

    loadJsPDF()
      .then(function () {
        var result = renderWorksheetPdf({
          count: v.count,
          tableFrom: v.tableFrom,
          tableTo: v.tableTo,
          multFrom: v.multFrom,
          multTo: v.multTo
        });
        var blob = result.doc.output("blob");

        revokeLastUrl();
        lastPdfBlob = blob;
        lastPdfUrl = URL.createObjectURL(blob);

        var rangeLabel = formatRangeLabel(v.tableFrom, v.tableTo, v.multFrom, v.multTo);
        var pageLabel = result.pages.length === 1 ? "1 page" : result.pages.length + " pages";
        resultMetaEl.textContent = v.count + " questions \u00B7 " + rangeLabel + " \u00B7 " + pageLabel;

        resultPanel.classList.add("show");
        resultPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      })
      .catch(function (err) {
        alert(err && err.message ? err.message : "Something went wrong making the worksheet. Please try again.");
        console.error(err);
      })
      .finally(function () {
        generateBtn.classList.remove("loading");
        generateBtn.disabled = false;
      });
  });

  openPdfBtn.addEventListener("click", function () {
    if (!lastPdfUrl) return;
    // Opening the blob URL in a new tab lets iOS Safari show its native
    // PDF viewer, which has built-in Share / Save to Files / Print options.
    window.open(lastPdfUrl, "_blank");
  });

  downloadPdfBtn.addEventListener("click", function () {
    if (!lastPdfBlob) return;
    var a = document.createElement("a");
    a.href = lastPdfUrl;
    a.download = "tabletime-worksheet.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  });

  /* ============================================================
     PWA install hint (iOS Safari has no beforeinstallprompt, so we
     nudge users toward Share -> Add to Home Screen manually).
     ============================================================ */
  (function maybeShowInstallHint() {
    var isStandalone =
      window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    var isIOS = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    var dismissed = false;
    try {
      dismissed = localStorage.getItem("tt_install_dismissed") === "1";
    } catch (e) {
      /* private browsing may block localStorage */
    }
    if (isIOS && !isStandalone && !dismissed) {
      installHint.classList.add("show");
    }
  })();

  dismissInstall.addEventListener("click", function () {
    installHint.classList.remove("show");
    try {
      localStorage.setItem("tt_install_dismissed", "1");
    } catch (e) {
      /* ignore */
    }
  });

  /* ============================================================
     Service worker registration
     ============================================================ */
  if ("serviceWorker" in navigator) {
    // If an older service worker (from a previous version of this app)
    // takes control and is then replaced, reload once automatically so
    // the person always ends up on the current files instead of a stale
    // cached copy.
    var refreshedOnce = false;
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (refreshedOnce) return;
      refreshedOnce = true;
      window.location.reload();
    });

    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {
        /* offline support is a nice-to-have; ignore failures */
      });
    });
  }
})();
