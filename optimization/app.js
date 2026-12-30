const $=id=>document.getElementById(id);
let selected=[];
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
// Replays one recorded, offline project scenario without a remote service.
const sample = fetch('/optimization/sample.json', {credentials:'same-origin'}).then(async response=>{
  if(!response.ok) throw new Error('预览暂时不可用');
  return response.json();
});
async function getJson(url){
  const data=await sample;
  if(url==='/api/v1/optimization/data-summary') return data.summary;
  if(url==='/api/v1/optimization/preview') return data.result;
  throw new Error('预览暂时不可用');
}
function showSummary(s){$('status').innerHTML=[['地点',s.synthetic_places],['道路',s.roads],['天气','未启用'],['AI审查','未启用']].map(x=>`<div><b>${esc(x[1])}</b><span>${esc(x[0])}</span></div>`).join('');$('candidate-note').textContent='当前仅展示仿真地点，结果不可视为真实地点或道路'}
function renderCandidates(s){$('candidates').innerHTML=(s.candidate_places||[]).map(p=>`<label class="candidate"><input class="place-choice" type="checkbox" value="${p.id}" checked><h3>${esc(p.name)}</h3><p>${esc(p.category)} · ${esc(p.indoor_type||'unknown')} · ${esc(p.suggested_duration||90)}分钟</p><p class="muted">门票 ${esc(p.ticket_price_cny)} 元</p></label>`).join('');$('candidate-note').textContent=`${s.candidate_places?.length||0} 个仿真候选`}
function renderPlans(d){$('run').textContent=`${d.solution_status} · ${d.run_id}`;$('plans').innerHTML=(d.plans||[]).map((p,i)=>{const b=p.budget_breakdown||{};const days=p.days||[];return `<article class="plan"><h3>${i===0?'推荐 · ':''}${esc(p.plan_type)} · ${esc(p.hotel?.name)}</h3><p class="muted">estimated 仿真估算</p><div class="metric"><span>评分</span><b>${esc(p.score)}</b></div><div class="metric"><span>总费用</span><b>${esc(b.actual_total_cost_cny)} 元</b></div><div class="bar"><i style="width:${Math.min(100,Number(b.actual_total_cost_cny||0)/2500*100)}%"></i></div><div class="metric"><span>剩余预算</span><b>${esc(b.remaining_budget_cny)} 元</b></div><div class="metric"><span>交通</span><b>${p.total_travel_minutes} 分钟 / ${p.total_distance_meters} 米</b></div>${days.map(day=>`<p class="muted">第${day.day}天 ${day.start_time}-${day.end_time} · ${(day.timeline||[]).map(x=>esc(x.name)).join(' → ')} · 利用率 ${Math.round(((day.total_visit_minutes+day.total_travel_minutes+day.total_meal_minutes+day.waiting_minutes)/840)*100)}%</p>`).join('')}</article>`}).join('')||'<p class="muted">暂无可行方案</p>';if(d.warnings?.length)$('error').textContent=d.warnings.join('；')}
async function init(){try{const {preset}=await sample;const s=await getJson('/api/v1/optimization/data-summary');for(const [name,value] of Object.entries(preset))$('form').elements.namedItem(name).value=value;$('form').elements.namedItem('weather').checked=false;showSummary(s);renderCandidates(s);document.querySelectorAll('.place-choice').forEach(el=>el.disabled=true);$('submit').disabled=false}catch(e){$('error').textContent=e.message}}
for(const field of $('form').querySelectorAll('input,select,button'))field.disabled=true;
$('form').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.target);$('error').textContent='';$('submit').textContent='计算中…';e.target.classList.add('loading');try{const d=await getJson('/api/v1/optimization/preview',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({destination:f.get('destination'),days:+f.get('days'),start_date:f.get('start_date')||null,total_budget_cny:+f.get('budget'),people_count:+f.get('people'),selected_place_ids:[...document.querySelectorAll('.place-choice:checked')].map(x=>+x.value),max_walk_minutes_per_day:+f.get('walk_day'),max_single_walk_minutes:+f.get('walk_single'),pace:f.get('pace'),include_weather:f.has('weather'),include_ai_review:f.has('ai'),run_amap_precheck:false,plan_limit:3})});renderPlans(d)}catch(err){$('error').textContent=err.message}finally{$('submit').textContent='生成预览';e.target.classList.remove('loading')}});init();
