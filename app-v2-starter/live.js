// Step 5: the live board.

async function refreshQuietly() {
  //console.log('OUTPUT')
  try{
  allPosts = await request("/posts");
  showPosts();
 } catch(e){}
  // TODO 1: in try: load the posts into allPosts and call showPosts()
  // TODO 2: in catch: do nothing (the next tick will try again)
}

function toggleLive() {
  //let intervalId;
  if( liveInput.checked ){
    //intervalId= setInterval(refreshQuietly, 10000);  memory leack
    timerId = setInterval(refreshQuietly,10000);
  }else{
    clearInterval(timerId);
    timerId = null;
  }
  }
  // TODO 1: if liveInput.checked, start setInterval(refreshQuietly, 10000) and keep the id in timerId
  // TODO 2: else clearInterval(timerId) and set timerId to null

