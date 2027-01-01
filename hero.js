// The camera deck controls intent. Only decoded, presented frames confirm playback.
const heroVideo=document.querySelector('.night-loop')
let heroVisible=false,heroPlaying=false,heroTimer
let heroMode='idle',heroRun=0,heroWatch,heroFrame,heroRequest=0
let heroRetry=0,heroLastTime=0,heroLastPTS=-1,heroLastCount=0,heroFrames=0
let heroClockAt=0,heroFrameAt=0,heroAwaitGesture=false
const heroNow=()=>performance.now()
heroVideo.muted=true
function heroLite(){
 if(location.protocol==='file:')return false
 const c=navigator.connection
 if(c?.saveData||navigator.deviceMemory<=2||navigator.hardwareConcurrency<=2)return true
 const poster=document.querySelector('.night img')
 const t=performance.getEntriesByName(poster.currentSrc||poster.src).at(-1)
 if(t?.transferSize>0)return t.responseEnd-t.responseStart>490
 if(location.hostname==='127.0.0.1'||location.hostname==='localhost')return false
 return /^(slow-2g|2g|3g)$/.test(c?.effectiveType)||c?.downlink>0&&c.downlink<5
}
function stopHeroTasks(){
 clearTimeout(heroTimer);clearInterval(heroWatch)
 if(heroFrame!=null)heroVideo.cancelVideoFrameCallback?.(heroFrame)
 heroFrame=null
 heroRequest++
}
function frameDelivered(pts){
 if(pts===heroLastPTS)return
 if(heroLastPTS>=0){
  heroFrames++
  if(!heroVideo.classList.contains('ready'))heroVideo.classList.add('ready')
 }
 heroLastPTS=pts
 heroFrameAt=heroNow()
}
function watchFrames(run){
 heroLastPTS=-1
 heroFrameAt=heroClockAt=heroNow()
 heroLastTime=heroVideo.currentTime
 heroLastCount=heroVideo.getVideoPlaybackQuality?.().totalVideoFrames||0
 if(heroVideo.requestVideoFrameCallback){
  const tick=(_,m)=>{
   if(run!==heroRun||!heroPlaying)return
   frameDelivered(m.mediaTime)
   heroFrame=heroVideo.requestVideoFrameCallback(tick)
  }
  heroFrame=heroVideo.requestVideoFrameCallback(tick)
 }
 heroWatch=setInterval(()=>{
  if(!heroPlaying||run!==heroRun||document.hidden)return
  const t=heroVideo.currentTime,now=heroNow()
  if(Math.abs(t-heroLastTime)>.008){heroLastTime=t;heroClockAt=now}
  if(!heroVideo.requestVideoFrameCallback){
   const count=heroVideo.getVideoPlaybackQuality?.().totalVideoFrames
   if(count===undefined||count!==heroLastCount){frameDelivered(t);heroLastCount=count}
  }
  // A loaded stream without progress needs a shorter recovery window
  // than the initial network buffer on a slow device.
  const limit=heroLastPTS<0?(heroMode==='720p'?4500:heroRetry?1400:2650)
   :heroMode==='1080p'?(heroRetry?850:1250):2000
  if(now-heroClockAt<limit&&now-heroFrameAt<limit)return
  if(heroRetry===0){
   heroRetry++
   heroClockAt=heroFrameAt=now
   heroVideo.pause()
   playHero(run)
   return
  }
  heroFail(run)
 },250)
}
function playHero(run){
 if(run!==heroRun||!heroPlaying)return
 const id=++heroRequest
 const failed=()=>{if(id===heroRequest)heroFail(run)}
 try{Promise.resolve(heroVideo.play()).catch(failed)}
 catch{failed()}
}
function heroFail(run){
 if(!heroPlaying||run!==heroRun)return
 if(heroMode==='1080p'){
  prepareHero(true)
  return
 }
 // Do not repeatedly download a broken source or fight an autoplay policy.
 stopHeroTasks()
 heroRun++
 heroAwaitGesture=true
 heroVideo.pause()
}
// Keep the same element and its buffer across pauses and camera trips.
// The MP4 has moov first. The browser handles byte ranges and loop playback.
function prepareHero(forceLite=false){
 if(!heroPlaying)return
 stopHeroTasks()
 const run=++heroRun
 heroRetry=0;heroAwaitGesture=false
 const lite=forceLite||heroMode==='720p'||(heroMode==='idle'&&heroLite())
 const mode=lite?'720p':'1080p'
 if(heroMode!==mode||heroVideo.error){
  heroVideo.pause()
  heroMode=mode
  heroFrames=0
  heroVideo.src=lite?'assets/drive-lite.mp4':'assets/drive.mp4'
 }
 watchFrames(run)
 playHero(run)
}
heroVideo.addEventListener('error',()=>{
 if(heroVideo.error&&!heroAwaitGesture)heroFail(heroRun)
})
function syncHero(){
 const play=heroVisible&&!motion.matches&&!paused&&!document.hidden
 if(play===heroPlaying)return
 heroPlaying=play
 const run=++heroRun
 stopHeroTasks()
 if(!play){heroVideo.pause();return}
 if(heroMode!=='idle'){
  if(!heroAwaitGesture||navigator.userActivation?.isActive)prepareHero()
  return
 }
 heroTimer=setTimeout(()=>{
  let settled=false
  const done=()=>{
   if(settled||run!==heroRun||!heroPlaying)return
   settled=true;clearTimeout(heroTimer)
   prepareHero()
  }
  heroTimer=setTimeout(done,850)
  const poster=document.querySelector('.night img').decode().catch(()=>{})
  Promise.allSettled([poster,neighbourReady]).then(done)
 },location.protocol==='file:'||deck.to===0?0:680)
}
function retryHero(event){
 if(!heroAwaitGesture||!event.isTrusted||!heroPlaying||document.hidden||event.target.closest?.('#pause'))return
 prepareHero(!!heroVideo.error)
}
document.addEventListener('pointerdown',retryHero,true)
document.addEventListener('keydown',retryHero,true)
document.addEventListener('visibilitychange',syncHero)

// 24 fps loop, sampled every third frame. Map car landmarks to the opening
// shot in 960 x 540 coordinates. Never read or copy hero pixels at runtime.
const drivePose=[[1.00017,-0.03,-0.21],[0.99956,1.29,-0.43],[0.99892,2.69,-0.59],[0.99829,4.09,-0.73],[0.99758,5.61,-0.69],[0.99707,7.08,-0.86],[0.99622,8.77,-0.75],[0.99445,11.13,-0.04],[0.99272,13.42,0.63],[0.99167,15.19,1.03],[0.98881,18.14,2.38],[0.98635,20.87,3.56],[0.98392,23.32,5.02],[0.98395,24.08,5.36],[0.98348,24.84,5.8],[0.98366,25.48,5.51],[0.98216,26.85,5.83],[0.98007,28.61,6.52],[0.9769,30.73,7.81],[0.97438,32.46,8.87],[0.97387,32.62,8.88],[0.97329,32.86,8.45],[0.97366,32.31,7.52],[0.97304,32.23,7.09],[0.97319,31.46,6.49],[0.97439,29.85,5.32],[0.97491,28.7,4.69],[0.97581,27.01,4.26],[0.97571,26.08,4.29],[0.97673,24.29,3.77],[0.97803,22.42,3.05],[0.97939,20.34,2.72],[0.98092,18.17,2.4],[0.98208,16.17,2.71],[0.98341,14.19,2.79],[0.98466,12.31,3.08],[0.98695,9.95,2.58],[0.98963,7.32,2.16],[0.99133,5.42,2.24],[0.99309,3.47,2.37],[0.99333,2.76,3.12],[0.99493,1.38,2.88],[0.99595,0.76,2.56],[0.99757,-0.27,1.81],[0.9985,-0.81,1.59],[0.99875,-0.93,1.78],[0.99998,-1.39,0.92],[1.00044,-1.08,0.25]]
function alignDrive(weight){
 if(!weight||heroLastPTS<0){heroVideo.style.transform='';return}
 const p=heroLastPTS*8,i=Math.floor(p)%drivePose.length
 const pose=drivePose[i].map((v,k)=>v+(drivePose[(i+1)%drivePose.length][k]-v)*(p%1))
 const [s,x,y]=pose
 heroVideo.style.transform='translate('+x*weight/9.6+'%,'+y*weight/5.4+'%) scale('+(1+(s-1)*weight)+')'
}
