/* Platform wrapper: Poki / CrazyGames / standalone.
   Add the SDK <script> tag of the portal you publish to (see README). Everything below works without an SDK too. */
window.P=(function(){
  var kind='none',sdk=null,ls=null,mem={};
  try{ls=window.localStorage;ls.getItem('x')}catch(e){ls=null}
  function done1(f){var d=false;return function(){if(!d){d=true;f&&f()}}}
  var P={
    kind:function(){return kind},
    store:{
      get:function(k){try{var v=sdk&&sdk.data?sdk.data.getItem(k):ls?ls.getItem(k):mem[k];return v==null?null:v}catch(e){return mem[k]||null}},
      set:function(k,v){try{if(sdk&&sdk.data)sdk.data.setItem(k,v);else if(ls)ls.setItem(k,v);else mem[k]=v}catch(e){mem[k]=v}}
    },
    init:function(){return new Promise(function(res){
      var ok=done1(res);setTimeout(ok,3000);
      try{
        if(window.PokiSDK){kind='poki';PokiSDK.init().then(ok,ok)}
        else if(window.CrazyGames&&window.CrazyGames.SDK){CrazyGames.SDK.init().then(function(){kind='cg';sdk=CrazyGames.SDK;ok()},ok)}
        else ok();
      }catch(e){ok()}
    })},
    loaded:function(){try{if(kind=='poki')PokiSDK.gameLoadingFinished()}catch(e){}},
    start:function(){try{if(kind=='poki')PokiSDK.gameplayStart();else if(sdk)sdk.game.gameplayStart()}catch(e){}},
    stop:function(){try{if(kind=='poki')PokiSDK.gameplayStop();else if(sdk)sdk.game.gameplayStop()}catch(e){}},
    happy:function(){try{if(kind=='poki')PokiSDK.happyTime(.6);else if(sdk)sdk.game.happytime()}catch(e){}},
    canReward:function(){return kind!='none'},
    /* between runs: call pause() when the ad starts, resume() when it ends */
    mid:function(pause,resume){return new Promise(function(res){
      var end=done1(function(){try{resume()}catch(e){}res()});
      try{
        if(kind=='poki'){pause();PokiSDK.commercialBreak().then(end,end)}
        else if(sdk)sdk.ad.requestAd('midgame',{adStarted:pause,adFinished:end,adError:end});
        else res();
      }catch(e){end()}
    })},
    /* rewarded ad: resolves true only when the ad was watched */
    reward:function(pause,resume){return new Promise(function(res){
      var end=done1(function(){try{resume()}catch(e){}});
      try{
        if(kind=='poki'){pause();PokiSDK.rewardedBreak().then(function(ok){end();res(!!ok)},function(){end();res(false)})}
        else if(sdk)sdk.ad.requestAd('rewarded',{adStarted:pause,adFinished:function(){end();res(true)},adError:function(){end();res(false)}});
        else res(false);
      }catch(e){end();res(false)}
    })}
  };
  return P;
})();
