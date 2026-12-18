(() => {
  const path='/engineering-quest/build/'
  function link(){
    const el=document.querySelector('.sq-today,.sq-qhero,.academy-head,.sq-search,eq-mission,.mm-ask,.jy-teach-top') || [...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='New Game')
    if(!el)return
    let a=document.getElementById('buildWorld')
    if(!a){
      a=document.createElement('a')
      a.id='buildWorld'
      a.style.cssText='display:flex;align-items:center;justify-content:space-between;padding:14px 18px;background:linear-gradient(115deg,#09546a,#106e66);color:white;border:1px solid #70e4bd;border-radius:16px;margin:10px auto;width:100%;box-sizing:border-box;text-decoration:none;font:bold 16px system-ui;max-width:680px'
      a.innerHTML='<span>⚒ &nbsp; Build Your World · 3D</span><span style="color:#ffda78">Play ▸</span>'
      el.after(a)
    }
    const district=document.querySelector('.academy-head')?.textContent.match(/ACADEMY (\d+) OF/)
    a.href=path+(district?'?district='+(Number(district[1])-1):'')
    if(district)for(const node of document.querySelectorAll('button.chapter-node')){
      const slot=node.getAttribute('aria-label')?.match(/Chapter (\d+)/)
      if(!slot||node.nextElementSibling?.classList.contains('siteLink'))continue
      const b=document.createElement('a')
      b.href=a.href+'&site='+(Number(slot[1])-1)
      b.className='siteLink'
      b.style.cssText='display:block;color:#72e9cd;text-align:right;padding:8px;font-weight:bold'
      b.textContent='Build in 3D ▸'
      node.after(b)
    }
  }
  new MutationObserver(link).observe(document.querySelector('#root'),{childList:true,subtree:true})
  link()
})()
