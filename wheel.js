// The stationary caliper sits between two synchronised rotating layers.
const showWheel = (() => {
  const rim = document.querySelector('.rim')
  rim.innerHTML = `
    <div class="spin brake-disc"><img src="assets/shade-layer-ceramic-rotor.webp" alt=""></div>
    <img class="caliper" src="assets/layer-ceramic-caliper.webp" alt="">
    <div class="spin outer-wheel">
      <div class="rubber"></div>
      <div class="spokes"></div>
    </div>`
  function layer(selector,standard){
    const group=rim.querySelector(selector)
    let requested=''
    const base=new Image()
    base.alt=''
    base.src='assets/'+standard+'.webp'
    base.className='show'
    group.append(base)
    return (name,commit)=>{
      if(requested===name)return
      requested=name
      let img=base
      if(name!==standard){
        img=new Image()
        img.alt=''
        img.decoding='async'
        img.src='assets/'+name+'.webp'
      }
      function swap(){
        if(requested!==name)return
        commit()
        if(!img.parentNode)group.append(img)
        // Establish the transparent start state before the CSS transition.
        void img.offsetWidth
        for(const node of [...group.children]){
          node.classList.toggle('show',node===img)
          if(node!==img && node!==base){
            Promise.allSettled(node.getAnimations().map(a=>a.finished)).then(()=>{
              if(!node.classList.contains('show'))node.remove()
            })
          }
        }
      }
      if(img===base)swap()
      else img.decode().then(swap).catch(error=>{
        if(requested===name)requested=''
        console.error('Wheel asset unavailable',name,error)
      })
    }
  }
  const spokes=layer('.spokes','shade-layer-rim'), rubber=layer('.rubber','layer-tyre0')
  return (wheel,tire,option)=>{
    spokes(wheel?'shade-forged-'+(wheel-1):'shade-layer-rim',()=>option('wheel',wheel))
    rubber('layer-tyre'+tire,()=>option('tire',tire))
  }
})()
