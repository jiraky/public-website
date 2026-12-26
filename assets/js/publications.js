/* Publication lists are built from papers/bibliography.bib.
   To add one: put the PDF in papers/ and add an entry to the .bib file. See HOW-TO-ADD.md. */
(function () {
  'use strict';
  var BIB = 'papers/bibliography.bib';
  var JOURNAL = 'Notiziario Ordine degli Ingegneri';
  var MONTHS = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
  var NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  // Small BibTeX reader: @type{key, ...} or @type(key, ...), values in {}, "" or bare.
  function parse(text) {
    var entries = [], i = 0, head = /@(\w+)\s*[({]\s*([^,\s]+)\s*,/g, m;
    function space() { while (/[\s,]/.test(text[i] || '')) i++; }
    function value() {
      var depth = 0, out = '', quoted = text[i] === '"', braced = text[i] === '{';
      if (quoted || braced) i++;
      for (; i < text.length; i++) {
        var c = text[i];
        if (c === '{') depth++;
        else if (c === '}') { if (braced && depth === 0) { i++; return out; } depth--; }
        else if (quoted && c === '"' && depth === 0 && text[i - 1] !== '\\') { i++; return out; }
        else if (!quoted && !braced && /[,\n)}]/.test(c)) return out.trim();
        out += c;
      }
      return out;
    }
    while ((m = head.exec(text))) {
      var e = { kind: m[1].toLowerCase(), key: m[2] };
      i = head.lastIndex;
      for (;;) {
        space();
        var f = /^([\w-]+)\s*=\s*/.exec(text.slice(i, i + 80));
        if (!f) break;
        i += f[0].length;
        e[f[1].toLowerCase()] = clean(value());
      }
      head.lastIndex = i;
      entries.push(e);
    }
    return entries;
  }

  // LaTeX accents and braces to plain text
  function clean(s) {
    var accents = { "'": '\u0301', '`': '\u0300', '"': '\u0308', '^': '\u0302', '~': '\u0303' };
    function either(_, a, b, c) { return ((b || c) + accents[a]).normalize('NFC'); }
    // braced form {\'o} or {\'{o}} first, then \'{o} or \'o
    return s.replace(/\{\\(['`"^~])\s*(?:\{\\?(\w)\}|\\?(\w))\}/g, either)
      .replace(/\\(['`"^~])\s*(?:\{\\?(\w)\}|\\?(\w))/g, either)
      .replace(/\\&|\{\\&\}/g, '&').replace(/--/g, '–').replace(/\s+/g, ' ').trim();
  }
  function plain(s) { return (s || '').replace(/[{}]/g, ''); }
  function esc(s) { return plain(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  // Split "A and B" outside braces, then shorten first names to initials
  function authors(s) {
    var parts = [], depth = 0, last = 0;
    s = s || '';
    for (var i = 0; i < s.length; i++) {
      if (s[i] === '{') depth++;
      else if (s[i] === '}') depth--;
      else if (depth === 0 && s.substr(i, 5) === ' and ') { parts.push(s.slice(last, i)); last = i + 5; i += 4; }
    }
    parts.push(s.slice(last));
    function initial(n) { return n[0] + '.'; }
    return parts.map(function (p) {
      var at = p.indexOf(', ');
      if (at > -1) return plain(p.slice(at + 2)).split(' ').map(initial).join(' ') + ' ' + plain(p.slice(0, at));
      var w = plain(p).split(' ');
      return w.length > 1 ? initial(w[0]) + ' ' + w.slice(1).join(' ') : w[0];
    }).join(', ');
  }

  function month(e) {
    var v = (e.month || '').toLowerCase();
    return parseInt(v, 10) || MONTHS.indexOf(v.slice(0, 3)) + 1;
  }
  function category(e) {
    if (e.category) return e.category.toLowerCase();
    if ((e.journal || '').indexOf(JOURNAL) === 0) return 'professional';
    if (e.kind === 'data') return 'dataset';
    if (/thesis/.test(e.kind)) return 'thesis';
    return 'academic';
  }
  function venue(e) {
    var pages = e.pages ? e.pages : '';
    if (category(e) === 'professional') {
      var m = e.month ? e.month + ' ' : '';
      return e.journal + ', N° ' + e.number + ', ' + m + e.year + (pages ? ', pp. ' + pages : '');
    }
    if (e.venue) return e.venue;
    if (e.journal) {
      var vol = e.volume ? ' ' + e.volume + (e.number ? '(' + e.number + ')' : '') : '';
      return e.journal + vol + (pages ? ', ' + pages : '');
    }
    if (/thesis/.test(e.kind)) return (e.kind === 'phdthesis' && !/msc/i.test(e.type || e.key) ? 'Ph.D.' : 'M.Sc.') + ' thesis, ' + e.school;
    return [e.booktitle || e.publisher, e.address, pages].filter(Boolean).join(', ');
  }
  function link(url, label) { return '<a href="' + esc(url) + '">' + label + '</a>'; }
  function links(e) {
    var out = [];
    if (e.file) out.push(link(e.file, esc(e.filelabel || 'PDF')));
    if (e.url) out.push(link(e.url, 'Repository'));
    if (e.doi) out.push(link('https://doi.org/' + e.doi, category(e) === 'dataset' ? 'Dataset' : category(e) === 'code' ? 'Code' : 'DOI'));
    return out.length ? '<p class="links">' + out.join('') + '</p>' : '';
  }
  function block(e) {
    var pro = category(e) === 'professional';
    var data = /dataset|code/.test(category(e));
    return '<div class="pub"><h4' + (e.language === 'italian' ? ' lang="it"' : '') + '>' + esc(e.title) + '</h4>' +
      (data ? '<p>' + esc(e.publisher) + '</p>' : '<p>' + esc(authors(e.author)) + '</p><p><em>' + esc(venue(e)) + '</em></p>') +
      (pro && e.abstract ? '<p>' + esc(e.abstract) + '</p>' : '') + links(e) + '</div>';
  }
  function byYear(list) {
    var year = '';
    return list.map(function (e) {
      var h = e.year !== year ? '<h3 class="year">' + esc(e.year) + '</h3>' : '';
      year = e.year;
      return h + block(e);
    }).join('');
  }

  function render(all) {
    all.sort(function (a, b) { return (b.year - a.year) || (month(b) - month(a)); });
    function only() { var c = [].slice.call(arguments); return all.filter(function (e) { return c.indexOf(category(e)) > -1; }); }
    var lists = {
      latest: function () { return only('academic', 'professional', 'thesis', 'talk').slice(0, 5).map(block).join(''); },
      research: function () { return only('academic').slice(0, 5).map(block).join(''); },
      all: function () { return byYear(only('academic', 'professional', 'thesis', 'talk')); },
      datasets: function () { return only('dataset', 'code').map(block).join(''); }
    };
    [].forEach.call(document.querySelectorAll('[data-publications]'), function (el) {
      el.innerHTML = lists[el.getAttribute('data-publications')]();
    });
    // the list did not exist when the page loaded, so jump to the anchor now
    if (location.hash) { var t = document.querySelector(location.hash); if (t) t.scrollIntoView(); }
  }

  fetch(BIB, { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(function (t) { render(parse(t)); })
    .catch(function () {
      [].forEach.call(document.querySelectorAll('[data-publications]'), function (el) {
        el.innerHTML = '<p>The list could not be loaded. <a href="' + BIB + '">Open the bibliography file</a>.</p>';
      });
    });
})();
