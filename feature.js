/* Luxor Nile Cruise - "Design your Nile journey": pick route and add-ons, see the day-by-day itinerary, send it. */
window.FEATURE = (() => {
 const st = { r: 'la4', add: new Set(['balloon']) };
 const R = {
  la4: { ar: 'الأقصر ← أسوان · 4 ليالٍ', en: 'Luxor → Aswan · 4 nights', svc: 'c4', n: 4, days: [
   ['من مرسى علم إلى الأقصر بسيارة خاصة، الصعود للمركب والغداء، معبد الأقصر مساءً', 'Private car from Marsa Alam to Luxor, board, lunch, Luxor temple by night'],
   ['البر الغربي: وادي الملوك، معبد حتشبسوت، تمثالا ممنون، ثم الكرنك', 'West Bank: Valley of the Kings, Hatshepsut, the Colossi, then Karnak'],
   ['الإبحار إلى إسنا وإدفو، زيارة معبد حورس', 'Sail to Esna and Edfu, visit the temple of Horus'],
   ['كوم أمبو عند الغروب، ثم الوصول إلى أسوان', 'Kom Ombo at sunset, then arrive in Aswan'],
   ['أسوان: السد العالي ومعبد فيلة، والعودة إلى مرسى علم', 'Aswan: the High Dam and Philae, then back to Marsa Alam']] },
  al3: { ar: 'أسوان ← الأقصر · 3 ليالٍ', en: 'Aswan → Luxor · 3 nights', svc: 'c3', n: 3, days: [
   ['إلى أسوان بسيارة خاصة، الصعود للمركب، معبد فيلة', 'Private car to Aswan, board, Philae temple'],
   ['كوم أمبو وإدفو أثناء الإبحار', 'Kom Ombo and Edfu while sailing'],
   ['الأقصر: الكرنك ومعبد الأقصر', 'Luxor: Karnak and Luxor temple'],
   ['البر الغربي ووادي الملوك، والعودة إلى مرسى علم', 'West Bank and the Valley of the Kings, back to Marsa Alam']] },
  la7: { ar: 'ذهاب وعودة · 7 ليالٍ', en: 'Round trip · 7 nights', svc: 'c4', n: 7, days: [
   ['الوصول إلى الأقصر والصعود للمركب', 'Arrive in Luxor and board'], ['البر الغربي ووادي الملوك', 'West Bank and the Valley of the Kings'], ['الكرنك ومعبد الأقصر', 'Karnak and Luxor temple'], ['إسنا وإدفو', 'Esna and Edfu'], ['كوم أمبو', 'Kom Ombo'], ['أسوان: فيلة والسد العالي', 'Aswan: Philae and the High Dam'], ['يوم حر في أسوان، قرية نوبية', 'Free day in Aswan, Nubian village'], ['العودة إلى مرسى علم', 'Back to Marsa Alam']] }
 };
 const A = { balloon: { ar: 'البالون عند الشروق', en: 'Sunrise balloon', day: 1 }, abusimbel: { ar: 'أبو سمبل', en: 'Abu Simbel', day: -1 }, felucca: { ar: 'فلوكة الغروب', en: 'Sunset felucca', day: -2 }, honey: { ar: 'تجهيز شهر العسل', en: 'Honeymoon set-up', day: 0 }, guide: { ar: 'مرشد خاص', en: 'Private guide', day: null } };
 const L = {
  ar: { kick: 'صمّم رحلتك', title: 'رحلتك على النيل، <em>يومًا بيوم.</em>', sub: 'اختر المسار والإضافات، وشاهد البرنامج يتكوّن أمامك. ثم أرسله لنا لنرسل لك السعر.', route: 'المسار', adds: 'الإضافات', d: 'اليوم', name: 'الاسم', phone: 'واتساب', pax: 'المسافرون', send: 'أرسل البرنامج واطلب السعر', need: 'اكتب الاسم والرقم', ok: 'وصل البرنامج! رقم الطلب', wa: 'أرسله على واتساب' },
  en: { kick: 'Design your trip', title: 'Your Nile journey, <em>day by day.</em>', sub: 'Pick the route and extras and watch the plan take shape. Then send it to us for a price.', route: 'Route', adds: 'Extras', d: 'Day', name: 'Name', phone: 'WhatsApp', pax: 'Travellers', send: 'Send the plan, get a price', need: 'Add name and number', ok: 'Plan received! Request no.', wa: 'Send on WhatsApp' }
 };
 const itin = lang => { const r = R[st.r], k = lang === 'ar' ? 0 : 1; return r.days.map((d, i) => ({ t: d[k], x: [...st.add].filter(a => { const D = A[a].day; return D === i || (D < 0 && i === r.days.length + D) || (D === null && i === 1); }).map(a => A[a][lang]) })); };
 function draw(ctx) {
  const l = L[ctx.lang];
  ctx.$('#nlPlan').innerHTML = itin(ctx.lang).map((d, i) => `<li><span class="nl-n">${l.d} ${i + 1}</span><p>${d.t}</p>${d.x.map(x => `<em class="nl-x">+ ${x}</em>`).join('')}</li>`).join('');
 }
 return {
  render(ctx) {
   const l = L[ctx.lang];
   return `<div class="feat nl"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="nl-grid"><div class="nl-in">
    <p class="nl-lab">${l.route}</p><div class="nl-routes">${Object.entries(R).map(([k, r]) => `<button type="button" data-nr="${k}" class="${st.r === k ? 'on' : ''}">${ctx.nm(r)}</button>`).join('')}</div>
    <p class="nl-lab">${l.adds}</p><div class="chips">${Object.entries(A).map(([k, a]) => `<button type="button" class="chip ${st.add.has(k) ? 'on' : ''}" data-na="${k}">${ctx.nm(a)}</button>`).join('')}</div>
    <div class="fg"><label><span>${l.name}</span><input id="nlName"></label><label><span>${l.phone}</span><input id="nlPhone" dir="ltr" inputmode="tel"></label><label><span>${l.pax}</span><input id="nlPax" type="number" min="1" value="2" dir="ltr"></label></div>
    <button type="button" class="btn pri wide" id="nlSend">${l.send}</button><p class="err" id="nlErr" hidden>${l.need}</p><div class="nl-ok" id="nlOk" hidden></div>
   </div><ol class="nl-plan" id="nlPlan"></ol></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; draw(ctx);
   ctx.$$('[data-nr]').forEach(b => b.onclick = () => { st.r = b.dataset.nr; ctx.$$('[data-nr]').forEach(x => x.classList.toggle('on', x === b)); draw(ctx); });
   ctx.$$('[data-na]').forEach(b => b.onclick = () => { const k = b.dataset.na; st.add.has(k) ? st.add.delete(k) : st.add.add(k); b.classList.toggle('on'); draw(ctx); });
   $('#nlSend').onclick = () => {
    const l = L[ctx.lang], n = $('#nlName').value.trim(), ph = $('#nlPhone').value.replace(/\D/g, '');
    if (n.length < 2 || ph.length < 8) { $('#nlErr').hidden = false; return; }
    $('#nlErr').hidden = true;
    const r = R[st.r], plan = itin('en').map((d, i) => `Day ${i + 1}: ${d.t}${d.x.length ? ' + ' + d.x.join(', ') : ''}`).join('\n');
    const it = ctx.DB.add({ name: n, phone: ph, pax: +$('#nlPax').value || 2, nights: r.n, services: [r.svc, ...[...st.add].filter(a => ctx.C.services.some(s => s.id === a))], date: ctx.DB.off(14), source: 'website', notes: r.en + '\n' + plan });
    $('#nlOk').hidden = false; $('#nlOk').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa('Hello Luxor Nile Cruise, my plan (' + it.id + '): ' + r.en + '\n' + plan)}">${l.wa}</a>`;
   };
  }
 };
})();
