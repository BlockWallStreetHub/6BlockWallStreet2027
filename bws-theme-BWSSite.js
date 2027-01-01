(function(){
function p(c){var m=c&&c.match(/rgba?\(([^)]+)\)/);if(!m)return null;var v=m[1].split(/[, \/]+/).map(Number);return{r:v[0],g:v[1],b:v[2],a:v.length>3?v[3]:1}}
function L(c){function f(x){x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)}return .2126*f(c.r)+.7152*f(c.g)+.0722*f(c.b)}
function bg(e){var st=[];for(;e&&e.nodeType===1;e=e.parentElement){var s=getComputedStyle(e),c=p(s.backgroundColor);if(s.backgroundImage.indexOf('url(')>-1)return null;
var g=s.backgroundImage.indexOf('gradient')>-1&&p((s.backgroundImage.match(/rgba?\([^)]+\)/)||[''])[0]);if(g&&g.a>.6)c=g;if(c&&c.a>0){st.push(c);if(c.a>=.99)break}}
var o={r:246,g:242,b:233};for(var i=st.length-1;i>=0;i--){var k=st[i];o={r:k.r*k.a+o.r*(1-k.a),g:k.g*k.a+o.g*(1-k.a),b:k.b*k.a+o.b*(1-k.a)}}return o}
function run(){var all=document.body.getElementsByTagName('*');for(var i=0;i<all.length;i++){var e=all[i];if(e.closest('.bwsx,svg,canvas'))continue;
var own=/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName);for(var n=e.firstChild;n&&!own;n=n.nextSibling)if(n.nodeType===3&&n.nodeValue.trim())own=true;if(!own)continue;
var s=getComputedStyle(e),f=p(s.color);if(!f||s.webkitTextFillColor==='rgba(0, 0, 0, 0)')continue;var b=bg(e);if(!b)continue;
var a=L(f),c=L(b),r=(Math.max(a,c)+.05)/(Math.min(a,c)+.05);if(r<3.6||f.a<.5)e.style.setProperty('color',c>.22?'#10131a':'#f6f2e9','important')}}
var t;function later(){clearTimeout(t);t=setTimeout(run,150)}
function go(){run();new MutationObserver(later).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','open']});addEventListener('load',later);addEventListener('click',later)}
document.readyState==='loading'?addEventListener('DOMContentLoaded',go):go();})();