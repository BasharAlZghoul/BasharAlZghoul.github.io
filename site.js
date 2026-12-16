(function(){
  var copy = document.getElementById('copyEmail');
  if (copy) {
    copy.addEventListener('click', function(){
      var el = document.getElementById('emailText');
      var text = el.textContent.trim();
      var done = function(){
        copy.textContent = 'Copied';
        setTimeout(function(){ copy.textContent = 'Copy'; }, 1600);
      };
      var selectIt = function(){
        var r = document.createRange(); r.selectNodeContents(el);
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, selectIt);
      } else { selectIt(); }
    });
  }

  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

  // Number the publication list from the bottom up: the oldest paper is 1,
  // the newest carries the highest number. Adding a paper renumbers the rest.
  var items = document.querySelectorAll('.publication-item');
  var total = items.length;
  for (var i = 0; i < total; i++) {
    var slot = items[i].querySelector('.publication-number');
    if (slot) slot.textContent = total - i;
  }
  var count = document.getElementById('pubCount');
  if (count) count.textContent = total;

  // Head figures, all read off the list so they can never drift from it.
  var papers = document.getElementById('statPapers');
  if (papers && total) {
    papers.textContent = total;

    var journals = {};
    document.querySelectorAll('.pub-meta .venue').forEach(function(v){
      journals[v.textContent.trim().toLowerCase()] = 1;
    });
    var jEl = document.getElementById('statJournals');
    if (jEl) jEl.textContent = Object.keys(journals).length;

    var years = [];
    document.querySelectorAll('.year-heading').forEach(function(h){
      var n = parseInt(h.textContent.trim(), 10);
      if (!isNaN(n)) years.push(n);
    });
    var sEl = document.getElementById('statSpan');
    if (sEl && years.length) {
      var lo = Math.min.apply(null, years), hi = Math.max.apply(null, years);
      sEl.textContent = lo === hi ? String(lo) : lo + '–' + hi;
    }
  }
})();
