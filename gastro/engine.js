/* Gastro demo engine: loads the gastrosurgeonodisha.com design and swaps in one doctor's details.
   Each folder sets window.DOCTOR before this file runs. */
(function (root) {
  'use strict';
  var SRC = 'https://www.gastrosurgeonodisha.com/';

  function esc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function all(h, a, b) { return h.split(a).join(b); }
  function swap(h, a, b, repl) { var i = h.indexOf(a); if (i < 0) return h; var j = h.indexOf(b, i + a.length); if (j < 0) return h; return h.slice(0, i) + repl + h.slice(j); }
  function svgUrl(svg) { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29'); }
  function roundN(n) { var r = n >= 1000 ? Math.floor(n / 100) * 100 : Math.floor(n / 50) * 50; return r.toLocaleString('en-IN') + '+'; }

  function monogram(ini) {
    return svgUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 520"><circle cx="260" cy="260" r="256" fill="#0b0d10"/><circle cx="260" cy="260" r="222" fill="none" stroke="#FF4D61" stroke-width="6"/><text x="260" y="318" text-anchor="middle" font-family="Georgia,Times New Roman,serif" font-size="' + (ini.length > 2 ? 140 : 176) + '" letter-spacing="4" fill="#EFEBE3">' + esc(ini) + '</text></svg>');
  }
  function portrait() {
    return svgUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 768 918"><defs>' +
      '<linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f4ef"/><stop offset="1" stop-color="#c9ced5"/></linearGradient>' +
      '<linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#454c57"/><stop offset="1" stop-color="#1d2128"/></linearGradient></defs>' +
      '<path d="M70 918C78 752 146 652 268 612l62-22 54 112 54-112 62 22c122 40 190 140 198 306z" fill="url(#c)"/>' +
      '<path d="M330 590l54 112 54-112-18-10-36 62-36-62z" fill="#6f8399"/>' +
      '<path d="M336 492h96l-4 92-44 56-44-56z" fill="url(#s)"/>' +
      '<ellipse cx="384" cy="372" rx="120" ry="146" fill="url(#s)"/>' +
      '<path d="M268 612l62-22 54 112-30 216h-62l-34-200z" fill="#ebe8e1"/><path d="M500 612l-62-22-54 112 30 216h62l34-200z" fill="#e2dfd8"/>' +
      '<path d="M306 650c-12 84-2 140 40 158 40 16 72-8 74-40" fill="none" stroke="#262b33" stroke-width="11" stroke-linecap="round"/>' +
      '<circle cx="420" cy="760" r="20" fill="#9aa4ae" stroke="#262b33" stroke-width="7"/></svg>');
  }

  var ARTICLES =
    '<template id="article-1">\n  <p class="read-meta mono"><time datetime="2026-11-20">20 November 2026</time><span>Acidity</span></p>\n  <h2 class="read-title" id="read-title">Acidity that keeps coming back</h2>\n  <p class="read-lede">Burning in the chest, sour burps and a heavy stomach after meals are very common. Simple changes and the right medicine settle most of it, but acidity that keeps returning deserves a proper check.</p>\n  <h3>What causes it</h3>\n  <p>The valve at the lower end of the food pipe lets stomach acid flow back up. Large late meals, oily and spicy food, tea or coffee on an empty stomach, smoking, alcohol, extra weight and frequent painkillers make it worse. An infection called H. pylori can also cause acidity and ulcers.</p>\n  <h3>What helps at home</h3>\n  <ul>\n    <li>Eat smaller meals and finish dinner two to three hours before bed</li>\n    <li>Raise the head end of the bed slightly</li>\n    <li>Cut down on fried food, smoking and alcohol</li>\n    <li>Do not take painkillers often without advice</li>\n  </ul>\n  <h3>When to see a gastroenterologist</h3>\n  <ul>\n    <li>Acidity on most days for more than two to three weeks</li>\n    <li>Difficulty or pain while swallowing</li>\n    <li>Vomiting, black stools or vomiting blood</li>\n    <li>Weight loss or poor appetite</li>\n    <li>Acidity that starts for the first time after the age of 45</li>\n  </ul>\n  <p>An endoscopy may be advised. It takes about ten minutes and shows the food pipe, stomach and duodenum directly.</p>\n</template>\n\n' +
    '<template id="article-2">\n  <p class="read-meta mono"><time datetime="2026-11-06">6 November 2026</time><span>Liver</span></p>\n  <h2 class="read-title" id="read-title">Fatty liver: what your report means</h2>\n  <p class="read-lede">Fatty liver is now one of the most common findings on an ultrasound. It often causes no symptoms, which is exactly why it should not be ignored.</p>\n  <h3>What is fatty liver?</h3>\n  <p>Extra fat builds up inside the liver cells. It is linked with weight around the waist, diabetes, high cholesterol, alcohol and an inactive routine, and it can also be found in people of normal weight.</p>\n  <h3>Why it matters</h3>\n  <p>In some people the fat causes inflammation, which over years can lead to scarring (fibrosis) and cirrhosis. Blood tests and a liver stiffness scan (FibroScan) show how far it has gone.</p>\n  <h3>What you can do</h3>\n  <ul>\n    <li>If overweight, lose 7 to 10 percent of body weight slowly</li>\n    <li>Walk briskly or exercise for at least 150 minutes a week</li>\n    <li>Cut down sugar, sweet drinks, refined flour and fried snacks</li>\n    <li>Avoid alcohol</li>\n    <li>Keep diabetes, blood pressure and cholesterol under control</li>\n  </ul>\n  <p>Do not start herbal or liver detox products without asking your doctor. Some of them harm the liver.</p>\n</template>\n\n' +
    '<template id="article-3">\n  <p class="read-meta mono"><time datetime="2026-10-24">24 October 2026</time><span>Tests</span></p>\n  <h2 class="read-title" id="read-title">Endoscopy and colonoscopy: what to expect</h2>\n  <p class="read-lede">Being told you need a scope test can feel worrying. Knowing what happens before, during and after makes it much easier.</p>\n  <h3>Endoscopy</h3>\n  <p>A thin, flexible tube with a camera passes through the mouth to look at the food pipe, stomach and the first part of the small intestine. You fast for about six hours before. A throat spray or light sedation keeps you comfortable, and the test usually takes ten to fifteen minutes.</p>\n  <h3>Colonoscopy</h3>\n  <p>The camera looks at the large bowel from below. The day before, you eat light food and drink a preparation that empties the bowel. Light sedation is usually given. Small growths called polyps can often be removed during the same test.</p>\n  <h3>After the test</h3>\n  <ul>\n    <li>Rest for a short while until the sedation wears off</li>\n    <li>Do not drive for the rest of the day if you had sedation</li>\n    <li>Mild bloating is common and settles quickly</li>\n    <li>Call the clinic at once for severe pain, fever or bleeding</li>\n  </ul>\n  <p>The doctor explains what was seen and, if a small sample (biopsy) was taken, when the report will be ready.</p>\n</template>\n\n';

  function transform(h, D) {
    var isDr = /^Dr\.?\s/.test(D.name);
    var words = D.name.replace(/^Dr\.?\s+/, '').split(/\s+/);
    var ini = D.initials || (isDr ? (words[0][0] + words[words.length - 1][0]) : words.slice(0, 2).map(function (w) { return w[0]; }).join('')).toUpperCase();
    var tel = '+91' + D.phone, telDisp = '+91 ' + D.phone.slice(0, 5) + ' ' + D.phone.slice(5), local = D.phone.slice(0, 5) + ' ' + D.phone.slice(5), wa = '91' + D.phone;
    var ref = isDr ? D.short : 'the clinic', poss = isDr ? D.short + '’s' : 'the clinic’s';
    var place = D.clinic || (D.area + ', ' + D.city);
    var brand = isDr ? D.name : D.hero.join(' ');
    var placeQ = encodeURIComponent(D.clinic || D.name);
    var dirUrl = 'https://www.google.com/maps/dir/?api=1&amp;destination=' + placeQ + '&amp;destination_place_id=' + D.placeId;
    var mapUrl = 'https://www.google.com/maps/search/?api=1&amp;query=' + placeQ + '&amp;query_place_id=' + D.placeId;
    var revUrl = 'https://search.google.com/local/reviews?placeid=' + D.placeId;
    var rating = Number(D.rating).toFixed(1), nrev = roundN(D.reviews);
    var hours = D.hours || 'Call the clinic for timings';
    var waText = encodeURIComponent('Hello, I would like to fix an appointment with ' + D.name + '.');
    var MONO = monogram(ini), PORT = D.photo || portrait(), PORT2 = D.photo2 || PORT;
    var stars = '<span class="tk-stars">★★★★★</span>';
    var odisha = /odisha/i.test(D.state);

    var socials = '';
    var si = h.indexOf('<ul class="socials">'); if (si > -1) socials = h.slice(si, h.indexOf('</ul>', si) + 5);

    /* ---------- head ---------- */
    h = swap(h, '<link rel="canonical"', '<style>',
      '<meta name="robots" content="noindex, nofollow">\n' +
      '<meta property="og:type" content="website">\n<meta property="og:title" content="' + esc(D.name + ', ' + D.role + ', ' + D.city) + '">\n' +
      '<meta property="og:description" content="' + esc('Care for the stomach, liver and gut in ' + D.area + ', ' + D.city + '. Fix an appointment: ' + telDisp + '.') + '">\n' +
      '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@type': isDr ? 'Physician' : 'MedicalClinic', name: D.name, medicalSpecialty: 'Gastroenterologic', telephone: tel, address: { '@type': 'PostalAddress', streetAddress: D.address, addressLocality: D.city, addressRegion: D.state, addressCountry: 'IN' } }).replace(/</g, '\\u003c') + '</script>\n' +
      '<title>' + esc(D.name + ' | ' + D.role + ' in ' + D.city) + '</title>\n' +
      '<meta name="description" content="' + esc(D.name + ', ' + D.role.toLowerCase() + ' in ' + D.area + ', ' + D.city + '. Fix an appointment: ' + telDisp + '.') + '">\n');
    h = h.replace('<link rel="icon" type="image/png" href="assets/favicon.png">', '<link rel="icon" href="' + MONO + '">');

    /* ---------- preloader, header, menu ---------- */
    var nav = '<li><a href="#about">About</a></li><li><a href="#expertise">Expertise</a></li><li><a href="#diseases">Diseases Treated</a></li><li><a href="#reviews">Reviews</a></li><li><a href="#blogs">Blogs</a></li><li><a href="#faq">FAQs</a></li><li><a href="#query">Ask Your Query</a></li><li><a href="#contact">Contact</a></li>';
    h = swap(h, '<!-- ============ PRELOADER', '<main id="main">',
      '<!-- ============ PRELOADER ============ -->\n<div class="preloader" id="preloader" aria-hidden="true">\n  <div class="pre-logo"><img src="' + MONO + '" data-n="clinic-logo" alt="" width="520" height="520"></div>\n  <div class="pre-meta">\n    <span class="mono">' + esc(brand) + ' · ' + esc(D.city) + '</span>\n    <span class="mono pre-count" id="pre-count">000</span>\n  </div>\n</div>\n\n' +
      '<header class="hdr" id="hdr">\n  <a class="brand" href="#top" aria-label="' + esc(D.name) + ', home">\n    <img class="brand-logo" src="' + MONO + '" data-n="clinic-logo" width="520" height="520" alt="">\n    <span class="brand-name">' + esc(brand) + '</span>\n  </a>\n' +
      '  <nav class="nav" aria-label="Main"><ul>' + nav + '</ul></nav>\n' +
      '  <div class="hdr-actions">\n    <a class="btn btn-red btn-hdr" href="tel:' + tel + '" data-appoint data-cursor="Call">Fix an Appointment</a>\n    <button class="menu-btn" type="button" id="menu-btn" aria-expanded="false" aria-controls="menu"><span class="menu-lines" aria-hidden="true"><i></i><i></i></span><span>Menu</span></button>\n  </div>\n</header>\n\n' +
      '<div class="menu" id="menu" hidden>\n  <nav aria-label="Menu"><ol class="menu-list">' + nav + '</ol></nav>\n  <div class="menu-foot">\n    <span class="logo-badge" aria-hidden="true"></span>\n    <a class="btn btn-red" href="tel:' + tel + '" data-appoint>Fix an Appointment</a>\n    <p class="menu-phone"><span class="mono">Clinic phone</span><a href="tel:' + tel + '">' + telDisp + '</a></p>\n    <button class="motion-btn" type="button" data-motion aria-pressed="true">Motion <span>On</span></button>\n  </div>\n</div>\n\n');

    /* ---------- hero + motto ---------- */
    var tk = function (hidden) {
      var x = hidden ? ' tabindex="-1" aria-hidden="true"' : '';
      return '<a class="tk tk-rv" href="' + revUrl + '" target="_blank" rel="noopener"' + x + '>' + stars + ' <b>' + rating + ' on Google</b> from ' + nrev + ' patient reviews</a>' +
        '<a class="tk tk-st" href="#expertise"' + x + '><em>Tests</em> Endoscopy &amp; colonoscopy</a>' +
        '<a class="tk tk-st" href="#diseases"' + x + '><em>Care</em> Acidity, liver, gall bladder &amp; pancreas</a>' +
        '<a class="tk tk-aw" href="#query"' + x + '><em>Ask</em> Send your question on WhatsApp</a>' +
        '<a class="tk tk-rv" href="' + revUrl + '" target="_blank" rel="noopener"' + x + '>' + stars + ' Read what patients say on Google</a>';
    };
    var film = [[D.creds ? 'Qualified' : 'Speciality', D.creds || D.role], ['Google', '★ ' + rating + ' from ' + nrev + ' reviews'], D.clinic ? ['Clinic', D.clinic] : ['Call', telDisp], ['Area', D.area + ', ' + D.city]];
    var motto = ''; for (var m = 0; m < 4; m++) motto += '<span class="m-en">Good digestion, good life</span><i class="m-cad" aria-hidden="true"></i><span class="m-en">Clear answers, careful treatment</span><i class="m-cad" aria-hidden="true"></i>';
    h = swap(h, '<!-- ============ HERO', '<!-- ============ EXPERTISE',
      '<!-- ============ HERO ============ -->\n<section class="hero" id="top" aria-labelledby="hero-name">\n  <canvas class="hero-gl" id="hero-gl" aria-hidden="true"></canvas>\n  <div class="hero-shade" aria-hidden="true"></div>\n' +
      '  <p class="hero-kicker mono">Gastro<span class="hk-sep">·</span>Liver<span class="hk-sep">·</span>Pancreas Specialist</p>\n' +
      '  <h1 class="hero-name" id="hero-name" aria-label="' + esc(D.name) + '">\n' + D.hero.map(function (w, i) { return '    <span class="hn hn-' + i + '"><span class="hn-in">' + esc(w) + '</span></span>'; }).join('\n') + '\n  </h1>\n' +
      '  <figure class="hero-doc" id="hero-doc">\n    <img id="hero-doc-img" src="' + PORT + '" data-n="doc-cutout" width="768" height="918" alt="' + esc(D.name) + '">\n  </figure>\n' +
      '  <div class="hero-copy">\n    <div class="hero-say"><p class="hero-role mono">' + esc(D.role) + '</p>\n    <p class="hero-line serif">Care for the stomach, liver and gut in ' + esc(D.city) + '.</p></div>\n' +
      '    <div class="ticker" aria-label="Patient reviews and services"><div class="ticker-track">' + tk(false) + tk(true) + '</div></div>\n' +
      '    <div class="hero-ctas">\n      <a class="btn btn-red btn-lg" href="tel:' + tel + '" data-appoint data-cursor="Call">Fix an Appointment</a>\n      <a class="btn btn-line btn-lg" href="https://wa.me/' + wa + '?text=' + waText + '" target="_blank" rel="noopener" data-cursor="Chat">WhatsApp</a>\n    </div>\n  </div>\n' +
      '  <dl class="hero-film">\n' + film.map(function (f) { return '    <div><dt class="mono">' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('\n') + '\n  </dl>\n</section>\n\n' +
      '<!-- ============ MOTTO ============ -->\n<div class="motto" aria-label="Good digestion, good life">\n  <div class="motto-track" id="motto-track" aria-hidden="true">' + motto + '</div>\n</div>\n\n');

    /* ---------- expertise ---------- */
    var notes = [
      ['Keyhole operations for acid reflux and achalasia, and surgery for food pipe cancer.', 'Endoscopy for acid reflux, swallowing trouble and food pipe problems.'],
      ['Prof. Patnaik has published a new keyhole method for removing stomach GIST tumours.', 'Care for acidity, ulcers, H. pylori and stomach bleeding.'],
      ['Fellowships in keyhole colorectal and hernia surgery.', 'Colonoscopy for bleeding, IBS, colitis and polyps.'],
      ['Author of a paper on keyhole surgery for early gall bladder cancer.', 'Care for gall stones, jaundice and bile duct blocks.'],
      ['Trained at AIIMS, Medanta and Yashoda. Pioneered the first liver transplant in Odisha.', 'Care for fatty liver, hepatitis and cirrhosis.'],
      ['Research at AIIMS on severe pancreatitis.', 'Care for acute and chronic pancreatitis.']];
    notes.forEach(function (n) { h = h.replace(n[0], n[1]); });
    var tech = D.surgeon
      ? '<h3 class="h-tc">How it is treated</h3>\n          <ul class="ttech">\n            <li><strong>Advanced laparoscopic</strong><span>Keyhole surgery through small cuts, for faster recovery.</span></li>\n            <li><strong>Endoscopic</strong><span>Tests and procedures through a flexible scope.</span></li>\n            <li><strong>Gall bladder &amp; hernia</strong><span>Planned, day-care friendly operations where suitable.</span></li>\n            <li class="ttech-laser"><button type="button" data-guide="colon" data-dis="piles"><strong>Piles, fissure &amp; fistula</strong><span>Modern options with less pain and quick recovery.</span><em class="mono">See details →</em></button></li>\n          </ul>'
      : '<h3 class="h-tc">Tests &amp; care</h3>\n          <ul class="ttech">\n            <li><strong>Endoscopy</strong><span>A thin camera checks the food pipe, stomach and duodenum.</span></li>\n            <li><strong>Colonoscopy</strong><span>Checks the large bowel for bleeding, polyps and colitis.</span></li>\n            <li><strong>Acidity &amp; ulcer care</strong><span>Treatment for reflux, gastritis and H. pylori.</span></li>\n            <li><strong>Diet &amp; gut health</strong><span>Clear advice on food, bowel habits and weight.</span></li>\n            <li class="ttech-laser"><button type="button" data-guide="liver"><strong>Liver care</strong><span>Fatty liver, hepatitis, jaundice and cirrhosis.</span><em class="mono">See details →</em></button></li>\n          </ul>';
    h = swap(h, '<h3 class="h-tc">How he operates</h3>', '<a class="btn btn-red" href="tel:+919827676286" data-appoint>', tech + '\n          ');
    h = h.replace('aria-label="Areas of surgery"', 'aria-label="Areas of care"');

    /* ---------- about (journey removed) ---------- */
    var readout = [['Speciality', D.role]];
    if (D.creds) readout.push(['Qualification', D.creds]);
    if (D.clinic) readout.push(['Clinic', D.clinic]);
    readout.push(['Address', D.address], ['Timings', hours], ['Google', rating + ' ★ from ' + nrev + ' reviews']);
    h = swap(h, '<!-- ============ ABOUT', '<!-- ============ DISEASES',
      '<!-- ============ ABOUT ============ -->\n<section class="about lightbox light" id="about" aria-labelledby="about-title">\n  <div class="lb-tubes" aria-hidden="true"></div>\n  <div class="wrap about-grid">\n    <div class="about-left">\n' +
      '      <img class="float fl-steth" data-float="0.04" data-rot="6" src="assets/stethoscope.webp" data-n="stethoscope" width="419" height="770" alt="" loading="lazy">\n' +
      '      <figure class="scan pfilm" id="scan">\n        <span class="clip" aria-hidden="true"></span>\n        <div class="scan-frame">\n          <img class="scan-img" id="scan-img" src="' + PORT2 + '" data-n="doc-suit-crop" width="540" height="675" alt="' + esc(D.name) + '">\n        </div>\n' +
      '        <figcaption class="mono"><span>' + esc(D.name) + '</span><span>' + esc(D.creds || D.role) + '</span></figcaption>\n      </figure>\n    </div>\n\n' +
      '    <div class="about-copy">\n      <p class="tag mono">About</p>\n      <h2 class="h-xl" id="about-title">Care for your gut, close to home.</h2>\n      <p class="serif about-sub">In ' + esc(D.area) + ', ' + esc(D.city) + '.</p>\n      <div class="prose">\n' +
      '        <p>' + esc(D.name) + ' looks after problems of the stomach, liver and gut in ' + esc(D.area) + ', ' + esc(D.city) + '. Patients come here for acidity and ulcers, liver trouble and jaundice, gall stones, pancreatitis, bowel problems and digestive bleeding, and for tests such as endoscopy and colonoscopy.</p>\n' +
      '        <p>More than ' + nrev.replace('+', '') + ' patients have rated ' + esc(isDr ? D.short : 'the clinic') + ' ' + rating + ' out of 5 on Google. The aim of every visit is a clear diagnosis and a plan you understand, with tests only when they are needed.</p>\n      </div>\n' +
      '      <dl class="readout">\n' + readout.map(function (r) { return '        <div><dt class="mono">' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('\n') + '\n      </dl>\n' +
      '      <div class="row-actions">\n        <a class="btn btn-ink" href="tel:' + tel + '" data-appoint data-cursor="Call">Fix an Appointment</a>\n        <a class="ulink" href="#diseases">See the conditions treated</a>\n      </div>\n    </div>\n  </div>\n</section>\n\n\n');
    h = h.replace('The conditions he treats, grouped by organ.', 'The conditions treated at the clinic, grouped by organ.');

    /* ---------- removed: success stories, awards, cases, gallery, news ---------- */
    h = swap(h, '<!-- ============ SUCCESS STORIES', '<!-- ============ GOOGLE REVIEWS', '');
    h = swap(h, '<!-- ============ GALLERY', '<!-- ============ BLOGS', '');
    h = swap(h, '<!-- ============ NEWS', '<!-- ============ FAQS', '');

    /* ---------- blogs ---------- */
    h = swap(h, '<div class="blog-grid">', '</section>',
      '<div class="blog-grid">\n' +
      [['1', 'dna-blue', '640', '1133', '2026-11-20', '20 Nov 2026', 'Acidity', 'Acidity that keeps coming back', 'What causes it, what helps at home, and the signs that mean it is time to see a gastroenterologist.'],
       ['2', 'thermal-hand', '720', '720', '2026-11-06', '6 Nov 2026', 'Liver', 'Fatty liver: what your report means', 'Why a common ultrasound finding matters, and the everyday changes that help the liver recover.'],
       ['3', 'blood-cells', '640', '1138', '2026-10-24', '24 Oct 2026', 'Tests', 'Endoscopy and colonoscopy: what to expect', 'How to prepare, what happens during the test, and how you feel after it.']].map(function (b) {
        return '      <article class="blog">\n        <a href="#article-' + b[0] + '" data-read="' + b[0] + '" data-cursor="Read">\n          <div class="blog-cover"><img src="assets/' + b[1] + '.webp" data-n="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" alt="" loading="lazy"></div>\n          <p class="blog-meta mono"><time datetime="' + b[4] + '">' + b[5] + '</time><span>' + b[6] + '</span></p>\n          <h3 class="blog-title">' + b[7] + '</h3>\n          <p class="blog-ex">' + b[8] + '</p>\n        </a>\n      </article>';
      }).join('\n') + '\n    </div>\n  </div>\n');

    /* ---------- FAQs ---------- */
    h = swap(h, '<span class="faq-q">What does a GI surgeon treat?</span>', '</details>', D.surgeon
      ? '<span class="faq-q">What does a GI surgeon treat?</span><i class="faq-x" aria-hidden="true"></i></summary>\n        <div class="faq-a"><p>A GI (gastrointestinal) surgeon operates on the digestive system: the food pipe, stomach, liver, gall bladder and bile ducts, pancreas, small intestine, colon and rectum, and the abdominal wall (hernia). Common problems include gall bladder stones, hernia, piles, fissure and fistula.</p></div>\n      '
      : '<span class="faq-q">What does a gastroenterologist treat?</span><i class="faq-x" aria-hidden="true"></i></summary>\n        <div class="faq-a"><p>A gastroenterologist treats problems of the digestive system: the food pipe, stomach, intestines, liver, gall bladder, bile ducts and pancreas. Common reasons to visit are acidity, ulcers, constipation or loose motions, piles, jaundice, fatty liver and bleeding. Many problems are found and treated through endoscopy or colonoscopy, without an operation.</p></div>\n      ');
    h = swap(h, '<span class="faq-q">Does Prof. Patnaik treat cancer?</span>', '</details>',
      '<span class="faq-q">Do I need an endoscopy?</span><i class="faq-x" aria-hidden="true"></i></summary>\n        <div class="faq-a"><p>Not always. An endoscopy is advised for trouble swallowing, vomiting blood, black stools, weight loss, anaemia, or acidity that does not settle with medicines. It takes about ten minutes and is usually done with a throat spray or light sedation.</p></div>\n      ');
    h = swap(h, '<div class="faq-a"><p>Call or WhatsApp the clinic on', '</p></div>',
      '<div class="faq-a"><p>Call or WhatsApp the clinic on <a href="tel:' + tel + '">' + telDisp + '</a>. The clinic gives you a time for a consultation at ' + esc(place) + ', ' + esc(D.address) + '. Timings: ' + esc(hours) + '.');

    /* ---------- disease guide: remove personal claims ---------- */
    h = all(h, ' Prof. Patnaik has published a keyhole method for this.', '');
    h = all(h, ' (Prof. Patnaik has published on this)', '');
    h = all(h, '<div><dt>Who did the first liver transplant in Odisha?</dt><dd>Prof. Patnaik pioneered the first liver transplant in Odisha.</dd></div>', '');
    h = all(h, ' (an area Prof. Patnaik researched at AIIMS)', '');
    h = all(h, 'after Prof. Patnaik examines you', 'after the doctor examines you');

    /* ---------- footer + dock ---------- */
    var wm = D.wm.split('').map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('');
    h = swap(h, '<!-- ============ FOOTER', '<div class="cursor"',
      '<!-- ============ FOOTER ============ -->\n<footer class="footer" id="contact" aria-labelledby="contact-title">\n  <div class="wrap foot-cta">\n    <h2 class="h-xl" id="contact-title">Fix an appointment</h2>\n    <a class="foot-num" href="tel:' + tel + '" data-appoint data-cursor="Call">' + local + '</a>\n    <p class="foot-note">Call the clinic. From abroad, dial <span class="mono">' + telDisp + '</span>.</p>\n  </div>\n\n  <div class="wrap">\n    <div class="foot-grid">\n' +
      '      <div class="fcol"><h3 class="mono">Clinic</h3><img class="clinic-logo" src="' + MONO + '" data-n="clinic-logo" width="520" height="520" alt="" loading="lazy"><p>' + esc(place) + '<br>' + esc(D.address) + '</p><a class="ulink" href="' + dirUrl + '" target="_blank" rel="noopener">Get directions</a></div>\n' +
      '      <div class="fcol"><h3 class="mono">Timings</h3><p>' + esc(hours).split(' · ').join('<br>') + '</p></div>\n' +
      '      <div class="fcol"><h3 class="mono">Phone</h3><p><a href="tel:' + tel + '">' + telDisp + '</a><br><a href="https://wa.me/' + wa + '?text=' + waText + '" target="_blank" rel="noopener">WhatsApp</a></p></div>\n' +
      '      <div class="fcol"><h3 class="mono">Follow</h3>\n        ' + socials + '\n      </div>\n    </div>\n\n' +
      '    <div class="map" id="map">\n      <div class="map-art" id="map-art">\n      </div>\n      <div class="map-info">\n        <p class="map-place">' + esc(place) + '</p>\n        <p class="mono map-coords">' + Math.abs(D.lat).toFixed(2) + '° N / ' + Math.abs(D.lng).toFixed(2) + '° E</p>\n        <div class="row-actions">\n          <button class="btn btn-line" type="button" id="map-load">Show interactive map</button>\n          <a class="ulink" href="' + mapUrl + '" target="_blank" rel="noopener">Open in Google Maps</a>\n        </div>\n      </div>\n    </div>\n\n' +
      '    <p class="wordmark" id="wordmark" aria-hidden="true">' + wm + '</p>\n    <div class="legal"><p>© <span id="year">2026</span> ' + esc(D.name) + '. Website preview. Information on this website is general and does not replace a consultation.</p><div class="legal-actions"><button class="motion-btn" type="button" data-motion aria-pressed="true">Motion <span>On</span></button><a class="ulink" href="#top">Back to top</a></div></div>\n  </div>\n</footer>\n\n' +
      '<nav class="dock" id="dock" aria-label="Quick contact">\n  <a class="dock-b" href="tel:' + tel + '" data-cursor="Call"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg><span>Call</span></a>\n' +
      '  <a class="dock-b" href="https://wa.me/' + wa + '?text=' + waText + '" target="_blank" rel="noopener" data-cursor="Chat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg><span>WhatsApp</span></a>\n' +
      '  <a class="dock-b dock-main" href="tel:' + tel + '" data-appoint data-cursor="Call"><span>Fix an Appointment</span></a>\n</nav>\n\n');

    /* ---------- dialogs, articles, gallery data ---------- */
    h = swap(h, '<dialog class="modal" id="dlg-appoint"', '<dialog class="modal modal-wide guide"',
      '<dialog class="modal" id="dlg-appoint" aria-labelledby="appoint-title">\n  <div class="modal-in">\n    <button class="modal-x" type="button" data-close aria-label="Close">×</button>\n    <span class="logo-badge" aria-hidden="true"></span>\n    <p class="tag mono">Fix an Appointment</p>\n    <h2 class="h-md" id="appoint-title">Call the clinic to book</h2>\n    <p class="appoint-num" id="appoint-num">' + telDisp + '</p>\n' +
      '    <div class="row-actions">\n      <button class="btn btn-bone" type="button" id="appoint-copy">Copy number</button>\n      <a class="btn btn-line" href="https://wa.me/' + wa + '?text=' + waText + '" target="_blank" rel="noopener">Book on WhatsApp</a>\n      <a class="btn btn-red" href="tel:' + tel + '" data-direct>Call now</a>\n    </div>\n' +
      '    <div class="appoint-qr"><div class="qr-code" data-qr></div><p>On a computer? Scan this with your phone camera and it dials the clinic.</p></div>\n    <p class="appoint-note">' + esc(place) + ', ' + esc(D.city) + '.</p>\n  </div>\n</dialog>\n\n');
    h = swap(h, '<dialog class="modal modal-wide" id="dlg-profile"', '<dialog class="modal modal-read"', '');
    h = swap(h, '<template id="article-1"', '<dialog class="modal modal-wide modal-gal"', ARTICLES);
    h = h.replace('<div hidden aria-hidden="true"><img alt="" loading="lazy" src="assets/doc-suit.webp" data-n="doc-suit"><img alt="" loading="lazy" src="assets/doc-painted.webp" data-n="doc-painted"></div>', '');
    h = h.replace(/window\.GALLERY = \[[\s\S]*?\];/, 'window.GALLERY = [];');

    /* ---------- script settings and the map pin ---------- */
    h = h.replace("clinicQuery: 'Divine Superspeciality Clinic Jagamara Bhubaneswar'", 'clinicQuery: ' + JSON.stringify((D.clinic || D.name) + ' ' + D.address));
    h = h.replace("youtubeId: 'zG9FXzQheIQ'", "youtubeId: ''");
    h = all(h, 'ChIJmZWecKWnGToRguUrYbVEPno', D.placeId);
    h = h.replace('P2(85.82, 20.3)', 'P2(' + D.lng + ', ' + D.lat + ')');
    h = h.replace("'JAGAMARA, BHUBANESWAR'", JSON.stringify((D.area.split(',')[0] + ', ' + D.city).toUpperCase()));
    if (!odisha) { h = h.replace('var home = I.inside(I.ODISHA, lon, lat)', 'var home = false'); h = all(h, 'eastern and northern India, including Odisha', 'eastern and northern India'); }

    /* ---------- leftover names, numbers, places ---------- */
    h = h.replace("'Query for Prof. Premananda Patnaik'", JSON.stringify('Query for ' + D.name));
    h = h.replace("'Video of Prof. Premananda Patnaik'", JSON.stringify('Video of ' + D.name));
    h = h.replace("'Map to Divine Superspeciality Clinic'", JSON.stringify('Map to ' + place));
    h = all(h, 'Prof.%20Premananda%20Patnaik', encodeURIComponent(D.name));
    h = all(h, 'Prof. Premananda Patnaik', D.name);
    h = all(h, 'Premananda Patnaik', D.name);
    h = all(h, 'Prof. Patnaik’s', poss);
    h = all(h, "Prof. Patnaik's", poss);
    h = all(h, 'Prof. Patnaik', ref);
    h = all(h, 'Divine Superspeciality Clinic, Jagamara', place);
    h = all(h, 'Divine Superspeciality Clinic', place);
    h = all(h, '+919827676286', tel);
    h = all(h, '+91 98276 76286', telDisp);
    h = all(h, '919827676286', wa);
    h = all(h, '98276 76286', local);

    /* ---------- images: shared design pictures load from the original site ---------- */
    h = all(h, "url('assets/clinic-logo.webp')", "url('" + MONO + "')");
    h = all(h, 'src="assets/', 'crossorigin="anonymous" src="' + SRC + 'assets/');
    h = all(h, 'href="assets/', 'href="' + SRC + 'assets/');
    h = all(h, "url('assets/", "url('" + SRC + "assets/");
    return h;
  }

  if (typeof module !== 'undefined' && module.exports) { module.exports = transform; return; }

  var D = root.DOCTOR;
  function fail() {
    document.body.innerHTML = '<div style="font:16px/1.5 system-ui,sans-serif;color:#EFEBE3;background:#060709;min-height:100vh;display:grid;place-items:center;text-align:center;padding:24px"><div><h1 style="font-weight:600">' + esc(D.name) + '</h1><p>' + esc(D.role) + ', ' + esc(D.city) + '</p><p><a style="color:#FF4D61" href="tel:+91' + D.phone + '">Call +91 ' + D.phone + '</a></p></div></div>';
  }
  fetch(SRC, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (html) {
    var out = transform(html, D);
    document.open(); document.write(out); document.close();
  }).catch(fail);
})(typeof window !== 'undefined' ? window : this);
