
let db={rows:[],seq:{}},page='home',selected=null,busy=false,lang=localStorage.getItem('lang')||'kh';const $=id=>document.getElementById(id);const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const t=(a,b)=>lang==='kh'?a:b;function statusLabel(s){return ({Pending:'ដាក់ចេញ',Processing:'បានប្រគល់',Completed:'បានទទួល'})[s]||s;}function theme(){officeMotionTheme();document.body.classList.toggle('light');localStorage.setItem('theme',document.body.classList.contains('light')?'light':'dark')}// v9.0.10: independent root tabs and in-app detail navigation (in memory only).
const navTrail=[];
const rootPages=new Set(['home','IN','OUT','calendar','reports','settings']);
function captureNav(){
 const filters=periodState[page]&&$('search')?{...readListState()}:null;
 const tables=Array.from(document.querySelectorAll('#main .registry-table-wrap'),el=>({left:el.scrollLeft,top:el.scrollTop}));
 return {page,recordId:db.rows[selected]?.id??null,kind:window.kind,returnPage,scrollX:window.scrollX,scrollY:window.scrollY,officePage,filters,calendar:officeCalendar,day:officeDay,reportPeriod,reportMode,tables};
}
function rememberNav(){navTrail.push(captureNav());if(navTrail.length>40)navTrail.shift();}
function canNavigate(){return !busy&&!screenLocked&&!document.querySelector('dialog[open]');}
function navigateRoot(p){
 if(!canNavigate()||!rootPages.has(p))return;
 if(page===p&&!navTrail.length)return;
 leaveDraft();draftFiles=[];navTrail.length=0;page=p;selected=null;officePage=1;render();window.scrollTo(0,0);
}
function go(p){if(!canNavigate())return;if(p==='home'){navigateRoot(p);return}if(p===page)return;rememberNav();leaveDraft();draftFiles=[];officePage=1;page=p;selected=null;render();window.scrollTo(0,0)}
function navTargetValid(target){return target&&(!['detail','edit'].includes(target.page)||target.recordId===null&&target.page==='edit'||db.rows.some(r=>r.id===target.recordId&&!r.deletedAt));}
function restoreNavScroll(target){
 document.querySelectorAll('#main .registry-table-wrap').forEach((el,i)=>{const pos=target.tables?.[i];if(pos){el.scrollLeft=pos.left;el.scrollTop=pos.top;}});
 window.scrollTo({left:target.scrollX,top:target.scrollY,behavior:'instant'});
}
function navBack(){
 if(!canNavigate()||page==='home')return;
 let target=navTrail.pop();while(target&&!navTargetValid(target))target=navTrail.pop();
 leaveDraft();draftFiles=[];
 if(!target){page='home';selected=null;officePage=1;navTrail.length=0;render();window.scrollTo(0,0);return}
 page=target.page;selected=target.recordId===null?null:db.rows.findIndex(r=>r.id===target.recordId);window.kind=target.kind;returnPage=target.returnPage;officePage=target.officePage;
 if(target.filters&&periodState[page])Object.assign(periodState[page],target.filters);
 officeCalendar=target.calendar;officeDay=target.day;reportPeriod=target.reportPeriod;reportMode=target.reportMode;
 if(page==='home')navTrail.length=0;
 officeMotionBack=true;render();restoreNavScroll(target);
}
function send(action,data={}){if(busy)return;busy=true;handle(action,data).catch(e=>{if(action==='save'&&page==='edit'){busy=false;setDraftBusy(false);$('notice').textContent=t('មិនអាចរក្សាទុកបាន៖ ','Save failed: ')+String(e);return}receive(db,String(e))});$('notice').textContent=action==='save'?t('កំពុងរក្សាទុកលិខិត…','Saving document…'):action==='backup'?t('កំពុងរៀបចំ Backup…','Preparing backup…'):'…';}function receive(d,error){db=d;busy=false;$('notice').textContent=error||'';render();if(error===t('បានរក្សាទុកលិខិត','Document saved'))officeMotionSuccess();motion22Notice(error)}function today(){let d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}const icons={star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/>',home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>',incoming:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',outgoing:'<path d="M12 15V3m-5 5 5-5 5 5M4 16v5h16v-5"/>',reports:'<path d="M4 20h16M7 16V9m5 7V4m5 12v-5"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/><circle cx="12" cy="12" r="8"/>',file:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',plus:'<path d="M12 5v14M5 12h14"/>',back:'<path d="m11 5-7 7 7 7M4 12h16"/>',edit:'<path d="m14 5 5 5M4 20l5-1L21 7l-5-5L4 14z"/>',attach:'<path d="m8 13 6-6a3 3 0 0 1 4 4l-8 8a5 5 0 0 1-7-7l8-8"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6m4-6v6"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',upload:'<path d="M12 15V3m-5 5 5-5 5 5M4 16v5h16v-5"/>',folder:'<path d="M3 6h7l2 2h9v12H3z"/>',check:'<path d="m5 12 4 4L19 6"/>'};
Object.assign(icons,{more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h2m4 0h2m-8 4h2"/>',filter:'<path d="M4 7h16M7 12h10M10 17h4"/>',table:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M10 9v11"/>',cards:'<rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/>'});
const ic=k=>'<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(icons[k]||icons.file)+'</svg>';
const statusClass=s=>({Pending:'pending',Processing:'processing',Completed:'completed'})[s]||'';
const cleanName=n=>String(n).replace(/^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|[0-9a-f]{32})-/i,'');
const btn=(label,action,icon='',cls='')=>'<button class="'+cls+'" onclick="'+action+'">'+(icon?ic(icon):'')+esc(label)+'</button>';
const empty=label=>'<div class="panel empty">'+ic('folder')+'<p>'+esc(label)+'</p></div>';
const head=(title,sub='')=>'<div class="pagehead"><div><h2>'+esc(title)+'</h2>'+(sub?'<p>'+esc(sub)+'</p>':'')+'</div></div>';
function directionIcon(type){const incoming=type==='IN',label=incoming?t('លិខិតចូល','Incoming'):t('លិខិតចេញ','Outgoing');return `<span class="direction-icon ${incoming?'direction-in':'direction-out'}" role="img" aria-label="${esc(label)}" title="${esc(label)}">${ic(incoming?'incoming':'outgoing')}</span>`;}
function cards(rows){return rows.length?rows.map(r=>{let i=db.rows.indexOf(r);return '<article class="record" tabindex="0" role="button" onclick="detail('+i+')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();detail('+i+')}" ><div class="recordtop"><span class="ref">'+esc(r.ref||r.id)+'</span><span class="pill '+statusClass(r.status)+'">'+esc(statusLabel(r.status))+'</span></div><h3>'+esc(r.subject)+'</h3><div class="recordmeta"><span>'+directionIcon(r.type)+' '+esc(r.date)+'</span><span>·</span><span>'+esc(r.org||'—')+'</span><span>·</span><span>'+ic('attach')+' '+(r.files||[]).length+'</span></div></article>'}).join(''):empty(t('មិនទាន់មានឯកសារ','No documents'))}
// Calendar grouping is a view only: stored dates, record IDs and attachments are unchanged.
// v7.3: view preferences and reporting only. No registry/schema/sync changes.
const listDefaults=()=>({year:'',month:'',query:'',status:'',org:'',from:'',to:'',kind:'',category:'',priority:'',classification:'',favorite:'',due:'',advanced:false});
const periodState={home:listDefaults(),IN:listDefaults(),OUT:listDefaults()};
let listView=localStorage.getItem('docregistry-list-view');
if(!['table','card'].includes(listView))listView=window.matchMedia('(min-width:800px)').matches?'table':'card';
const monthNamesKh=['មករា','កុម្ភៈ','មីនា','មេសា','ឧសភា','មិថុនា','កក្កដា','សីហា','កញ្ញា','តុលា','វិច្ឆិកា','ធ្នូ'];
const monthNamesEn=['January','February','March','April','May','June','July','August','September','October','November','December'];
const monthName=m=>(lang==='kh'?monthNamesKh:monthNamesEn)[Number(m)-1]||'';
function datePeriod(date){const a=/^(\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.exec(String(date||''));if(!a)return null;const d=new Date(a[0]+'T00:00:00Z');return !isNaN(d.getTime())&&d.toISOString().slice(0,10)===a[0]?{year:a[1],month:a[2]}:null}
function scopeRows(){return activeRows().filter(r=>page==='home'||r.type===page)}
function availableYears(rows){return [...new Set(rows.map(r=>datePeriod(r.date)?.year).filter(Boolean))].sort().reverse()}
const searchNorm=v=>String(v??'').normalize('NFC').replace(/[០-៩]/g,c=>String(c.charCodeAt(0)-0x17e0)).toLowerCase().trim();
function listOption(v,label,current){return `<option value="${esc(v)}" ${v===current?'selected':''}>${esc(label)}</option>`}
function listField(id,label,html){return `<div class="period-field"><label for="filter-${id}">${esc(label)}</label>${html}</div>`}
function periodControls(){
 const st=periodState[page],years=[...new Set([...availableYears(scopeRows()),...(st.year?[st.year]:[])])].sort().reverse();
 const sel=(id,items)=>`<select id="filter-${id}" onchange="filter()">${items.map(([v,l])=>listOption(v,l,st[id])).join('')}</select>`;
 const basic=listField('year',t('ឆ្នាំ','Year'),sel('year',[['',t('ឆ្នាំទាំងអស់','All years')],...years.map(y=>[y,y])]))+listField('month',t('ខែ','Month'),sel('month',[['',t('ខែទាំងអស់','All months')],...monthNamesEn.map((_,i)=>{const m=String(i+1).padStart(2,'0');return [m,monthName(m)]})]));
 const statuses=[['',t('ស្ថានភាពទាំងអស់','All statuses')],...['Pending','Processing','Completed'].map(s=>[s,statusLabel(s)])];
 let extra=listField('status',t('ស្ថានភាព','Status'),sel('status',statuses))+listField('org',t('ជូនទៅ / តាមរយៈ','Recipient / via'),`<input id="filter-org" value="${esc(st.org)}" oninput="filter()" placeholder="${esc(t('ឈ្មោះអង្គភាព ឬបុគ្គល','Organization or person'))}">`)+listField('from',t('ចាប់ពីថ្ងៃ','From date'),`<input type="date" id="filter-from" value="${esc(st.from)}" onchange="filter()">`)+listField('to',t('ដល់ថ្ងៃ','To date'),`<input type="date" id="filter-to" value="${esc(st.to)}" onchange="filter()">`)+(page==='home'?listField('kind',t('ចូល / ចេញ','Direction'),sel('kind',[['',t('ទាំងអស់','All types')],['IN',t('លិខិតចូល','Incoming')],['OUT',t('លិខិតចេញ','Outgoing')]])):'');
 extra+=listField('category',t('ប្រភេទលិខិត','Category'),sel('category',[['',t('ទាំងអស់','All')],...metaOptions('category',st.category,true).filter(([v])=>v)]))+listField('priority',t('អាទិភាព','Priority'),sel('priority',[['',t('ទាំងអស់','All')],...metaOptions('priority')]))+listField('classification',t('កម្រិតសម្ងាត់','Classification'),sel('classification',[['',t('ទាំងអស់','All')],...metaOptions('classification')]))+listField('favorite',t('លិខិតសំខាន់','Favorites'),sel('favorite',[['',t('ទាំងអស់','All')],['yes',t('បានសម្គាល់','Starred')]]))+listField('due',t('តាមដាន','Follow-up'),sel('due',[['',t('ទាំងអស់','All')],['due',t('ដល់ថ្ងៃតាមដាន','Due now')],['scheduled',t('មានកាលកំណត់','Scheduled')]]));
 return `<div id="advanced-fields" class="registry-filter-panel" ${st.advanced?'':'hidden'}><div class="registry-filter-heading"><h4>${t('ចម្រោះលិខិត','Filter documents')}</h4><button type="button" class="registry-text-button" onclick="resetPeriod()">${t('សម្អាតទាំងអស់','Clear all')}</button></div><div class="registry-filter-grid">${basic}${extra}</div><button type="button" class="registry-filter-done" onclick="toggleAdvanced()">${ic('check')}${t('រួចរាល់','Done')}</button></div><p id="filter-error" class="filter-error" role="alert" hidden></p>`;
}
function toggleAdvanced(){const st=periodState[page];if(!st)return;st.advanced=!st.advanced;$('advanced-fields').hidden=!st.advanced;$('advanced-toggle').setAttribute('aria-expanded',String(st.advanced));if(!st.advanced)$('advanced-toggle').focus({preventScroll:true});else motion22Play($('advanced-fields'),'motion22-disclose');}

function setListView(view){if(!['table','card'].includes(view)||!periodState[page])return;const changed=view!==listView;listView=view;localStorage.setItem('docregistry-list-view',view);for(const k of ['table','card'])$('view-'+k)?.setAttribute('aria-pressed',String(k===view));filter();if(changed)motion22List();}
function readListState(){const st=periodState[page];if(!st)return null;st.query=$('search').value;for(const key of ['year','month','status','org','from','to','kind','category','priority','classification','favorite','due'])if($('filter-'+key))st[key]=$('filter-'+key).value;return st;}
function badDateRange(st){return Boolean((st.from&&!datePeriod(st.from))||(st.to&&!datePeriod(st.to))||(st.from&&st.to&&st.from>st.to))}
function filterRows(rows,st){
 if(badDateRange(st))return [];
 const tokens=searchNorm(st.query).split(/\s+/).filter(Boolean),org=searchNorm(st.org);
 return rows.filter(r=>{const p=datePeriod(r.date);if(st.year&&p?.year!==st.year||st.month&&p?.month!==st.month||st.status&&r.status!==st.status||st.kind&&r.type!==st.kind)return false;if((st.from||st.to)&&!p)return false;if(st.from&&r.date<st.from||st.to&&r.date>st.to)return false;
 if(st.category&&metaValue(r,'category')!==st.category||st.priority&&metaValue(r,'priority')!==st.priority||st.classification&&metaValue(r,'classification')!==st.classification||st.favorite==='yes'&&!r.favorite||st.due==='due'&&!isDue(r)||st.due==='scheduled'&&!datePeriod(r.followUp))return false;
 if(org&&!searchNorm([r.org,r.via].join(' ')).includes(org))return false;
 const hay=searchNorm([r.id,r.ref,r.subject,r.org,r.via,r.note,r.searchText,metaLabel(r,'category'),metaLabel(r,'priority'),r.date,r.type,r.status,statusLabel(r.status),...(r.files||[]).map(cleanName)].join(' '));return tokens.every(q=>hay.includes(q));});
}
function tableCards(rows){return `<div class="registry-table-wrap"><table class="registry-table"><colgroup><col class="registry-col-ref"><col class="registry-col-subject"><col class="registry-col-date"><col class="registry-col-recipient"><col class="registry-col-status"><col class="registry-col-files"><col class="registry-col-view"></colgroup><thead><tr><th>${t('លេខលិខិត','Reference')}</th><th>${t('កម្មវត្ថុ','Subject')}</th><th>${t('កាលបរិច្ឆេទ','Date')}</th><th>${t('ជូនទៅ','Recipient')}</th><th>${t('ស្ថានភាព','Status')}</th><th>${t('ភ្ជាប់','Files')}</th><th><span class="sr-only">${t('មើល','View')}</span></th></tr></thead><tbody>${rows.map(r=>{const i=db.rows.indexOf(r);return `<tr><td><button class="table-ref" onclick="detail(${i})">${esc(r.ref||r.id)}</button></td><td class="table-subject">${esc(r.subject)}<small class="table-direction">${directionIcon(r.type)}</small></td><td class="nowrap">${esc(r.date)}</td><td>${esc(r.org||'—')}</td><td><span class="pill ${statusClass(r.status)}">${esc(statusLabel(r.status))}</span></td><td>${(r.files||[]).length}</td><td><button class="table-open" onclick="detail(${i})" title="${esc(t('មើលព័ត៌មានលិខិត','View document'))}" aria-label="${esc(t('មើល ','View ')+(r.ref||r.id))}">${ic('eye')}</button></td></tr>`}).join('')}</tbody></table></div>`;}
function listRecords(rows){return listView==='table'?tableCards(rows):cards(rows)}
document.addEventListener('click',e=>{const menu=$('registry-more');if(menu?.open&&!menu.contains(e.target))menu.open=false;});
document.addEventListener('keydown',e=>{const menu=$('registry-more');if(e.key==='Escape'&&menu?.open){menu.open=false;menu.querySelector('summary')?.focus();}});
function listToolbar(){return `<div class="list-toolbar clean-list-toolbar"><div id="period-summary" class="period-summary" role="status"></div><div class="registry-toolbar-actions"><div class="view-switch" role="group" aria-label="${esc(t('របៀបបង្ហាញ','Display mode'))}">${[['table','table',t('តារាង','Table')],['card','cards',t('កាត','Cards')]].map(([v,i,l])=>`<button type="button" id="view-${v}" aria-pressed="${listView===v}" title="${esc(l)}" aria-label="${esc(l)}" onclick="setListView('${v}')">${ic(i)}</button>`).join('')}</div><details class="registry-more" id="registry-more"><summary title="${esc(t('ជម្រើសបន្ថែម','More options'))}" aria-label="${esc(t('ជម្រើសបន្ថែម','More options'))}">${ic('more')}</summary><div class="registry-more-menu">${officeListExtras()}</div></details></div></div>`;}
function filter(){const st=readListState();if(!st)return;const all=scopeRows(),rows=filterRows(all,st),bad=badDateRange(st),err=$('filter-error');err.hidden=!bad;err.textContent=bad?t('ចន្លោះកាលបរិច្ឆេទមិនត្រឹមត្រូវ។ ថ្ងៃចាប់ផ្តើមត្រូវមុន ឬស្មើថ្ងៃបញ្ចប់។','Invalid date range. Start date must be on or before end date.'):'';const count=['year','month','status','org','from','to','kind','category','priority','classification','favorite','due'].filter(k=>st[k]).length;$('advanced-count').hidden=!count;$('advanced-count').textContent=count;$('advanced-toggle').classList.toggle('has-filters',!!count);$('registry-filter-summary').hidden=!count;$('registry-filter-description').textContent=[st.year,st.month?monthName(st.month):'',count?t('ចម្រោះ៖ ','Filters: ')+count:''].filter(Boolean).join(' · ');$('period-summary').textContent=(rows.length===all.length?String(all.length):rows.length+' / '+all.length)+' '+t('លិខិត','documents');for(const id of ['export-filtered','export-excel','export-pdf'])$(id).disabled=bad||!rows.length;$('results').classList.remove('motion22-list');$('results').innerHTML=bad?'':officePagination(rows);}
function resetPeriod(){const st=periodState[page];if(!st)return;const open=st.advanced;Object.assign(st,listDefaults(),{advanced:open});$('search').value='';for(const k of ['year','month','status','org','from','to','kind','category','priority','classification','favorite','due'])if($('filter-'+k))$('filter-'+k).value='';officePage=1;filter();}

function sortedReportRows(rows){return [...rows].sort(compareDocumentDates);}
function csvData(rows){const cols=['id','type','date','ref','org','via','subject','status','note','category','priority','classification','favorite','followUp','searchText'];const cell=x=>'"'+String(x??'').replace(/^[\s\uFEFF]*[=+@\-\t\r]/,"'$&").replace(/"/g,'""')+'"';return '\uFEFF'+[cols.join(','),...rows.map(r=>cols.map(k=>cell(k==='status'?statusLabel(r[k]):r[k])).join(','))].join('\r\n');}
function exportRows(rows,name){download(new Blob([csvData(sortedReportRows(rows))],{type:'text/csv;charset=utf-8'}),name+'.csv');}
function exportFiltered(){const st=readListState();if(!st||badDateRange(st))return;const rows=filterRows(scopeRows(),st);if(rows.length)exportRows(rows,'registry-'+page+'-'+(st.year||'all-years')+'-'+(st.month||'all-months')+'-'+today());}
function reportPeriodRows(period){const keys=new Set(reportMonthData(period).map(m=>m.key));return activeRows().filter(r=>{const p=datePeriod(r.date);return p&&keys.has(p.year+'-'+p.month);});}
function exportReportPeriod(){exportRows(reportPeriodRows(reportPeriod),'registry-'+reportPeriod+'-'+today());}
function dashboardOverview(){
 const now=today().slice(0,7),months=reportMonthData('rolling').slice(-6),current=months[5],last=months[4],s=reportSummary(months),inc=activeRows().filter(r=>r.type==='IN').length,out=activeRows().filter(r=>r.type==='OUT').length,open=activeRows().filter(r=>r.status!=='Completed').length;
 const totals=[[t('លិខិតចូល','Incoming'),inc,'incoming','incoming',t('ខែនេះ៖ ','This month: ')+current.incoming,'IN'],[t('លិខិតចេញ','Outgoing'),out,'outgoing','outgoing',t('ខែនេះ៖ ','This month: ')+current.outgoing,'OUT'],[t('កំពុងដំណើរការ','Open documents'),open,'clock','open',t('មិនទាន់បានទទួល','Not completed'),''],[t('លិខិតសរុប','Total documents'),activeRows().length,'file','total',t('ខែនេះ៖ ','This month: ')+current.total,'']];
 const tiles=totals.map(([label,value,icon,cls,note,target])=>{const tag=target?'button':'div',action=target?` type="button" onclick="go('${target}')" aria-label="${esc(label+' · '+value+' · '+note)}"`:'';return `<${tag} class="tile dash-tile dash-${cls}${target?' dash-clickable':''}"${action}><div class="tiletop"><span class="tileicon">${ic(icon)}</span>${target?'<span class="dash-arrow" aria-hidden="true">↗</span>':''}</div><b data-motion-number="${value}">${value}</b><span class="dash-tile-label">${label}</span><small>${note}</small></${tag}>`}).join('');
 const max=Math.max(1,...months.flatMap(m=>[m.incoming,m.outgoing])),step=Math.max(1,Math.ceil(max/4)),ceiling=step*4;
 const axis=Array.from({length:5},(_,i)=>`<span style="bottom:${i*25}%">${i*step}</span>`).join('');
 const grid=Array.from({length:5},(_,i)=>`<i style="bottom:${i*25}%" class="${i===0?'baseline':''}"></i>`).join('');
 const bars=months.map(m=>`<button type="button" class="activity-month ${m.key===now?'is-current':''}" data-motion-month="${esc(m.key)}" data-chart-info="${esc(m.label+' · '+t('ចូល','Incoming')+': '+m.incoming+' · '+t('ចេញ','Outgoing')+': '+m.outgoing+' · '+t('សរុប','Total')+': '+m.total)}" aria-label="${esc(m.label+' · '+t('ចូល','Incoming')+': '+m.incoming+' · '+t('ចេញ','Outgoing')+': '+m.outgoing+' · '+t('សរុប','Total')+': '+m.total)}" aria-pressed="false"><div class="activity-pair" aria-hidden="true">${['incoming','outgoing'].map(k=>{const v=m[k],label=k==='incoming'?t('ចូល','Incoming'):t('ចេញ','Outgoing');return `<div class="activity-slot ${k}" style="--bar-height:${v/ceiling*100}%" title="${esc(m.label+' · '+label+': '+v)}" role="img" aria-label="${esc(label+': '+v)}">${v?`<span class="activity-bar"></span><span class="activity-number">${v}</span>`:''}</div>`}).join('')}</div></button>`).join('');
 const labels=months.map(m=>`<div class="activity-month-label ${m.key===now?'is-current':''}">${esc(m.month+'/'+m.year.slice(-2))}</div>`).join('');
 const delta=current.total-last.total;
 const trend=delta>0?'+'+delta:delta<0?'−'+Math.abs(delta):'0';
 const previous=t('ខែមុន៖ ','Previous month: ');
 const metrics=[[t('លិខិតខែនេះ','This month'),current.total,previous+last.total,'mini-month','file'],[t('លិខិតចូល','Incoming'),current.incoming,previous+last.incoming,'mini-in','incoming'],[t('លិខិតចេញ','Outgoing'),current.outgoing,previous+last.outgoing,'mini-out','outgoing'],[t('មធ្យម ៦ ខែ','6-month average'),(s.total/6).toFixed(1),t('សរុប៖ ','Total: ')+s.total,'mini-total','reports']];
 const metricStrip=`<div class="dash-metric-strip">${metrics.map(([label,value,note,cls,icon])=>`<div class="dash-metric-card ${cls}"><div class="activity-metric-head"><span>${label}</span><i>${ic(icon)}</i></div><strong>${value}</strong><small>${note}</small></div>`).join('')}</div>`;
 return `<section class="dash-overview"><div class="dash-hero"><span class="motion-gold-sweep" aria-hidden="true"></span><div class="dash-brand"><div class="dash-brand-copy"><div class="dash-party">${t('ផ្ទាំងគ្រប់គ្រង','Office dashboard')}</div><h2>${t('ទិដ្ឋភាពទូទៅ','Workspace overview')}</h2><div class="dash-kicker">${esc(monthName(now.slice(5))+' '+now.slice(0,4))}</div></div></div><div class="dash-hero-actions">${btn(t('ចុះលិខិតចូល','New incoming'),"edit(null,'IN')",'plus','primary')}${btn(t('ចុះលិខិតចេញ','New outgoing'),"edit(null,'OUT')",'plus')}</div></div><div class="grid dash-grid">${tiles}</div><div class="dash-layout"><section class="panel dash-panel chart-panel"><div class="dash-panel-title"><div><h3>${t('សកម្មភាព ៦ ខែចុងក្រោយ','Last 6 months')}</h3><p class="muted">${t('គិតតាមកាលបរិច្ឆេទលិខិត','By document date')} · ${months[0].key} – ${months[5].key}</p></div>${btn(t('របាយការណ៍','Reports'),"go('reports')",'reports')}</div>${metricStrip}<div class="activity-chart-card"><div class="activity-chart-head"><div><h4>${t('ចំនួនលិខិតតាមខែ','Documents by month')}</h4><p class="muted">${t('ចំនួនសរុប ៦ ខែ៖ ','6-month total: ')}<b>${s.total}</b></p></div><div class="report-legend"><span><i class="swatch swatch-in"></i>${t('ចូល','Incoming')}</span><span><i class="swatch swatch-out"></i>${t('ចេញ','Outgoing')}</span></div></div><div class="activity-chart" role="group" aria-label="${esc(t('ស្ថិតិ ៦ ខែចុងក្រោយ','Six-month document statistics'))}"><div class="activity-axis" aria-hidden="true">${axis}</div><div class="activity-plot"><div class="activity-grid" aria-hidden="true">${grid}</div>${bars}</div><div></div><div class="activity-labels">${labels}</div></div><div class="motion-chart-info" id="motion-chart-info" role="status" aria-live="polite" data-default="${esc(t('ចុចលើខែ ដើម្បីមើលចំនួនលិខិត','Select a month to see its document counts'))}">${t('ចុចលើខែ ដើម្បីមើលចំនួនលិខិត','Select a month to see its document counts')}</div><div class="activity-footer"><span><i class="activity-current-dot"></i>${t('ខែបច្ចុប្បន្ន','Current month')}</span><span>${t('ខែនេះធៀបនឹងខែមុន៖ ','This month vs previous: ')}<b>${trend}</b></span></div></div></section></div></section>`;
}
function directionRegistryHeader(isIn){
 const rows=scopeRows(),month=today().slice(0,7),inMonth=rows.filter(r=>String(r.date||'').slice(0,7)===month).length,open=rows.filter(r=>r.status!=='Completed').length;
 const title=isIn?t('បញ្ជីលិខិតចូល','Incoming documents'):t('បញ្ជីលិខិតចេញ','Outgoing documents');
 return `<section class="direction-registry-header ${isIn?'registry-tone-in':'registry-tone-out'}"><div class="pagehead direction-pagehead"><div class="direction-title"><span class="direction-page-icon" aria-hidden="true">${ic(isIn?'incoming':'outgoing')}</span><div class="direction-title-copy"><h2>${title}</h2><p>${esc(monthName(month.slice(5))+' '+month.slice(0,4))}</p></div></div>${btn(isIn?t('ចុះលិខិតចូល','New incoming'):t('ចុះលិខិតចេញ','New outgoing'),isIn?"edit(null,'IN')":"edit(null,'OUT')",'plus','primary direction-add')}</div><div class="direction-metrics" aria-label="${esc(t('ស្ថិតិទាំងអស់ មិនគិតតាមចម្រោះ','All documents, before filters'))}"><div class="direction-metric"><span>${t('សរុប','Total')}</span><strong>${rows.length}</strong></div><div class="direction-metric"><span>${t('ខែនេះ','This month')}</span><strong>${inMonth}</strong></div><div class="direction-metric"><span>${t('កំពុងដំណើរការ','Open')}</span><strong>${open}</strong></div></div></section>`;
}
function renderRegistryPage(){const st=periodState[page],isHome=page==='home',isIn=page==='IN';return (isHome?dashboardOverview()+agendaHome():directionRegistryHeader(isIn))+`<section id="registry-section" class="clean-registry${isHome?'':' direction-registry '+(isIn?'registry-tone-in':'registry-tone-out')}">${isHome?`<div class="registry-heading"><h3>${t('បញ្ជីឯកសារ','Document registry')}</h3></div>`:''}<div class="registry-controls"><div class="registry-search-row"><div class="searchbox">${ic('search')}<input id="search" type="search" aria-label="${esc(t('ស្វែងរកលិខិត','Search documents'))}" placeholder="${esc(t('ស្វែងរកលិខិត…','Search documents…'))}" value="${esc(st.query)}" oninput="officePage=1;filter()"></div><button type="button" id="advanced-toggle" aria-controls="advanced-fields" aria-expanded="${st.advanced}" aria-label="${esc(t('ចម្រោះលិខិត','Filter documents'))}" title="${esc(t('ចម្រោះលិខិត','Filter documents'))}" onclick="toggleAdvanced()">${ic('filter')}<span class="registry-filter-label">${t('ចម្រោះ','Filter')}</span><span class="filter-count" id="advanced-count" hidden></span></button></div>${periodControls()}<div id="registry-filter-summary" class="registry-filter-summary" hidden><span id="registry-filter-description"></span><button type="button" class="registry-text-button" onclick="resetPeriod()">${t('សម្អាត','Clear')}</button></div>${listToolbar()}</div><div id="results"></div></section>`;}


// Sort by document date descending; numeric reference is the tie-breaker. Never reorder stored rows.
function referenceNumber(r){
  const normalize=v=>String(v??'').replace(/[០-៩]/g,c=>String(c.charCodeAt(0)-0x17e0));
  const ref=normalize(r.ref).trim();
  const raw=ref ? ref.match(/\d+/)?.[0] : normalize(r.id).match(/(?:^|[-/])(\d+)$/)?.[1];
  return raw===undefined?null:raw.replace(/^0+(?=\d)/,'');
}
function compareReferences(a,b){
  const x=referenceNumber(a),y=referenceNumber(b);
  if(x!==null&&y!==null){const n=y.length-x.length||(y>x?1:y<x?-1:0);if(n)return n;}
  else if(x!==null)return -1;else if(y!==null)return 1;
  return String(b.date??'').localeCompare(String(a.date??''));
}
function compareDocumentDates(a,b){
  const x=datePeriod(a.date),y=datePeriod(b.date);
  if(x&&y){const d=String(b.date).localeCompare(String(a.date));if(d)return d;}
  else if(x||y)return x?-1:1;
  return compareReferences(a,b);
}
function groupedCards(rows){if(!rows.length)return empty(t('មិនមានឯកសារត្រូវនឹងការស្វែងរក','No matching documents'));const years=new Map(),unknown=[];for(const r of rows){const p=datePeriod(r.date);if(!p){unknown.push(r);continue}if(!years.has(p.year))years.set(p.year,new Map());const months=years.get(p.year);if(!months.has(p.month))months.set(p.month,[]);months.get(p.month).push(r)}const count=n=>'<span class="period-count">'+n+' '+t('លិខិត','documents')+'</span>';const sorted=rs=>[...rs].sort(compareDocumentDates);let html=[...years.keys()].sort().reverse().map(y=>{const months=years.get(y),total=[...months.values()].reduce((n,rs)=>n+rs.length,0);return '<section class="year-group"><div class="year-heading"><h3>'+t('ឆ្នាំ ','Year ')+esc(y)+'</h3>'+count(total)+'</div>'+[...months.keys()].sort().reverse().map(m=>'<section class="month-group"><div class="month-heading"><h4>'+t('ខែ ','')+monthName(m)+'</h4>'+count(months.get(m).length)+'</div><div class="month-records">'+listRecords(sorted(months.get(m)))+'</div></section>').join('')+'</section>'}).join('');if(unknown.length)html+='<section class="year-group"><div class="year-heading"><h3>'+t('មិនមានកាលបរិច្ឆេទត្រឹមត្រូវ','Unclassified dates')+'</h3>'+count(unknown.length)+'</div><div class="month-records">'+listRecords(sorted(unknown))+'</div></section>';return html}

// v7.2 reporting is read-only: it never changes registry records or sync metadata.
let reportPeriod=String(new Date().getFullYear()),reportMode='both';
function reportMonthData(period=reportPeriod){
  const now=new Date();const rolling=period==='rolling';
  const months=Array.from({length:12},(_,i)=>{
    const d=rolling?new Date(now.getFullYear(),now.getMonth()-11+i,1):new Date(Number(period),i,1);
    const year=String(d.getFullYear()),month=String(d.getMonth()+1).padStart(2,'0');
    return {key:year+'-'+month,year,month,label:monthName(month)+' '+year,incoming:0,outgoing:0,total:0};
  });
  const index=new Map(months.map(m=>[m.key,m]));
  for(const row of activeRows()){const p=datePeriod(row.date);const m=p&&index.get(p.year+'-'+p.month);if(!m)continue;if(row.type==='IN')m.incoming++;else if(row.type==='OUT')m.outgoing++;m.total=m.incoming+m.outgoing;}
  return months;
}
function reportSummary(months){const inc=months.reduce((n,m)=>n+m.incoming,0),out=months.reduce((n,m)=>n+m.outgoing,0);return {inc,out,total:inc+out,avg:(inc+out)/12,busiest:months.reduce((a,b)=>b.total>a.total?b:a,months[0])};}
function reportChart(months,mode='both'){
  const series=mode==='both'?['incoming','outgoing']:[mode];
  const max=Math.max(1,...months.flatMap(m=>series.map(s=>m[s]))),step=Math.max(1,Math.ceil(max/4)),ceiling=step*4;
  const left=45,group=57,w=left+12*group+15,base=210,h=168;
  const grid=Array.from({length:5},(_,i)=>{const y=base-i*h/4;return `<line x1="${left}" y1="${y}" x2="${w-15}" y2="${y}" class="report-gridline"/><text x="${left-8}" y="${y+4}" text-anchor="end" class="report-axis">${i*step}</text>`}).join('');
  const bars=months.map((m,i)=>{const center=left+i*group+group/2;return series.map((s,j)=>{const bw=series.length===2?17:27,x=series.length===2?center-19+j*21:center-bw/2,v=m[s],bh=v/ceiling*h,y=base-bh;return `<g><title>${esc(m.label)} · ${s==='incoming'?t('ចូល','Incoming'):t('ចេញ','Outgoing')}: ${v}</title><rect class="bar-${s}" x="${x}" y="${y}" width="${bw}" height="${bh}" rx="3"/>${v?`<text x="${x+bw/2}" y="${y-6}" text-anchor="middle" class="report-value">${v}</text>`:''}</g>`}).join('')+`<text x="${center}" y="${base+20}" text-anchor="middle" class="report-axis">${m.month}/${m.year.slice(-2)}</text>`}).join('');
  return `<div class="report-chart-scroll"><svg class="report-chart" viewBox="0 0 ${w} 243" role="img" aria-label="${esc(t('ក្រាបស្ថិតិប្រចាំខែ','Monthly document counts'))}">${grid}${bars}</svg></div>`;
}
function reportDonut(s){const pct=s.total?s.inc/s.total*100:0;return `<div class="report-donut-wrap"><svg class="report-donut" viewBox="0 0 160 160" role="img" aria-label="${esc(t('ចូល ','Incoming ')+s.inc+' · '+t('ចេញ ','Outgoing ')+s.out)}"><circle cx="80" cy="80" r="62" class="donut-track"/><circle cx="80" cy="80" r="62" class="donut-out" pathLength="100" stroke-dasharray="${s.total?100:0} 100" transform="rotate(-90 80 80)"/><circle cx="80" cy="80" r="62" class="donut-in" pathLength="100" stroke-dasharray="${pct} 100" transform="rotate(-90 80 80)"/><text x="80" y="80" text-anchor="middle" class="donut-total">${s.total}</text><text x="80" y="99" text-anchor="middle" class="report-axis">${t('សរុប','Total')}</text></svg><div class="report-donut-legend"><div><i class="swatch swatch-in"></i>${t('លិខិតចូល','Incoming')}<b>${s.inc} · ${pct.toFixed(1)}%</b></div><div><i class="swatch swatch-out"></i>${t('លិខិតចេញ','Outgoing')}<b>${s.out} · ${s.total?(100-pct).toFixed(1):'0.0'}%</b></div></div></div>`;}
function reportTable(months,s){return `<div class="panel report-table-panel"><div class="report-table-title"><h3>${t('តារាងស្ថិតិប្រចាំខែ','Monthly breakdown')}</h3></div><table class="annual-table"><thead><tr><th>${t('ខែ','Month')}</th><th>${t('ចូល','Incoming')}</th><th>${t('ចេញ','Outgoing')}</th><th>${t('សរុប','Total')}</th></tr></thead><tbody>${months.map(m=>`<tr><td>${esc(m.label)}</td><td>${m.incoming}</td><td>${m.outgoing}</td><td>${m.total}</td></tr>`).join('')}</tbody><tfoot><tr><th>${t('សរុប','Total')}</th><td>${s.inc}</td><td>${s.out}</td><td>${s.total}</td></tr></tfoot></table></div>`;}
function printAnnualReport(){if(page==='reports')window.print();}
function renderAnnualReport(){
 const months=reportMonthData(),s=reportSummary(months),years=[...new Set([String(new Date().getFullYear()),...availableYears(activeRows()),...(reportPeriod==='rolling'?[]:[reportPeriod])])].sort().reverse();
 const periodLabel=reportPeriod==='rolling'?t('១២ ខែចុងក្រោយ','Last 12 months')+' · '+months[0].key+' – '+months[11].key:t('ឆ្នាំ ','Year ')+reportPeriod;
 const opts=years.map(y=>`<option value="${esc(y)}" ${reportPeriod===y?'selected':''}>${esc(y)}</option>`).join('')+`<option value="rolling" ${reportPeriod==='rolling'?'selected':''}>${t('១២ ខែចុងក្រោយ','Last 12 months')}</option>`;
 const tiles=[[t('លិខិតចូល','Incoming'),s.inc,'incoming'],[t('លិខិតចេញ','Outgoing'),s.out,'outgoing'],[t('លិខិតសរុប','Total documents'),s.total,'file'],[t('មធ្យមក្នុងមួយខែ','Monthly average'),s.avg.toFixed(1),'clock']].map(a=>`<div class="tile report-tile"><div class="tiletop"><span>${a[0]}</span><span class="tileicon">${ic(a[2])}</span></div><b>${a[1]}</b></div>`).join('');
 const modes=[['both',t('ទាំងពីរ','Both')],['incoming',t('ចូល','Incoming')],['outgoing',t('ចេញ','Outgoing')],['separate',t('ក្រាបដាច់ដោយឡែក','Separate charts')]];
 const charts=reportMode==='separate'?`<div class="separate-chart"><h4>${t('លិខិតចូល','Incoming')}</h4>${reportChart(months,'incoming')}</div><div class="separate-chart"><h4>${t('លិខិតចេញ','Outgoing')}</h4>${reportChart(months,'outgoing')}</div>`:reportChart(months,reportMode);
 return `<section id="annual-report">${head(t('របាយការណ៍ប្រចាំឆ្នាំ','Annual reports'),periodLabel)}<div class="report-toolbar no-print"><div class="report-select"><label for="report-period">${t('ជ្រើសរើសឆ្នាំ','Select year')}</label><select id="report-period" onchange="reportPeriod=this.value;render()">${opts}</select></div><div class="actions">${btn(t('នាំចេញ PDF','Export PDF'),'printAnnualReport()','download','primary')}${btn(t('នាំចេញ CSV តាមរយៈពេល','Export period CSV'),'exportReportPeriod()','download')}${btn(t('នាំចេញ CSV ទាំងអស់','Export all CSV'),"send('csv')",'download')}</div></div><div class="report-summary">${tiles}</div><div class="report-layout"><section class="panel report-panel"><div class="report-panel-head"><div><h3>${t('ស្ថិតិលិខិត ១២ ខែ','12-month document activity')}</h3><p class="muted">${t('ខែដែលមានលិខិតច្រើនបំផុត៖ ','Busiest month: ')}${s.total?esc(s.busiest.label)+' · '+s.busiest.total:'—'}</p></div></div><div class="report-mode no-print" role="group" aria-label="Chart view">${modes.map(([k,l])=>`<button aria-pressed="${reportMode===k}" onclick="reportMode='${k}';render()">${l}</button>`).join('')}</div><div class="report-legend"><span><i class="swatch swatch-in"></i>${t('ចូល','Incoming')}</span><span><i class="swatch swatch-out"></i>${t('ចេញ','Outgoing')}</span></div>${charts}</section><section class="panel report-share"><h3>${t('សមាមាត្រលិខិត','Document distribution')}</h3><p class="muted">${t('តាមរយៈពេលដែលបានជ្រើស','Selected period')}</p>${reportDonut(s)}</section></div>${reportTable(months,s)}<p class="report-print-note">${t('ប្រភព៖ បញ្ជីចេញ-ចូល · គិតតាមកាលបរិច្ឆេទលិខិត','Source: Document registry · based on document date')}</p></section>`;
}

let returnPage='home';function detail(i){if(!canNavigate()||!db.rows[i]||(page==='detail'&&selected===i))return;rememberNav();leaveDraft();draftFiles=[];if(['home','IN','OUT','calendar','gallery'].includes(page))returnPage=page;selected=i;page='detail';render();window.scrollTo(0,0)}function edit(i,type){if(!canNavigate())return;rememberNav();leaveDraft();draftFiles=[];selected=i;page='edit';window.kind=type;render();window.scrollTo(0,0)}
function render(){
 motion21BeforeRender();renderContent();officeMotionRender();motion21AfterRender();motion22AfterRender();if(screenLocked||page==='home'||(rootPages.has(page)&&!navTrail.length))return;
 const host=$('main');if(!host)return;
 const label=t('ត្រឡប់ក្រោយ','Back');
 const control=`<button type="button" class="office-back-button no-print" onclick="navBack()" aria-label="${esc(label)}" title="${esc(label)}">${ic('back')}</button>`;
 const heading=host.querySelector('.pagehead');
 if(heading){heading.classList.add('office-heading-with-back');heading.insertAdjacentHTML('afterbegin',control)}
 else host.insertAdjacentHTML('afterbegin',`<div class="office-back-row no-print">${control}</div>`);
}
// v9.0.17: compact document information, without changing stored records.
function renderDocumentDetails(r){
 const fs=r.files||[], present=v=>String(v??'').trim()!==''&&String(v).trim()!=='—';
 const cell=(label,value,wide=false)=>present(value)?`<div class="doc-fact${wide?' doc-wide':''}"><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`:'';
 const priority=metaLabel(r,'priority'), classification=metaLabel(r,'classification');
 const mainFacts=cell(t('កាលបរិច្ឆេទ','Date'),r.date)+cell(t('ប្រភេទលិខិត','Category'),metaLabel(r,'category'))+cell(t('ជូនទៅ','To'),r.org,true)+cell(t('តាមរយៈ','Through'),r.via,true)+cell(t('កាលបរិច្ឆេទតាមដាន','Follow-up date'),r.followUp,true);
 const notes=present(r.note)?`<div class="doc-note"><h4>${t('ចំណាំ','Notes')}</h4><p>${esc(r.note)}</p></div>`:'';
 const flag=(v,label)=>`<span class="doc-flag">${esc(label)} · ${esc(v)}</span>`;
 const flags=(metaValue(r,'priority')!=='normal'?flag(priority,t('អាទិភាព','Priority')):'')+(metaValue(r,'classification')!=='normal'?flag(classification,t('កម្រិតសម្ងាត់','Classification')):'')+(r.favorite?`<span class="doc-flag">${ic('star')} ${t('សំខាន់','Starred')}</span>`:'');
 const secondary=cell(t('អាទិភាព','Priority'),priority)+cell(t('កម្រិតសម្ងាត់','Classification'),classification)+cell(t('អត្ថបទសម្រាប់ស្វែងរក','Searchable text'),r.searchText,true);
 const action=(label,handler,icon,cls='')=>`<button type="button" class="doc-icon-action ${cls}" onclick="${esc(handler)}" aria-label="${esc(label)}" title="${esc(label)}">${ic(icon)}</button>`;
 const fileRows=fs.map((f,i)=>{const name=cleanName(f),b=attachments[f],kind=String(name).includes('.')?String(name).split('.').pop().toUpperCase():'FILE';return `<div class="doc-file"><div class="doc-file-icon">${ic('file')}</div><div class="doc-file-name"><strong>${esc(name)}</strong><small>${esc(kind)}${b instanceof Blob?' · '+esc(sizeLabel(b.size)):' · '+t('បាត់ឯកសារ','Missing file')}</small></div><div class="doc-file-actions">${btn(t('មើល','View'),`send('view',{id:db.rows[selected].id,index:${i}})`,'eye')}${action(t('ទាញយក','Download'),`downloadAttachment(${i})`,'download')}${action(t('ប្តូរឈ្មោះ','Rename'),`renameAttachment(${i})`,'edit')}${action(t('លុបឯកសារភ្ជាប់','Remove attachment'),`send('removeAttachment',{id:db.rows[selected].id,index:${i}})`,'trash','danger')}</div></div>`}).join('');
 return head(t('ព័ត៌មានលិខិត','Document details'))+`<div class="doc-details"><section class="panel doc-summary"><div class="doc-summary-top"><span class="doc-kind">${directionIcon(r.type)} ${t(r.type==='IN'?'លិខិតចូល':'លិខិតចេញ',r.type==='IN'?'Incoming':'Outgoing')}</span><span class="pill ${statusClass(r.status)}">${esc(statusLabel(r.status))}</span></div><div class="doc-reference">${esc(r.ref||r.id)}</div><h2 class="doc-subject">${esc(r.subject)}</h2>${flags?`<div class="doc-flags">${flags}</div>`:''}<dl class="doc-facts">${mainFacts}</dl>${notes}<div class="doc-controls"><div class="doc-status-control"><label for="status">${t('ស្ថានភាព','Status')}</label><select id="status" onchange="send('status',{id:db.rows[selected].id,status:this.value})">${['Pending','Processing','Completed'].map(s=>`<option value="${s}" ${s===r.status?'selected':''}>${esc(statusLabel(s))}</option>`).join('')}</select></div><div class="doc-record-actions">${btn(t('កែប្រែ','Edit'),'edit(selected,db.rows[selected].type)','edit','primary')}${action(r.favorite?t('ដកសម្គាល់','Unstar'):t('សម្គាល់សំខាន់','Star'),"send('favorite',{id:db.rows[selected].id})",'star',r.favorite?'doc-starred':'')}${action(t('លុបលិខិត','Delete document'),"send('delete',{id:db.rows[selected].id})",'trash','danger')}</div></div></section><section class="panel attach-section doc-attachments"><div class="sectionhead"><h3>${ic('attach')} ${t('ឯកសារភ្ជាប់','Attachments')}</h3><span class="pill">${fs.length}</span></div>${fileRows?`<div class="doc-files">${fileRows}</div>`:`<p class="attach-list-empty">${t('មិនទាន់មានឯកសារភ្ជាប់','No attachments yet')}</p>`}${renderAttachmentTools('detail')}</section><details class="panel doc-disclosure"><summary>${ic('file')} ${t('ព័ត៌មានបន្ថែម','More information')}<span class="doc-chevron" aria-hidden="true"></span></summary><dl class="doc-facts">${secondary}</dl></details><details class="panel doc-disclosure doc-history"><summary>${ic('clock')} ${t('ប្រវត្តិសកម្មភាព','Activity history')}<span class="doc-chevron" aria-hidden="true"></span></summary>${historyPanel(r)}</details></div>`;
}
function renderContent(){if(screenLocked){renderLock();return}let m=$('main'),inc=activeRows().filter(r=>r.type==='IN'),out=activeRows().filter(r=>r.type==='OUT'),active=['detail','edit'].includes(page)?(navTrail.some(n=>n.page==='calendar')?'calendar':(db.rows[selected]?.type||window.kind||returnPage)):page;document.documentElement.lang=lang==='kh'?'km':'en';$('nav').innerHTML='<div class="navbrand"><div class="brandmark"><img class="party-emblem" src="./party-logo.png" alt="" width="768" height="768"></div><div class="brand-copy"><strong>បញ្ជីចេញ-ចូល</strong><span class="party-name">គណបក្សកម្ពុជារុងរឿង</span><small>OFFICE WORKSPACE · V9.0.24</small></div></div>'+[['home','home',t('ទំព័រដើម','Home')],['IN','incoming',t('ចូល','Incoming')],['OUT','outgoing',t('ចេញ','Outgoing')],['calendar','calendar',t('ប្រតិទិន','Calendar')],['reports','reports',t('របាយការណ៍','Reports')],['settings','settings',t('កំណត់','Settings')]].map(a=>'<button class="'+(active===a[0]?'active':'')+'" '+(active===a[0]?'aria-current="page"':'')+' onclick="navigateRoot(\''+a[0]+'\')">'+ic(a[1])+'<span>'+esc(a[2])+'</span></button>').join('')+'<div class="navfoot"><span class="dot" style="display:inline-block;margin-right:7px"></span>'+t('ទិន្នន័យក្នុងឧបករណ៍','Local storage')+'</div>';
if(['home','IN','OUT'].includes(page)){m.innerHTML=renderRegistryPage();filter();return}
if(page==='edit'){let r=db.rows[selected]||{};m.innerHTML=head(selected===null?t('ចុះបញ្ជីលិខិតថ្មី','New document'):t('កែប្រែលិខិត','Edit document'),window.kind==='IN'?t('លិខិតចូល','Incoming'):t('លិខិតចេញ','Outgoing'))+'<div class="panel"><div class="formgrid">'+[['date',t('កាលបរិច្ឆេទ','Date')],['ref',t('លេខលិខិតដើម','Reference')],['org',t('ជូនទៅ','To')],['via',t('តាមរយៈ','Through')],['subject',t('កម្មវត្ថុ','Subject')],['note',t('ចំណាំ','Notes')]].map(a=>'<div class="'+(['subject','note'].includes(a[0])?'wide':'')+'"><label for="'+a[0]+'">'+a[1]+'</label>'+(a[0]==='note'?'<textarea id="note">'+esc(r.note||'')+'</textarea>':'<input id="'+a[0]+'" '+(a[0]==='date'?'type="date"':['org','via'].includes(a[0])?'list="office-contacts"':'')+' value="'+esc(r[a[0]]||(a[0]==='date'?today():''))+'">')+'</div>').join('')+'</div>'+contactList()+'<div id="draft-restore" class="office-draft" hidden></div><p id="draft-state" class="muted" role="status"></p>'+metadataForm(r)+draftAttachmentForm(r)+'<div class="actions formactions">'+btn(t('រក្សាទុក','Save'),'submitRecord()','check','primary')+btn(t('បោះបង់','Cancel'),"navBack()")+'</div></div>';renderDraftFiles();initDraft();return}
if(page==='detail'){const r=db.rows[selected];if(!r){go('home');return}m.innerHTML=renderDocumentDetails(r);return}
if(page==='reports'){m.innerHTML=renderAnnualReport()+officialButtons();return}
if(page==='categories'){m.innerHTML=categoryPage();return}
if(page==='contacts'){m.innerHTML=contactsPage();return}
if(page==='calendar'){m.innerHTML=calendarPage();return}
if(page==='gallery'){m.innerHTML=galleryPage();return}
if(page==='backups'){backupsPage();return}
if(page==='trash'){m.innerHTML=trashView();return}
m.innerHTML=renderSettingsPage()}

let draftFiles=[];
function draftAttachmentForm(r){return '<section class="draft-attachments attach-section"><div class="draft-heading"><h3>'+ic('attach')+t('ឯកសារភ្ជាប់','Attachments')+'</h3><span class="muted">'+t('មិនចាំបាច់','Optional')+'</span></div>'+renderAttachmentTools('draft')+'<label class="draft-drop" id="draft-drop" for="draft-picker" ondragover="draftDrag(event,true)" ondragleave="draftDrag(event,false)" ondrop="draftDrop(event)"><span class="draft-upload-icon">'+ic('upload')+'</span><strong>'+t('អូសឯកសារមកទីនេះ','Drag files here')+'</strong><span>'+t('គាំទ្រ PDF, Word, Excel, រូបភាព និងឯកសារផ្សេងៗ','Supports PDF, Word, Excel, images, and other files')+'</span></label><input type="file" id="draft-picker" multiple class="draft-picker" aria-label="'+t('ជ្រើសឯកសារភ្ជាប់','Choose attachments')+'" onchange="addDraftFiles(this.files);this.value=\'\'" ><p class="draft-hint">'+t('ឯកសារនឹងរក្សាទុកជាមួយលិខិតនៅពេលចុច រក្សាទុក។','Files are stored with the document when you press Save.')+'</p>'+((r.files||[]).length?'<p class="draft-hint">'+t('ឯកសារភ្ជាប់មានស្រាប់៖ ','Existing attachments: ')+(r.files||[]).length+' · '+t('រក្សាទុកដដែល','Kept unchanged')+'</p>':'')+'<div id="draft-files" class="filelist attach-list" aria-live="polite"></div></section>'}
function draftDrag(e,on){e.preventDefault();if(!busy)$('draft-drop')?.classList.toggle('dragover',on)}
function draftDrop(e){draftDrag(e,false);if(!busy)addDraftFiles(e.dataTransfer.files)}
function addDraftFiles(list){if(busy)return;for(const f of Array.from(list||[]))draftFiles.push(f);renderDraftFiles();queueDraft(true)}
function removeDraftFile(i){if(busy)return;draftFiles.splice(i,1);renderDraftFiles();queueDraft(true)}
// Preview the original File directly, without saving or re-rendering the entry form.
function previewDraftFile(i){if(busy||page!=='edit')return;const f=draftFiles[i];if(!f)return;preview(f,f.name,true)}
function renderDraftFiles(){const host=$('draft-files');if(!host)return;host.innerHTML=draftFiles.length?draftFiles.map((f,i)=>'<div class="fileitem"><div class="fileicon">'+ic('file')+'</div><div class="fileinfo">'+esc(f.name)+'<div class="filemeta"><span>'+esc((String(f.name).split('.').pop()||'FILE').toUpperCase())+'</span><span>·</span><span>'+esc(f.size>=1048576?(f.size/1048576).toFixed(1)+' MB':Math.max(1,Math.round(f.size/1024))+' KB')+'</span></div></div>'+'<div class="actions draft-file-actions">'+btn(t('មើល','View'),'previewDraftFile('+i+')','eye')+btn(t('ដកចេញ','Remove'),'removeDraftFile('+i+')','trash','danger')+'</div></div>').join(''):'<div class="attach-list-empty">'+t('មិនទាន់មានឯកសារភ្ជាប់ថ្មី','No new attachments yet')+'</div>'}
function setDraftBusy(on){document.querySelectorAll('#main input,#main textarea,#main select,#main button').forEach(el=>el.disabled=on);$('draft-drop')?.classList.toggle('disabled',on)}
async function submitRecord(){if(busy||!draftReady||!$('draft-restore')?.hidden)return;let v={};['date','ref','org','via','subject','note'].forEach(k=>v[k]=$(k).value.trim());if(!v.subject||!v.date){$('notice').textContent=t('សូមបញ្ចូលកាលបរិច្ឆេទ និងកម្មវត្ថុ','Subject and date required');return}Object.assign(v,readMetadata());if(v.followUp&&!datePeriod(v.followUp)){ $('notice').textContent=t('កាលបរិច្ឆេទតាមដានមិនត្រឹមត្រូវ','Invalid follow-up date');return}const dup=duplicateRefs(v,window.kind,db.rows[selected]?.id);setDraftBusy(true);if(dup.length){busy=true;let ok=false;try{ok=await askConfirm({title:t('លេខលិខិតស្ទួន','Duplicate reference'),message:t('មានលេខលិខិតដូចគ្នាក្នុងឆ្នាំ និងប្រភេទនេះ។ តើចង់រក្សាទុកបន្តទេ?','This reference already exists in the same year and direction. Save anyway?'),item:dup.map(x=>x.ref+' · '+x.subject).slice(0,3).join(' / '),accept:t('រក្សាទុកបន្ត','Save anyway'),icon:'file'})}finally{busy=false;if(!ok)setDraftBusy(false)}if(!ok)return}queueDraft(true);send('save',{v,type:window.kind,id:db.rows[selected]?.id,attachments:[...draftFiles],draftKey:draftKey()});}
async function appendAttachment(r,files,f){const bytes=await attachmentBytes(f,f.name);const stable=new Blob([bytes],{type:f.type||mime(f.name)});let n=(crypto.randomUUID ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join(''))+'-'+f.name;files[n]=stable;(r.files??=[]).push(n)}

let attachments={};
// v8.0.1: use a fresh IndexedDB connection for each operation. Safari can
// close idle connections when a standalone web app is suspended/resumed.
function openDB(){return new Promise((resolve,reject)=>{
  const q=indexedDB.open('DocRegistryPWA',1);
  q.onupgradeneeded=()=>{if(!q.result.objectStoreNames.contains('state'))q.result.createObjectStore('state')};
  q.onsuccess=()=>{const conn=q.result;conn.onversionchange=()=>conn.close();resolve(conn)};
  q.onerror=()=>reject(q.error||Error('Cannot open local database'));
})}
async function stateTransaction(mode,operation){
  for(let attempt=0;attempt<2;attempt++){
    const conn=await openDB();
    try{
      let tx;
      try{tx=conn.transaction('state',mode)}catch(e){
        // No transaction began, so retrying cannot duplicate a committed write.
        if(attempt===0&&e?.name==='InvalidStateError')continue;
        throw e;
      }
      return await new Promise((resolve,reject)=>{
        let request,operationError;
        tx.oncomplete=()=>resolve(request?.result);
        tx.onabort=()=>reject(operationError||tx.error||Error('Storage transaction aborted'));
        try{request=operation(tx.objectStore('state'))}
        catch(e){operationError=e;try{tx.abort()}catch{reject(e)}}
        // Request errors propagate to the transaction and abort it by default.
        // Wait for completion, not merely the successful put request.
      });
    }finally{conn.close()}
  }
  throw Error('Cannot start local database transaction');
}
// v9.0.4: store raw bytes, not Blob/File handles, to avoid WebKit Blob serialization failures.
// The registry key, object store, version, cloud payload, and attachment IDs stay unchanged.
async function encodeAttachment(blob,name){
  const bytes=await attachmentBytes(blob,name);
  return {bytes,type:blob.type,size:bytes.byteLength};
}
function decodeAttachment(value,name){
  if(value instanceof Blob)return value; // legacy local registry/draft
  if(!value||!(value.bytes instanceof ArrayBuffer)||value.size!==value.bytes.byteLength||typeof value.type!=='string')throw Error('Invalid stored attachment: '+cleanName(name));
  return new Blob([value.bytes],{type:value.type});
}
async function read(){
  const saved=await stateTransaction('readonly',state=>state.get('registry'));
  if(!saved)return saved;
  if(saved.attachmentFormat===undefined)return saved; // do not modify legacy data on read
  if(saved.attachmentFormat!=='bytes-v1')throw Error('Unsupported attachment storage format; update the app');
  const files=Object.create(null);
  for(const [name,value] of Object.entries(saved.attachments||{}))files[name]=decodeAttachment(value,name);
  return {...saved,attachments:files};
}
async function persist(next,files,meta=cloudMeta){
  // Prepare every file before opening the write transaction. Failure leaves the prior record intact.
  const encoded=Object.create(null);
  for(const [name,blob] of Object.entries(files))encoded[name]=await encodeAttachment(blob,name);
  return stateTransaction('readwrite',state=>state.put({registry:next,attachments:encoded,attachmentFormat:'bytes-v1',cloudMeta:meta},'registry'));
}
function pick(multiple,accept){return new Promise(resolve=>{let el=$('picker');el.value='';el.multiple=multiple;el.accept=accept;el.onchange=()=>resolve(Array.from(el.files));el.oncancel=()=>resolve([]);el.click()})}
function download(blob,name){let url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}
async function attachmentBytes(blob,name=''){
  try{
    if(!(blob instanceof Blob))throw Error('Missing attachment');
    let bytes;
    try{bytes=await blob.arrayBuffer()}catch(first){
      bytes=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error||first);reader.onabort=()=>reject(Error('File read aborted'));reader.readAsArrayBuffer(blob)});
    }
    if(!(bytes instanceof ArrayBuffer)||bytes.byteLength!==blob.size)throw Error('Incomplete file read');
    return bytes;
  }catch(e){const error=Error(t('មិនអាចអានឯកសារភ្ជាប់៖ ','Cannot read attachment: ')+cleanName(name||blob?.name||'')+' ('+(e?.name||'Error')+': '+(e?.message||String(e))+')');error.name='AttachmentReadError';throw error}
}
async function base64(blob,name){const bytes=await attachmentBytes(blob,name);return new Promise((resolve,reject)=>{const f=new FileReader();f.onload=()=>resolve(f.result.split(',')[1]);f.onerror=()=>reject(f.error||Error('Backup file read failed'));f.onabort=()=>reject(Error('Backup file read aborted'));f.readAsDataURL(new Blob([bytes],{type:blob.type}))})}
function mime(n){return ({pdf:'application/pdf',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',gif:'image/gif',webp:'image/webp',heic:'image/heic',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',txt:'text/plain'})[n.split('.').pop().toLowerCase()]||'application/octet-stream'}
// Recognize the exact image-only PDF layout emitted by DocRegistry's scanner (old A4 and edge-to-edge).
async function registryScanPages(file){
 if(file.size>50*1024*1024)return null;
 const bytes=new Uint8Array(await file.arrayBuffer()),dec=new TextDecoder(),str=(a,b)=>dec.decode(bytes.subarray(a,b));
 if(str(0,9)!=='%PDF-1.4\n')return null;
 const tail=str(Math.max(0,bytes.length-256),bytes.length),end=tail.match(/startxref\n(\d+)\n%%EOF\n$/);if(!end)return null;
 const x=Number(end[1]);if(!Number.isSafeInteger(x)||x<9||x>=bytes.length||bytes.length-x>10000)return null;
 const xr=str(x,bytes.length).match(/^xref\n0 (\d+)\n0000000000 65535 f \n((?:\d{10} 00000 n \n)+)trailer\n<< \/Size (\d+) \/Root 1 0 R >>\nstartxref\n(\d+)\n%%EOF\n$/);if(!xr||Number(xr[1])!==Number(xr[3])||Number(xr[4])!==x)return null;
 const offsets=[0,...xr[2].trimEnd().split('\n').map(v=>Number(v.slice(0,10)))],n=(offsets.length-3)/3;if(offsets.length!==Number(xr[1])||!Number.isInteger(n)||n<1||n>20||offsets[1]!==9||offsets.some((o,i)=>i>0&&(o<=offsets[i-1]||o>=x)))return null;
 const obj=(id)=>str(offsets[id],offsets[id+1]||x);
 if(obj(1)!=='1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n'||obj(2)!==`2 0 obj\n<< /Type /Pages /Count ${n} /Kids [${Array.from({length:n},(_,i)=>`${3+i*3} 0 R`).join(' ')}] >>\nendobj\n`)return null;
 const result=[];
 for(let i=0;i<n;i++){
  const id=3+i*3,pg=obj(id),prefix=`${id} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 `,suffix=`] /Resources << /XObject << /Im0 ${id+1} 0 R >> >> /Contents ${id+2} 0 R >>\nendobj\n`;
  if(!pg.startsWith(prefix)||!pg.endsWith(suffix))return null;
  const size=pg.slice(prefix.length,-suffix.length).match(/^(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)$/);if(!size)return null;
  const W=+size[1],H=+size[2],start=offsets[id+1],stop=offsets[id+2],hdr=str(start,Math.min(stop,start+350)).match(/^(\d+) 0 obj\n<< \/Type \/XObject \/Subtype \/Image \/Width (\d+) \/Height (\d+) \/ColorSpace \/DeviceRGB \/BitsPerComponent 8 \/Filter \/DCTDecode \/Length (\d+) >>\nstream\n/);
  if(!hdr||+hdr[1]!==id+1)return null;
  const w=+hdr[2],h=+hdr[3],len=+hdr[4],begin=start+hdr[0].length,finish=begin+len;
  if(!w||!h||w>1800||h>1800||len<4||finish>=stop||str(finish,stop)!=='\nendstream\nendobj\n'||bytes[begin]!==255||bytes[begin+1]!==216||bytes[finish-2]!==255||bytes[finish-1]!==217)return null;
  const k=842/Math.max(w,h),oldK=Math.min(555/w,802/h),oldW=w*oldK,oldH=h*oldK;
  const modernW=(w*k).toFixed(6),modernH=(h*k).toFixed(6),modern=`q ${modernW} 0 0 ${modernH} 0 0 cm /Im0 Do Q\n`,legacy=`q ${oldW.toFixed(3)} 0 0 ${oldH.toFixed(3)} ${((595-oldW)/2).toFixed(3)} ${((842-oldH)/2).toFixed(3)} cm /Im0 Do Q\n`;
  const content=cmd=>`${id+2} 0 obj\n<< /Length ${cmd.length} >>\nstream\n${cmd}endstream\nendobj\n`;
  let dw,dh,dx,dy;
  if(size[1]===modernW&&size[2]===modernH&&obj(id+2)===content(modern)){dw=W;dh=H;dx=dy=0}
  else if(W===595&&H===842&&obj(id+2)===content(legacy)){dw=oldW;dh=oldH;dx=(W-dw)/2;dy=(H-dh)/2}
  else return null;
  result.push({W,H,dw,dh,dx,dy,jpeg:file.slice(begin,finish,'image/jpeg')});
 }
 return result;
}
function preview(blob,name,originalName=false){
  const filename=originalName?String(name):cleanName(name), detected=mime(filename);
  const format=(!blob.type||blob.type==='application/octet-stream')?detected:blob.type;
  const pdf=format==='application/pdf', image=format.startsWith('image/');
  const file=blob.type===format?blob:new Blob([blob],{type:format});
  const url=URL.createObjectURL(file), previous=document.activeElement;
  const overlay=document.createElement('dialog');overlay.className='document-viewer';overlay.setAttribute('aria-labelledby','viewer-title');
  const toolbar=document.createElement('div');toolbar.className='viewer-toolbar';
  function action(label,icon,fn,cls=''){
    const b=document.createElement('button');b.type='button';b.className='viewer-action '+cls;b.innerHTML=ic(icon);const text=document.createElement('span');text.textContent=label;b.append(text);b.title=label;b.onclick=fn;return b;
  }
  const back=action(t('ត្រឡប់','Back'),'back',()=>overlay.close(),'viewer-back-icon');back.querySelector('span').remove();back.setAttribute('aria-label',back.title);back.autofocus=true;
  const title=document.createElement('div');title.className='viewer-title';
  const label=document.createElement('strong');label.id='viewer-title';label.textContent=filename;label.title=filename;
  const subtitle=document.createElement('small');subtitle.textContent=(pdf?'PDF':(filename.split('.').pop()||'FILE').toUpperCase())+' · '+(file.size/1048576>=1?(file.size/1048576).toFixed(1)+' MB':Math.max(1,Math.round(file.size/1024))+' KB');title.append(label,subtitle);
  const controls=document.createElement('div');controls.className='viewer-controls';
  // Open a fresh URL; it stays valid for the separate tab even when this viewer closes.
  if(pdf||image){const open=action(t('បើកផ្ទាំងថ្មី','Open in new tab'),'eye',()=>{const u=URL.createObjectURL(file);const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener noreferrer';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),600000)});controls.append(open)}
  const save=action(t('ទាញយក','Download'),'download',()=>download(file,filename),'viewer-primary');controls.append(save);toolbar.append(back,title,controls);
  const stage=document.createElement('div');stage.className='viewer-stage';
  const imageUrls=[];let resizeObserver=null,closed=false;
  if(pdf){
    stage.classList.add('viewer-pdf-loading');stage.textContent=t('កំពុងបើក PDF…','Opening PDF…');
    const fallback=()=>{if(closed)return;stage.classList.remove('viewer-pdf-loading');stage.replaceChildren();
      // Native iOS PDF iframes do not reliably honor zoom parameters. Use the standalone viewer for other PDF layouts.
      if(/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)){
        const msg=document.createElement('div');msg.className='viewer-message';const p=document.createElement('p');p.textContent=t('សម្រាប់ PDF ប្រភេទនេះ សូមបើកផ្ទាំងថ្មី ដើម្បីមើលទំព័រពេញ និងពង្រីក។','For this PDF, open a new tab for the full native PDF viewer.');msg.append(p,action(t('បើក PDF','Open PDF'),'eye',()=>controls.firstElementChild.click(),'viewer-primary'));stage.append(msg);
      }else{const frame=document.createElement('iframe');frame.title=filename;frame.src=url+'#view=Fit';frame.className='viewer-pdf';stage.append(frame)}
    };
    registryScanPages(file).then(async pages=>{
      if(closed)return;if(!pages){fallback();return}
      const stack=document.createElement('div');stack.className='viewer-page-stack';let zoom=1;const views=[];
      for(const [i,p] of pages.entries()){
        const sheet=document.createElement('div');sheet.className='viewer-sheet';sheet.setAttribute('aria-label',t('ទំព័រ ','Page ')+(i+1));
        const img=document.createElement('img');img.alt=t('ទំព័រ ','Page ')+(i+1);const u=URL.createObjectURL(p.jpeg);imageUrls.push(u);img.src=u;
        Object.assign(img.style,{left:(p.dx/p.W*100)+'%',top:((p.H-p.dy-p.dh)/p.H*100)+'%',width:(p.dw/p.W*100)+'%',height:(p.dh/p.H*100)+'%'});sheet.append(img);stack.append(sheet);views.push({sheet,p,img});
      }
      await Promise.all(views.map(v=>v.img.decode()));if(closed)return;
      const zoomBar=document.createElement('div');zoomBar.className='viewer-zoom';const count=document.createElement('span');count.textContent=pages.length+' '+t('ទំព័រ','pages');
      const level=document.createElement('span');level.className='viewer-zoom-level';level.setAttribute('aria-live','polite');
      const zoomBtn=(symbol,label,fn)=>{const b=document.createElement('button');b.type='button';b.className='viewer-action viewer-zoom-button';b.textContent=symbol;b.title=label;b.setAttribute('aria-label',label);b.onclick=fn;return b};
      const layout=()=>{if(closed)return;const aw=Math.max(1,stage.clientWidth-24),ah=Math.max(1,stage.clientHeight-24);for(const {sheet,p} of views){const fit=Math.min(aw/p.W,ah/p.H);sheet.style.width=(p.W*fit*zoom)+'px';sheet.style.height=(p.H*fit*zoom)+'px'}level.textContent=Math.round(zoom*100)+'%';minus.disabled=zoom<=1;plus.disabled=zoom>=4;};
      const adjust=z=>{const ratio=(stage.scrollTop+stage.clientHeight/2)/Math.max(stage.scrollHeight,1);zoom=Math.max(1,Math.min(4,z));layout();stage.scrollTop=Math.max(0,ratio*stage.scrollHeight-stage.clientHeight/2);if(zoom===1)stage.scrollLeft=0;motion22Play(level,'motion22-pop');};
      const minus=zoomBtn('−',t('បង្រួម','Zoom out'),()=>adjust(zoom-.25)),plus=zoomBtn('+',t('ពង្រីក','Zoom in'),()=>adjust(zoom+.25)),fit=zoomBtn(t('ពេញទំព័រ','Fit page'),t('បង្ហាញពេញទំព័រ','Fit page'),()=>adjust(1));
      zoomBar.append(count,minus,level,plus,fit);overlay.insertBefore(zoomBar,stage);stage.classList.remove('viewer-pdf-loading');stage.classList.add('viewer-scroll');stage.replaceChildren(stack);layout();motion22Play(stack,'motion22-fade');resizeObserver=new ResizeObserver(layout);resizeObserver.observe(stage);
    }).catch(()=>fallback());
  }
  else if(image){const img=document.createElement('img');img.alt=filename;img.src=url;img.className='viewer-image';stage.append(img)}
  else{const msg=document.createElement('div');msg.className='viewer-message';msg.innerHTML=ic('file');const p=document.createElement('p');p.textContent=t('សូមទាញយកឯកសារដើម្បីបើកជាមួយកម្មវិធីសមស្រប។','Download this file to open it in a compatible app.');msg.append(p);stage.append(msg)}
  overlay.append(toolbar,stage);
  if(pdf){const hint=document.createElement('div');hint.className='viewer-hint';hint.textContent=t('អាចបើក PDF ដើមក្នុងផ្ទាំងថ្មី ឬទាញយកបាន។','Open the original PDF in a new tab or download it.');overlay.append(hint)}
  const oldOverflow=document.body.style.overflow;
  overlay.addEventListener('close',()=>{closed=true;resizeObserver?.disconnect();for(const u of imageUrls)URL.revokeObjectURL(u);overlay.remove();document.body.style.overflow=oldOverflow;URL.revokeObjectURL(url);if(previous&&previous.isConnected)previous.focus({preventScroll:true})},{once:true});
  document.body.append(overlay);overlay.showModal();document.body.style.overflow='hidden';
}
// v6.7 — accessible, theme-aware confirmation; no data changes until accepted.
function askConfirm({title,message,item='',note='',accept,icon='trash'}){
  return new Promise(resolve=>{
    const previous=document.activeElement;
    const dialog=document.createElement('dialog');
    dialog.className='confirm-dialog';
    dialog.setAttribute('aria-labelledby','confirm-title');
    dialog.setAttribute('aria-describedby','confirm-message');
    dialog.innerHTML='<div class="confirm-inner"><div class="confirm-top"><div class="confirm-symbol">'+ic(icon)+'</div><button type="button" class="confirm-x" aria-label="'+esc(t('បិទ','Close'))+'">×</button></div><h2 id="confirm-title"></h2><p id="confirm-message"></p><div class="confirm-item" hidden>'+ic('file')+'<span></span></div><p class="confirm-note" hidden></p><div class="confirm-actions"><button type="button" class="confirm-cancel"></button><button type="button" class="confirm-accept">'+ic(icon)+'<span></span></button></div></div>';
    const q=sel=>dialog.querySelector(sel);
    q('#confirm-title').textContent=title;q('#confirm-message').textContent=message;
    q('.confirm-item').hidden=!item;q('.confirm-item span').textContent=item;
    q('.confirm-note').hidden=!note;q('.confirm-note').textContent=note;
    q('.confirm-cancel').textContent=t('បោះបង់','Cancel');q('.confirm-accept span').textContent=accept;
    let accepted=false;const oldOverflow=document.body.style.overflow;
    const close=(ok=false)=>{accepted=ok;dialog.close()};
    q('.confirm-x').onclick=()=>close();q('.confirm-cancel').onclick=()=>close();q('.confirm-accept').onclick=()=>close(true);
    dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
    // A click outside the panel cancels; never confirms a destructive operation.
    dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)close()}});
    dialog.addEventListener('close',()=>{dialog.remove();document.body.style.overflow=oldOverflow;if(previous?.isConnected)previous.focus({preventScroll:true});resolve(accepted)},{once:true});
    document.body.append(dialog);dialog.showModal();document.body.style.overflow='hidden';q('.confirm-cancel').focus();
  });
}
async function handle(a,d){let next=JSON.parse(JSON.stringify(db)),files={...attachments},r=next.rows.find(x=>x.id===d.id),changed=false;switch(a){case 'save':{let v=d.v;if(!v.subject||!/^\d{4}-\d{2}-\d{2}$/.test(v.date))throw Error('Invalid date or subject');if(r){Object.assign(r,v);logActivity(r,'edit')}else{let k=d.type+'-'+v.date.slice(0,4),n=Math.max(Number(next.seq[k])||0,...next.rows.filter(x=>x.id.startsWith(k+'-')).map(x=>Number(x.id.split('-').pop())||0))+1;next.seq[k]=n;r={...v,type:d.type,id:k+'-'+String(n).padStart(4,'0'),status:'Pending',files:[]};logActivity(r,'create');next.rows.unshift(r)}for(const f of d.attachments||[])await appendAttachment(r,files,f);changed=true;break}case 'status':if(r&&['Pending','Processing','Completed'].includes(d.status)){r.status=d.status;logActivity(r,'status');changed=true}break;case 'delete':if(r){if(!await askConfirm({title:t('បញ្ជាក់ការលុបលិខិត','Delete document?'),message:t('តើអ្នកពិតជាចង់លុបលិខិតនេះមែនទេ?','Are you sure you want to delete this document?'),item:(r.ref||r.id)+' · '+r.subject,note:t('លិខិត និងឯកសារភ្ជាប់នឹងផ្លាស់ទៅធុងសំរាម។ អាចស្ដារវិញបាន។','The record and attachments move to Trash and can be restored.'),accept:t('លុបលិខិត','Delete document')})){busy=false;$('notice').textContent='';return}r.deletedAt=new Date().toISOString();logActivity(r,'trash');changed=true}break;case 'favorite':if(r&&!r.deletedAt){r.favorite=!r.favorite;logActivity(r,'favorite');changed=true}break;case 'untrash':if(r?.deletedAt){delete r.deletedAt;logActivity(r,'recover');changed=true}break;case 'purge':if(r?.deletedAt){if(!await askConfirm({title:t('លុបជាអចិន្ត្រៃយ៍','Permanently delete?'),message:t('មិនអាចស្ដារពីធុងសំរាមវិញទេ។','Cannot restore from Trash after this.'),item:r.ref||r.id,accept:t('លុបជាអចិន្ត្រៃយ៍','Delete permanently')})){busy=false;$('notice').textContent='';return}next.rows=next.rows.filter(x=>x!==r);const used=new Set(next.rows.flatMap(x=>x.files||[]));for(const n of r.files||[])if(!used.has(n))delete files[n];changed=true}break;case 'attach':if(r){for(let f of await pick(true,'')){await appendAttachment(r,files,f);logActivity(r,'attach');changed=true}}break;case 'removeAttachment':if(r&&r.files?.[d.index]){if(!await askConfirm({title:t('បញ្ជាក់ការលុបឯកសារភ្ជាប់','Remove attachment?'),message:t('តើអ្នកពិតជាចង់ដកឯកសារនេះចេញមែនទេ?','Are you sure you want to remove this attachment?'),item:cleanName(r.files[d.index]),note:t('ឯកសារនេះនឹងត្រូវដកចេញពីលិខិតនេះ។ ព័ត៌មានលិខិត និងឯកសារភ្ជាប់ផ្សេងទៀតនៅដដែល។','This attachment will be removed from this document. The document details and other attachments will remain unchanged.'),accept:t('លុបឯកសារភ្ជាប់','Remove attachment')})){busy=false;$('notice').textContent='';return}r.files.splice(d.index,1);logActivity(r,'remove');changed=true}break;case 'view':{let n=r?.files?.[d.index];if(!n||!files[n])throw Error('Attachment missing from backup');preview(new Blob([await attachmentBytes(files[n],n)],{type:files[n].type||mime(n)}),n);busy=false;$('notice').textContent='';return}case 'csv':{let cols=['id','type','date','ref','org','via','subject','status','note','category','priority','classification','favorite','followUp','searchText'];let cell=x=>'"'+String(x??'').replace(/^[=+@\-\t\r]/,"'$&").replace(/"/g,'""')+'"';download(new Blob(['\uFEFF'+[cols.join(','),...activeRows().map(r=>cols.map(k=>cell(k==='status'?statusLabel(r[k]):r[k])).join(','))].join('\r\n')],{type:'text/csv;charset=utf-8'}),'registry.csv');break}case 'backup':{let out={};for(let n of new Set(db.rows.flatMap(r=>r.files||[]))){if(!Object.hasOwn(files,n))throw Error(t('បាត់ឯកសារភ្ជាប់៖ ','Missing attachment: ')+cleanName(n));out[n]=await base64(files[n],n);}const payload=JSON.stringify({registry:db,attachments:out});download(new Blob([payload],{type:'application/json'}),'DocRegistry-backup-'+Date.now()+'.json');try{await backupHistoryAdd(payload)}catch(e){console.warn('Backup history write failed',e);receive(db,t('បានទាញយក Backup ប៉ុន្តែមិនអាចរក្សាប្រវត្តិ៖ ','Backup downloaded; local history failed: ')+e.message);return}break}case 'restore':{let [f]=await pick(false,'.json,application/json');if(!f)break;let x=JSON.parse(await f.text()),v=x.registry||x;if(!Array.isArray(v.rows)||!v.seq||typeof v.seq!=='object'||v.rows.some(r=>typeof r.id!=='string'||typeof r.date!=='string'||!['IN','OUT'].includes(r.type)||!Array.isArray(r.files||[])||(r.files||[]).some(n=>typeof n!=='string'))||new Set(v.rows.map(r=>r.id)).size!==v.rows.length)throw Error('Invalid backup');let imported=Object.create(null);for(let [n,b] of Object.entries(x.attachments||{})){let bytes=Uint8Array.from(atob(b),c=>c.charCodeAt(0));imported[n]=new Blob([bytes],{type:mime(n)})}let missing=v.rows.flatMap(r=>r.files||[]).filter(n=>!Object.hasOwn(imported,n));if(!await askConfirm({title:t('បញ្ជាក់ការស្ដារទិន្នន័យ','Replace current registry?'),message:t('ទិន្នន័យបច្ចុប្បន្ននឹងត្រូវជំនួសដោយទិន្នន័យក្នុង Backup។','The current registry will be replaced by the backup.'),item:t('ចំនួនលិខិត៖ ','Records: ')+v.rows.length+' · '+t('ឯកសារភ្ជាប់បាត់៖ ','Missing attachments: ')+missing.length,note:t('សូមធ្វើ Backup ទិន្នន័យបច្ចុប្បន្នជាមុន។','Back up your current data before proceeding.'),accept:t('ស្ដារទិន្នន័យ','Restore backup'),icon:'upload'})){busy=false;$('notice').textContent='';return}next=v;files=imported;changed=true;break}}
if(changed){await persist(next,files);if(a==='save'&&d.draftKey)await clearSavedDraft(d.draftKey);attachments=files;db=next;if(['save','delete','restore'].includes(a)){navTrail.length=0;draftFiles=[];page='home';selected=null}}receive(db,a==='save'&&changed?t('បានរក្សាទុកលិខិត','Document saved'):a==='delete'&&changed?t('បានផ្លាស់ទៅធុងសំរាម','Moved to trash'):'');if(changed)cloudKick()}

// v8 metadata is optional and stored in existing registry rows. No schema migration.
function activeRows(){return db.rows.filter(r=>!r.deletedAt)}
const metaChoices={category:[['','មិនបានកំណត់','Uncategorized'],['concept','ទស្សនទាន','Policy recommendation'],['leave','លិខិតសុំអនុញ្ញាតច្បាប់','Leave request'],['absence','លិខិតសុំអនុញ្ញាតអវត្តមាន','Absence request'],['request','លិខិតស្នើសុំ','Request letter'],['coordination','លិខិតស្នើសុំសម្របសម្រួល','Coordination request'],['royal-greeting','សារលិខិតថ្វាយព្រះពរ','Royal greeting letter'],['greeting','សារលិខិតជូនពរ','Greeting letter'],['mission','លិខិតបេសកកម្ម','Mission letter'],['report','របាយការណ៍','Report'],['invite','លិខិតអញ្ជើញ','Invitation'],['notice','សេចក្តីជូនដំណឹង','Notice'],['other','ផ្សេងៗ','Other']],priority:[['normal','ធម្មតា','Normal'],['urgent','បន្ទាន់','Urgent'],['critical','បន្ទាន់បំផុត','Critical']],classification:[['normal','ធម្មតា','Normal'],['internal','ផ្ទៃក្នុង','Internal'],['secret','សម្ងាត់','Confidential']]};
// Preserve legacy category IDs and labels. No migration or record mutation.
const legacyCategories=[['admin','លិខិតរដ្ឋបាល','Administrative'],['permission','លិខិតអនុញ្ញាត','Permission']];
function metaOptions(k,current='',includeStored=false){return k==='category'?officeCategoryOptions(current,includeStored):metaChoices[k].map(([v,kh,en])=>[v,t(kh,en)])}
function metaValue(r,k){return r[k]??(k==='category'?'':'normal')}
function metaLabel(r,k){return metaOptions(k,metaValue(r,k)).find(([v])=>v===metaValue(r,k))?.[1]||String(metaValue(r,k))}
function metadataForm(r){return `<section class="smart-section"><h3>${t('ការចាត់ថ្នាក់ និងតាមដាន','Classification & follow-up')}</h3><div class="formgrid">${[['category',t('ប្រភេទលិខិត','Category')],['priority',t('អាទិភាព','Priority')],['classification',t('កម្រិតសម្ងាត់','Classification')]].map(([k,l])=>`<div><label for="meta-${k}">${l}</label><select id="meta-${k}">${metaOptions(k,metaValue(r,k)).map(([v,n])=>listOption(v,n,metaValue(r,k))).join('')}</select></div>`).join('')}<div><label for="meta-follow">${t('កាលបរិច្ឆេទតាមដាន','Follow-up date')}</label><input type="date" id="meta-follow" value="${esc(r.followUp||'')}"></div><label class="wide smart-check"><input id="meta-fav" type="checkbox" ${r.favorite?'checked':''}> ${t('សម្គាល់ជាលិខិតសំខាន់','Star this document')}</label><div class="wide"><label for="meta-text">${t('អត្ថបទសម្រាប់ស្វែងរក','Searchable text')}</label><textarea id="meta-text" placeholder="${t('បិទភ្ជាប់អត្ថបទពីឯកសារ ឬ Live Text','Paste extracted text from the document or Live Text')}">${esc(r.searchText||'')}</textarea><small>${t('កម្រិតសម្ងាត់គ្រាន់តែជាស្លាក មិនមែនការអ៊ិនគ្រីប។ អត្ថបទអាច Sync ទៅ Cloud។','Classification is a label, not encryption. Text can sync to cloud.')}</small></div></div></section>`}
function readMetadata(){return {category:$('meta-category').value,priority:$('meta-priority').value,classification:$('meta-classification').value,followUp:$('meta-follow').value,favorite:$('meta-fav').checked,searchText:$('meta-text').value.trim()}}
function metadataFields(r){return [[t('ប្រភេទលិខិត','Category'),metaLabel(r,'category')],[t('អាទិភាព','Priority'),metaLabel(r,'priority')],[t('កម្រិតសម្ងាត់','Classification'),metaLabel(r,'classification')],[t('កាលបរិច្ឆេទតាមដាន','Follow-up'),r.followUp],[t('សម្គាល់សំខាន់','Starred'),r.favorite?'★':'—'],[t('អត្ថបទសម្រាប់ស្វែងរក','Searchable text'),r.searchText,'wide']]}
function duplicateRefs(v,type,id){const ref=searchNorm(v.ref).replace(/^0+(?=\d)/,'');if(!ref)return [];return activeRows().filter(r=>r.id!==id&&r.type===type&&String(r.date).slice(0,4)===v.date.slice(0,4)&&searchNorm(r.ref).replace(/^0+(?=\d)/,'')===ref)}
function isDue(r){return !!datePeriod(r.followUp)&&r.followUp<=today()&&r.status!=='Completed'}
function followUpPanel(){const due=activeRows().filter(isDue).sort((a,b)=>a.followUp.localeCompare(b.followUp));return `<section class="panel smart-overview"><div class="sectionhead"><h3>${t('លិខិតត្រូវតាមដាន','Follow-up due')}</h3><span class="pill">${due.length}</span></div>${due.length?due.slice(0,5).map(r=>`<button class="smart-row" onclick="detail(${db.rows.indexOf(r)})"><span>${esc(r.subject)}</span><small>${esc(r.followUp)}</small></button>`).join(''):'<p class="muted">'+t('មិនមានលិខិតដល់ថ្ងៃតាមដាន','No due documents')+'</p>'}</section>`}
const activityLabels={create:['បង្កើតលិខិត','Created'],edit:['កែប្រែ','Edited'],status:['ប្ដូរស្ថានភាព','Status changed'],favorite:['ប្ដូរសម្គាល់','Star changed'],trash:['ផ្លាស់ទៅធុងសំរាម','Moved to trash'],recover:['ស្ដារលិខិត','Restored'],attach:['ភ្ជាប់ឯកសារ','Attached file'],remove:['ដកឯកសារ','Removed attachment']};
function logActivity(r,action){r.history=[...(Array.isArray(r.history)?r.history:[]),{action,at:new Date().toISOString()}].slice(-100)}
function historyPanel(r){const entries=Array.isArray(r.history)?r.history:[];return `<section class="panel"><h3>${t('ប្រវត្តិសកម្មភាព','Activity history')}</h3>${entries.length?entries.slice().reverse().map(x=>`<div class="smart-history"><strong>${esc(activityLabels[x.action]?t(...activityLabels[x.action]):x.action)}</strong><small>${esc(new Date(x.at).toLocaleString())}</small></div>`).join(''):'<p class="muted">'+t('មិនមានប្រវត្តិមុនកំណែ 8.0','No history before v8.0')+'</p>'}</section>`}
function trashView(){const rows=db.rows.filter(r=>r.deletedAt).sort((a,b)=>String(b.deletedAt).localeCompare(String(a.deletedAt)));return head(t('ធុងសំរាម','Trash'),t('លិខិតដែលបានលុប អាចស្ដារវិញបាន','Recover deleted documents'))+`<section class="panel smart-section">${rows.length?rows.map(r=>{const i=db.rows.indexOf(r);return `<div class="smart-trash"><div><strong>${esc(r.ref||r.id)} · ${esc(r.subject)}</strong><small>${esc(new Date(r.deletedAt).toLocaleString())} · ${(r.files||[]).length} ${t('ឯកសារ','files')}</small></div><div class="actions">${btn(t('ស្ដារវិញ','Restore'),"send('untrash',{id:db.rows["+i+"].id})",'back')}${btn(t('លុបជាអចិន្ត្រៃយ៍','Permanently delete'),"send('purge',{id:db.rows["+i+"].id})",'trash','danger')}</div></div>`}).join(''):'<p class="muted">'+t('ធុងសំរាមទទេ','Trash is empty')+'</p>'}</section>`}
function sizeLabel(n){return n>=1048576?(n/1048576).toFixed(1)+' MB':(n/1024).toFixed(1)+' KB'}
function localStorageStats(){const names=new Set(db.rows.flatMap(r=>r.files||[])),all=Object.values(attachments),linked=[...names].map(n=>attachments[n]).filter(x=>x instanceof Blob);return {count:linked.length,bytes:linked.reduce((n,b)=>n+b.size,0),all:all.reduce((n,b)=>n+(b?.size||0),0)}}
function managementSettings(){const s=localStorageStats();return `<section class="panel settings-storage">${settingsTitle('folder','ការគ្រប់គ្រងឯកសារ','Document management')}<div class="settingrow"><div><h3>${t('ធុងសំរាម','Trash')}</h3><p>${db.rows.filter(r=>r.deletedAt).length} ${t('លិខិត','documents')}</p></div>${btn(t('បើក','Open'),"go('trash')",'trash')}</div><div class="settingrow"><div><h3>${t('ទំហំឯកសារក្នុងឧបករណ៍','Local attachment storage')}</h3><p>${t('ឯកសារភ្ជាប់សកម្ម និងក្នុងធុងសំរាម','Referenced, including trash')}: ${s.count} · ${sizeLabel(s.bytes)}</p><p>${t('ឯកសារក្នុងឧបករណ៍សរុប','All local blobs')}: ${sizeLabel(s.all)}</p></div>${btn(t('សម្អាតឯកសារមិនប្រើក្នុងឧបករណ៍','Clean unused local files'),'cleanLocalFiles()','trash')}</div><div class="settingrow"><div><h3>${t('ទំហំ Cloud','Cloud storage')}</h3><p id="cloud-storage-info">${t('ចុចពិនិត្យដើម្បីរាប់ឯកសារក្នុងគណនីនេះ','Check actual objects in this account')}</p></div>${btn(t('ពិនិត្យ','Check'),'checkCloudStorage()','reports')}</div></section>`}
async function cleanLocalFiles(){if(busy)return;busy=true;try{const used=new Set(db.rows.flatMap(r=>r.files||[]));const unused=Object.keys(attachments).filter(n=>!used.has(n));if(!unused.length){$('notice').textContent=t('មិនមានឯកសារមិនប្រើ','No unused local files');return}if(!await askConfirm({title:t('សម្អាតឯកសារមិនប្រើ','Clean unused files?'),message:t('លុបតែឯកសារក្នុងឧបករណ៍ដែលមិនភ្ជាប់នឹងលិខិតណាមួយ រួមទាំងធុងសំរាម។','Remove only local files not referenced by any record, including Trash.'),item:String(unused.length),accept:t('សម្អាត','Clean')}))return;const files={...attachments};unused.forEach(n=>delete files[n]);await persist(db,files);attachments=files;render()}catch(e){$('notice').textContent=String(e)}finally{busy=false}}
async function checkCloudStorage(){if(busy||!cloudSession){$('cloud-storage-info').textContent=t('សូមភ្ជាប់ Cloud ជាមុន ឬសាកម្ដងទៀត','Connect cloud first or retry');return}busy=true;try{await refreshSession();let bytes=0,count=0,offset=0;while(true){const objects=await cloudFetch('/storage/v1/object/list/docregistry-private',{method:'POST',body:{prefix:cloudSession.uid,limit:100,offset,sortBy:{column:'name',order:'asc'}}});if(!Array.isArray(objects))throw Error('Invalid storage response');for(const o of objects){if(o.id){count++;bytes+=Number(o.metadata?.size)||0}}if(objects.length<100)break;offset+=objects.length;if(offset>=100000)throw Error('Too many objects to count safely')}const e=$('cloud-storage-info');if(e)e.textContent=`${count} ${t('ឯកសារ','objects')} · ${sizeLabel(bytes)} · ${t('ក្នុងគណនីនេះ (រួមឯកសារចាស់ដែលនៅសល់)','This account, including retained old files')}`}catch(e){$('cloud-storage-info').textContent=String(e)}finally{busy=false}}


const LOCK_KEY='docregistry-local-lock-v1';
let lockConfig=null,screenLocked=false,unlockAttempts=0,unlockAfter=0;
try{lockConfig=JSON.parse(localStorage.getItem(LOCK_KEY)||'null');if(lockConfig&&(!/^[0-9a-f]{32}$/.test(lockConfig.salt)||!/^[0-9a-f]{64}$/.test(lockConfig.hash)))lockConfig=null}catch{}
screenLocked=!!lockConfig;
async function pinHash(pin,salt){const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits']);const bytes=Uint8Array.from(salt.match(/../g),x=>parseInt(x,16));const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:bytes,iterations:150000},key,256);return Array.from(new Uint8Array(bits),x=>x.toString(16).padStart(2,'0')).join('')}
function lockSettings(){return `<section class="panel settings-security">${settingsTitle('settings','ចាក់សោផ្ទាំងកម្មវិធី','Privacy screen lock')}<p class="muted">${t('PIN សម្រាប់បិទបាំងផ្ទាំងលើឧបករណ៍នេះប៉ុណ្ណោះ។ មិនអ៊ិនគ្រីប Database ទេ។','PIN hides the interface on this device only. It does not encrypt the database.')}</p>${lockConfig?`<div class="actions smart-section">${btn(t('ចាក់សោឥឡូវ','Lock now'),'lockNow()','settings','primary')}</div><form class="smart-section" onsubmit="event.preventDefault();disableLock()"><label for="lock-old">${t('PIN បច្ចុប្បន្ន','Current PIN')}</label><input id="lock-old" type="password" inputmode="numeric" autocomplete="off" required><button type="submit">${t('បិទការចាក់សោ','Disable lock')}</button></form>`:`<form class="smart-section" onsubmit="event.preventDefault();enableLock()"><label for="lock-new">${t('កំណត់ PIN ៦–១២ ខ្ទង់','Set a 6–12 digit PIN')}</label><input id="lock-new" type="password" inputmode="numeric" pattern="[0-9]{6,12}" autocomplete="off" required><label for="lock-repeat">${t('បញ្ជាក់ PIN','Confirm PIN')}</label><input id="lock-repeat" type="password" inputmode="numeric" autocomplete="off" required><button type="submit">${t('រក្សាទុក PIN','Enable lock')}</button></form>`}<p id="lock-msg" class="muted" role="status"></p></section>`}
async function enableLock(){if(busy||lockConfig)return;const pin=$('lock-new').value,again=$('lock-repeat').value;if(!/^\d{6,12}$/.test(pin)||pin!==again){$('lock-msg').textContent=t('PIN មិនត្រឹមត្រូវ ឬមិនដូចគ្នា','PIN invalid or does not match');return}busy=true;try{const salt=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');const cfg={salt,hash:await pinHash(pin,salt)};localStorage.setItem(LOCK_KEY,JSON.stringify(cfg));lockConfig=cfg;render()}catch(e){$('lock-msg').textContent=String(e)}finally{busy=false}}
async function disableLock(){if(busy||!lockConfig)return;busy=true;try{if(await pinHash($('lock-old').value,lockConfig.salt)!==lockConfig.hash){$('lock-msg').textContent=t('PIN មិនត្រឹមត្រូវ','Incorrect PIN');return}localStorage.removeItem(LOCK_KEY);lockConfig=null;render()}catch(e){$('lock-msg').textContent=String(e)}finally{busy=false}}
function lockNow(){if(!lockConfig||busy)return;leaveDraft();navTrail.length=0;screenLocked=true;selected=null;draftFiles=[];page='home';$('notice').textContent='';renderLock()}
function renderLock(){motion22ClearToast();document.body.classList.add('screen-locked');$('nav').innerHTML='';$('notice').textContent='';$('main').innerHTML=`<section class="panel privacy-lock"><div class="brandmark"><img class="party-emblem" src="./party-logo.png" alt="" width="768" height="768"></div><p class="party-name">${t('គណបក្សកម្ពុជារុងរឿង','Prosperous Cambodia Party')}</p><h2>${t('បញ្ជីចេញ-ចូល','Document registry')}</h2><p>${t('បញ្ចូល PIN ដើម្បីបើកកម្មវិធី','Enter PIN to unlock')}</p><form onsubmit="event.preventDefault();unlockScreen()"><input id="unlock-pin" type="password" inputmode="numeric" autocomplete="off" aria-label="PIN" required><button class="primary" type="submit">${t('បើកសោ','Unlock')}</button></form><p id="unlock-msg" role="status" class="muted"></p></section>`;motion22Play(document.querySelector('.privacy-lock'),'motion22-rise')}
async function unlockScreen(){if(busy||!screenLocked)return;if(Date.now()<unlockAfter){$('unlock-msg').textContent=t('សូមរង់ចាំ ៣០ វិនាទី','Wait 30 seconds');return}busy=true;try{if(await pinHash($('unlock-pin').value,lockConfig.salt)!==lockConfig.hash){if(++unlockAttempts>=5){unlockAttempts=0;unlockAfter=Date.now()+30000}$('unlock-msg').textContent=t('PIN មិនត្រឹមត្រូវ','Incorrect PIN');$('unlock-pin').value='';motion22Play($('unlock-msg'),'motion22-pop');return}unlockAttempts=0;screenLocked=false;document.body.classList.remove('screen-locked');render();cloudKick()}catch(e){$('unlock-msg').textContent=String(e)}finally{busy=false}}
(async()=>{try{let saved=await read();if(saved){db=saved.registry;attachments=saved.attachments||{}}if(localStorage.getItem('theme')==='light')document.body.classList.add('light');initOffice();cloudInit(saved);render();if(location.protocol!=='file:' && 'serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(reg=>{const warm=()=>{if(navigator.onLine)reg.active?.postMessage('warm-fonts')};warm();window.addEventListener('online',warm);navigator.serviceWorker.addEventListener('controllerchange',warm)}).catch(e=>$('notice').textContent='Offline setup failed: '+e.message)} }catch(e){$('main').textContent='Cannot open local database: '+e.message}})();
