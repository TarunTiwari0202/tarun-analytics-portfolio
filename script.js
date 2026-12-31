const projects = {
  daikibo: {
    org: "Deloitte Data Analytics Job Simulation · Tableau",
    title: "Daikibo Factory Downtime",
    summary: "A practical telemetry visualization exercise for identifying manufacturing downtime by site and equipment type.",
    content: '<h3>The business question</h3><p>Which factory has the most downtime, and which device types contribute most within that factory?</p><h3>My approach</h3><ul><li>Created a calculated indicator for unhealthy telemetry events.</li><li>Built two charts in Tableau: downtime by factory and by device type.</li><li>Combined the charts into a dashboard that allows site-level exploration.</li></ul><h3>Dashboard</h3><img src="daikibo-dashboard.webp" alt="Actual Tableau project screenshot. Seiko factory is highlighted, with LaserWelder showing the most downtime for that selection."><p>The selected Seiko factory shows the largest downtime bar, and LaserWelder dominates its device-level view.</p><div class="dialog-note">This was a simulated business exercise, not employment with Deloitte or Daikibo.</div>'
  },
  geldium: {
    org: "Tata iQ Job Simulation · Exploratory Data Analysis",
    title: "Geldium Customer Risk Analysis",
    summary: "An exploratory analysis of a supplied 500-customer dataset to assess its readiness for delinquency risk modeling.",
    content: '<h3>What I investigated</h3><ul><li>500 customer records and 19 original variables.</li><li>80 delinquent customers (16%) and 420 non-delinquent customers (84%).</li><li>70 missing entries treated across income, credit score and loan balance.</li><li>4 unusual credit utilization values flagged; no duplicate customer IDs found.</li></ul><h3>Findings and limitations</h3><p>Debt-to-income ratio showed the clearest positive difference across the tested threshold comparisons, but all tested linear correlations with delinquency were weak. Conflicting payment-history measures also require reconciliation.</p><h3>Deliverables</h3><p>Excel dashboard and a six-page exploratory analysis report documenting data quality, methods and limitations.</p><div class="dialog-note">Descriptive findings only. This analysis did not establish causation or train a predictive model.</div>'
  },
  equality: {
    org: "Deloitte Data Analytics Job Simulation · Microsoft Excel",
    title: "Employee Compensation Equality",
    summary: "A spreadsheet classification task using job-role and factory compensation equality scores.",
    content: '<h3>The task</h3><p>Classify the supplied equality scores, where zero is ideal, into three categories using clear threshold rules.</p><h3>My approach</h3><ul><li>Added an Equality Class column to the existing data.</li><li>Used a nested conditional Excel formula to distinguish fair, unfair and highly discriminative scores.</li><li>Applied the formula to the full table so classifications remained consistent across factories and job roles.</li></ul><h3>Deliverable</h3><p>Completed Excel equality classification table.</p><div class="dialog-note">The values shown on the project card are illustrative scores, not actual employee results.</div>'
  },
  model: {
    org: "Tata iQ Job Simulation · Predictive Analytics Plan",
    title: "Predictive Delinquency Model",
    summary: "A conceptual plan for estimating customer delinquency risk with an interpretable binary classification model.",
    content: '<h3>Proposed approach</h3><ul><li>Logistic regression as an interpretable baseline.</li><li>Five candidate features: credit utilization, missed payments, debt-to-income ratio, credit score and income.</li><li>Stratified train/test split to preserve the 16% delinquency class.</li></ul><h3>Responsible use</h3><p>Evaluate performance across customer groups, test fairness and explain predictions. Use risk scores to support human-reviewed decisions rather than automatically determine credit outcomes.</p><h3>Deliverable</h3><p>A written predictive model plan, including the proposed workflow and evaluation approach.</p><div class="dialog-note">This was a model design exercise. No trained model, accuracy figure or deployed credit system is claimed.</div>'
  }
};
const menu=document.querySelector('.mobile-menu'),nav=document.querySelector('#navlinks');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}));
const filters=document.querySelectorAll('.filter'),cards=document.querySelectorAll('.project-card');
filters.forEach(filter=>filter.addEventListener('click',()=>{const value=filter.dataset.filter;filters.forEach(f=>{f.classList.toggle('active',f===filter);f.setAttribute('aria-pressed',String(f===filter))});let count=0;cards.forEach(card=>{const show=value==='all'||card.dataset.categories.split(' ').includes(value);card.hidden=!show;if(show)count++});document.querySelector('#filter-status').textContent='Showing '+count+' project'+(count===1?'':'s')+'.'}));
const dialog=document.querySelector('#project-dialog');let opener;
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{const p=projects[button.dataset.project];opener=button;document.querySelector('#dialog-org').textContent=p.org;document.querySelector('#dialog-title').textContent=p.title;document.querySelector('#dialog-summary').textContent=p.summary;document.querySelector('#dialog-content').innerHTML=p.content;dialog.showModal();document.body.style.overflow='hidden';}));
dialog.querySelectorAll('.close-dialog,.close-bottom').forEach(button=>button.addEventListener('click',()=>dialog.close()));
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>{document.body.style.overflow='';opener?.focus()});
const copyEmail=document.querySelector('.copy-email');
copyEmail.addEventListener('click',async()=>{
  const status=document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText('tarun.tiwari22005@gmail.com');
    copyEmail.textContent='Copied!';
    status.textContent='Email address copied to clipboard.';
    setTimeout(()=>{copyEmail.textContent='Copy email';},2000);
  } catch {
    status.textContent='Copy failed. Select the email address to copy it.';
    copyEmail.textContent='Copy unavailable';
  }
});
