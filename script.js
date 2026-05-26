const rows = [
  {sku:'Wireless Earbuds X12', current:'$29.99', band:'$21.99-$27.99', velocity:'High at $24.99', rec:'Test $24.99'},
  {sku:'GlowPod Mini Lamp', current:'$22.00', band:'$18.99-$24.99', velocity:'Rising', rec:'Hold $22 + coupon'},
  {sku:'FitMist Bottle', current:'$19.99', band:'$16.99-$21.99', velocity:'Promo-driven', rec:'Bundle at $29.99'},
  {sku:'DeskVac Pro', current:'$34.99', band:'$29.99-$39.99', velocity:'Stable', rec:'Watch Amazon spread'}
];
const body=document.getElementById('skuRows');
rows.forEach(r=>{
  const tr=document.createElement('tr');
  tr.innerHTML=`<td><b>${r.sku}</b></td><td>${r.current}</td><td>${r.band}</td><td><span class="tag">${r.velocity}</span></td><td>${r.rec}</td>`;
  body.appendChild(tr);
});
