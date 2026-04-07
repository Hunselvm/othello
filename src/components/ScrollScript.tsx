export default function ScrollScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
(function() {
  var sections = [
    document.querySelector('#features > div'),
    document.querySelector('#products > div'),
    document.querySelector('section.py-40 > div'),
  ];

  sections.forEach(function(section) {
    if (!section) return;
    var els = section.querySelectorAll('.reveal');
    els.forEach(function(el, i) {
      el.style.setProperty('--index', '' + i);
    });
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function(el) { observer.observe(el); });
  });
})();
`,
      }}
    />
  );
}
