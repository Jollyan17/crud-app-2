// Step 5: the live board.

async function refreshQuietly() {                    //console.log('OUTPUT')
 
  try{
  allPosts = await request("/posts");
  showPosts();
 } catch(e){}
  
}

function toggleLive() {
  //let intervalId;
  if( liveInput.checked ){
    timerId = setInterval(refreshQuietly,10000);      //intervalId= setInterval(refreshQuietly, 10000);  memory leack
  }else{
    clearInterval(timerId);
    timerId = null;
  }
  }



  // TODO 1: if liveInput.checked, start setInterval(refreshQuietly, 10000) and keep the id in timerId
 

