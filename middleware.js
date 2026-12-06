import { next, rewrite } from '@vercel/edge';
const enc=new TextEncoder();
const cookie='__Host-training';
const noStore={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex','Referrer-Policy':'no-referrer'};
const fail=(text,status)=>new Response(text,{status,headers:{...noStore,'Content-Type':'text/html; charset=utf-8'}});
const back='<p><a href="/index.html#entry">연수 소개로 돌아가기</a></p>';
async function key(p){return crypto.subtle.importKey('raw',enc.encode(p),{name:'HMAC',hash:'SHA-256'},false,['sign','verify'])}
const message=e=>enc.encode('training:v1:'+e);
async function hash(s){return new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(s)))}
export const config={matcher:'/:path*'};
export default async function middleware(req){
 const url=new URL(req.url), path=url.pathname;
 if(['GET','HEAD'].includes(req.method)){
  if(path==='/'||path==='/index.html'){const home=new URL(req.url);home.pathname='/guide.html';return rewrite(home)}
  if(['/guide.html','/meta.html','/meta-viewer.js','/campus.glb'].includes(path)||(/^\/(showcase|guideline)\/[a-z0-9-]+\.webp$/.test(path)||/^\/signage\/[a-z0-9-]+\.(gif|png|webp)$/.test(path)||path==='/signage.html'))return next();
 }
 const pw=process.env.TRAINING_PASSWORD;
 if(!pw)return fail('자료실을 준비 중입니다.'+back,503);
 const now=Math.floor(Date.now()/1000);
 if(path==='/member-login'&&req.method==='POST'){
  if(req.headers.get('origin')!==url.origin)return fail('요청 주소를 확인하세요.'+back,403);
  if(!(req.headers.get('content-type')||'').startsWith('application/x-www-form-urlencoded'))return fail('지원하지 않는 요청입니다.'+back,415);
  const body=await req.text();if(body.length>4096)return fail('입력을 확인하세요.'+back,400);
  const entered=new URLSearchParams(body).get('password')||'';const a=await hash(entered),b=await hash(pw);let diff=0;for(let i=0;i<a.length;i++)diff|=a[i]^b[i];if(diff!==0)return fail('비밀번호가 맞지 않습니다. 신청 후 안내받은 비밀번호를 확인하세요.'+back,401);
  const exp=String(now+4*3600);const sig=Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',await key(pw),message(exp))),x=>x.toString(16).padStart(2,'0')).join('');return new Response(null,{status:303,headers:{...noStore,Location:'/library.html','Set-Cookie':cookie+'='+exp+'.'+sig+'; Max-Age=14400; Path=/; Secure; HttpOnly; SameSite=Strict'}})
 }
 const value=(req.headers.get('cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(cookie+'='))?.slice(cookie.length+1)||'';const m=/^(\d{10})\.([a-f0-9]{64})$/.exec(value);
 if(m&&+m[1]>now&&+m[1]<=now+14400&&await crypto.subtle.verify('HMAC',await key(pw),Uint8Array.from(m[2].match(/../g),x=>parseInt(x,16)),message(m[1])))return next();
 return fail('이 자료는 연수 신청자 전용입니다. 안내받은 비밀번호로 입장해 주세요.'+back,401);
}