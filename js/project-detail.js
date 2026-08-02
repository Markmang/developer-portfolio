(function(){
  const id=document.body.dataset.projectId;
  const project=window.portfolioProjects.find(item=>item.id===id);
  const root=document.getElementById('project-detail');
  if(!project){root.innerHTML='<p>Project not found.</p>';return}

  const list=(items)=>`<ul>${items.map(item=>`<li>${item}</li>`).join('')}</ul>`;
  const section=(label,title,content)=>content?`<section><p class="section-label">${label}</p>${title?`<h2>${title}</h2>`:''}${content}</section>`:'';
  const related=window.portfolioProjects.filter(item=>item.id!==id).slice(0,2);
  const architecture=project.architectureImage?section('ARCHITECTURE','',`<img src="../${project.architectureImage}" alt="${project.title} architecture diagram" loading="lazy">`):'';
  const gallery=project.screenshots?.length?section('SCREENSHOTS','',`<div class="gallery">${project.screenshots.map(src=>`<img src="../${src}" alt="${project.title} screenshot" loading="lazy">`).join('')}</div>`):'';
  const problemTitle=project.id==='ai-email-assistant'?'From email noise to useful action.':`How ${project.title} solves it.`;
  const problemSolution=project.problem||project.solution?section('PROBLEM & SOLUTION',problemTitle,`${project.problem?`<p><strong>Problem:</strong> ${project.problem}</p>`:''}${project.solution?`<p><strong>Solution:</strong> ${project.solution}</p>`:''}`):'';
  const challenges=project.challenges?.length?section('DEVELOPMENT CHALLENGES','',list(project.challenges)):'';
  const improvements=project.futureImprovements?.length?`<h3>Future improvements</h3>${list(project.futureImprovements)}`:'';
  root.innerHTML=`
    <section class="detail-hero"><p class="section-label">${project.category}</p><h1>${project.title}</h1><p>${project.shortDescription}</p>${project.github||project.demo?`<div class="cta-row">${project.github?`<a class="button" href="${project.github}" target="_blank" rel="noopener">GitHub repository ↗</a>`:''}${project.demo?`<a class="button button-secondary" href="${project.demo}" target="_blank" rel="noopener">Live demo ↗</a>`:''}</div>`:''}<img src="../${project.thumbnail}" alt="${project.title} workflow" loading="lazy"></section>
    ${section('OVERVIEW','Overview',`<p>${project.fullDescription}</p>`)}${problemSolution}${architecture}
    ${section('TECHNOLOGY STACK','',list(project.technologies))}${section('FEATURES','',list(project.features))}${challenges}
    ${section('LESSONS & FUTURE IMPROVEMENTS','',`${list(project.lessons)}${improvements}`)}${gallery}
    ${related.length?section('RELATED PROJECTS','',related.map(item=>`<p><a class="text-link" href="${item.id}.html">${item.title} →</a></p>`).join('')):''}
    <a class="text-link" href="../index.html#projects">← Back to portfolio</a>`;
}());
