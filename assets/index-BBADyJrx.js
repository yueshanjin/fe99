(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`#e7cc97`,t=`#f5f4ec`,n=[{id:`FER`,city:`FERRUM`,name:`FORGE`,zh:`熔炉队`,color:e,ink:`#14161a`,accent:`#ffeecf`,scheme:`内侧强攻`,style:`power`},{id:`BOS`,city:`BOSTON`,name:`GALE`,zh:`波士顿风暴`,color:`#66cdfd`,ink:`#092754`,accent:`#f4f9ff`,scheme:`深区协防`,style:`deep`},{id:`AUS`,city:`AUSTIN`,name:`TOROS`,zh:`奥斯汀公牛`,color:`#ff6946`,ink:`#58192a`,accent:`#fff0cc`,scheme:`闪电突袭`,style:`rush`},{id:`SEA`,city:`SEATTLE`,name:`ORCAS`,zh:`西雅图虎鲸`,color:`#39e4bc`,ink:`#092b39`,accent:`#e0fff8`,scheme:`紧逼盯人`,style:`press`}],r=0;function i(e,t,n){let i=`fill="#e7cc97"`;if(t.includes(i)){let e=`feGold`+ ++r;t=`<defs><linearGradient id="`+e+`" x1="0" y1="0" x2=".22" y2="1"><stop stop-color="#c5a572"/><stop offset=".24" stop-color="#fff3d6"/><stop offset=".53" stop-color="#d8b781"/><stop offset=".81" stop-color="#f7e3b8"/><stop offset="1" stop-color="#bd9a67"/></linearGradient></defs>`+t.replaceAll(i,`fill="url(#`+e+`)"`)}return`<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="`+n+`" viewBox="`+e+`">`+t+`</svg>`}var a=(e,t)=>`<path fill-rule="evenodd" d="`+e+`" fill="`+t+`"/>`,o=(t=e)=>`<g transform="translate(13 0) skewX(-12)">`+a(`M0 0H71L59 12H0Z M0 17H27L22 28H14V48L0 59Z M34 17H62L69 24V39H39V44H68L57 55H32L26 49V25ZM39 27V31H56V27Z`,t)+`</g>`,s={F:[34,`M0 0H34V10H12V16H30V26H12V42H0Z`],E:[34,`M0 0H34V10H12V16H31V25H12V32H34V42H0Z`],R:[38,`M0 0H31L37 6V22L30 28L39 42H25L17 28H12V42H0ZM12 10V18H25V10Z`],U:[37,`M0 0H12V31H25V0H37V35L30 42H7L0 35Z`],M:[48,`M0 0H16L24 20L32 0H48V42H36V17L27 39H21L12 17V42H0Z`],9:[35,`M7 0H28L35 7V35L28 42H0V32H23V27H6L0 21V7ZM12 10V18H23V10Z`]};function c(e,t){let n=0,r=``;for(let i of`FERRUM99`){let[o,c]=s[i];r+=`<g transform="translate(`+n+` 0)">`+a(c,i===`9`?t:e)+`</g>`,n+=o+(i===`M`?11:4)}return`<g transform="translate(9 0) skewX(-12)">`+r+`</g>`}function l(n=`wide`,r=t,a=e){return n===`icon`?i(`0 0 100 100`,`<rect width="100" height="100" fill="#0b0e13" rx="17"/><g transform="translate(8 20)">`+o(a)+`</g>`,`Fe`):n===`fe`?i(`0 0 85 60`,o(a),`Fe`):n===`type`?i(`0 0 344 42`,c(r,a),`FERRUM 99`):n===`stack`?i(`0 0 344 206`,`<g transform="translate(70 0) scale(2.4)">`+o(a)+`</g><g transform="translate(0 164)">`+c(r,a)+`</g>`,`FERRUM 99`):i(`0 0 431 60`,o(a)+`<g transform="translate(87 6) scale(0.997 1.13)">`+c(r,a)+`</g>`,`FERRUM 99`)}function u(e){let{color:t,ink:r,accent:o,name:s}=n[e];return i(`0 0 100 100`,[[[o,`M3 21H34L50 3L66 21H97L91 42L76 53V73L50 97L24 73V53L9 42Z`],[r,`M7 24H35L50 7L65 24H93L88 40L73 52V72L50 93L27 72V52L12 40Z`],[t,`M50 13L60 24H40ZM12 28H88L84 38H16ZM20 42H81L69 50H61L57 59L67 68H33L43 59L39 50H32ZM33 72H67L50 87Z`],[o,`M13 28H87L84 32H15ZM44 21L50 14V21Z`],[r,`M48 75H52L50 82Z`]],[[o,`M1 14L69 20L89 38L83 41L99 50L90 67L76 61L61 70L45 91L32 72L40 63L22 58L33 51L15 43L32 41L8 31L31 32Z`],[r,`M10 18L68 23L84 37L76 40L95 51L89 62L76 57L59 67L45 85L36 72L49 60L29 56L42 50L26 45L46 42L21 34L43 35Z`],[t,`M21 22L66 27L76 36L65 34L59 38ZM33 39L56 41L64 47L77 45L91 52L87 57L75 53L54 64L61 53L40 54L53 49Z`],[o,`M46 31L66 30L71 34L63 33L59 36ZM67 41L74 39L70 44ZM40 73L54 63L45 79Z`]],[[o,`M1 12L20 31L34 26L50 30L66 26L80 31L99 12L95 42L78 53L68 52L64 80L50 93L36 80L32 52L22 53L5 42Z`],[r,`M5 20L19 35L35 30L50 34L65 30L81 35L95 20L92 40L78 49L65 47L61 79L50 89L39 79L35 47L22 49L8 40Z`],[t,`M14 35L23 41L32 38L24 46ZM86 35L77 41L68 38L76 46ZM33 34L50 39L67 34L60 44L56 63L50 69L44 63L40 44ZM42 69H58V78L50 84L42 78Z`],[o,`M27 49L43 53L42 58ZM73 49L57 53L58 58Z`]],[[o,`M3 74L21 51L20 33L33 38Q35 17 64 7L58 30Q84 31 98 52L93 66L63 76L55 91L26 81L9 84L23 72Z`],[r,`M10 69L25 52L24 38L36 43Q37 22 59 13L54 34Q82 34 94 53L90 63L60 73L53 87L25 77L19 79L33 67Z`],[t,`M18 65Q48 28 78 45Q62 27 39 46L50 27L42 47ZM35 73L51 81L59 69L83 64L50 65Z`],[o,`M57 56Q63 41 78 51Q70 60 57 56M37 64L89 57L69 63Z`]]][e].map(([e,t])=>a(t,e)).join(``),s)}var d=.9144,f=.075,p=2*Math.PI,m=(e,t,n)=>Math.max(t,Math.min(n,e)),h=e=>(e=m(e,0,1),e*e*(3-2*e)),g=[94,89,86,110,92,98,134,140,132,142,136,114,102,129,118,89,88,105,91,110,94,91],_=[1.9,1.86,1.81,1.95,1.88,1.83,1.96,1.91,1.87,1.92,1.98,1.92,1.87,1.91,1.93,1.84,1.82,1.89,1.85,1.91,1.86,1.84];function v(e){let t=g[e],n=_[e]/1.865,r=e===12?1.04:1;return{mass:t,h:n,legScale:e===12?1.05:1,w:m(.993+(t-95)*.0041,.945,1.21)*r,build:m(1+(t-97)*.0048,.91,1.23)*r}}function y(e){let t=m(e/9.6,0,1),n=.42+1.63*t,r=.45-t*.246+.145*(1-h((e-1.1)/1.55));return{pace:t,length:n,stance:r,reach:Math.min(.413,n*r)}}function b(e,t,n,r,i,a){x(e,t,n,r,i,a),C(e,a)}function x(e,t,n,r,i,a){let o=Math.hypot(t,n),s=Math.hypot(e.vx,e.vz);if(e.cutTime>0){let i=Math.sin(Math.PI*m(1-e.cutTime/.36,0,1));t=t/(o||1)*.58,n=n/(o||1)*.32+e.cutSide*i*1.48,r=Math.max(r,Math.min(8,s+1)),e.cutTime-=a}e.launch>0&&(t=e.fx,n=e.fz,r=9.2,e.launch-=a);let c=r/(Math.hypot(t,n)||1),l=t*c-e.vx,u=n*c-e.vz,d=Math.hypot(l,u)||1,f=(l*e.vx+u*e.vz)/d,p=m((g[e.id]-95)/50,0,1),h=f<-.3?13.9:12.4-.79*Math.max(0,f),_=Math.min(i,h*(1-.15*p)),v=Math.min(1,_*a/d),y=l*v/a,b=u*v/a;e.vx+=l*v,e.vz+=u*v;let x=Math.hypot(e.vx,e.vz);if(x>.42){let t=Math.atan2(e.vz,e.vx)-e.a,n=a*(9.6-.57*x);e.a+=m(Math.atan2(Math.sin(t),Math.cos(t)),-n,n)}let S=Math.cos(e.a),C=Math.sin(e.a),w=1-Math.exp(-a*13);e.bank+=((b*S-y*C)/13.9-e.bank)*w,e.drive+=((b*C+y*S)/13.9-e.drive)*w,e.x+=e.vx*a,e.z+=e.vz*a}function S(e,t,n,r,i,a,o,s,c){let l=Math.cos(r),u=Math.sin(r),p=Math.max(n,1.65),g=i/p,_=(e*l+t*u)*g,v=.105+.14*Math.abs(o)+.045*(1-h(n/2)),y=(e*u-t*l)/p,b=y*i,x=.085;if(s&&n<3.6){let e=a<0?s.right:s.left,t=a<0?s.rightOff:s.leftOff;if(e||t&&c-t.at<.075){let n=e?e.x-s.x:t.x,r=e?e.z-s.z:t.z,i=.15+a*(n*u-r*l)*d;x+=m(i-x,0,.225)*(e?1:1-h((c-t.at)/f))}}let S=a*(v+Math.max(0,x-v-a*b)*(1-h((n-2)/1.6)))+b;return{x:l*_+u*S,z:u*_-l*S,yaw:Math.PI/2-r+.23*y}}function C(e,t,n=(e.gaitTime||0)+t){let r=e.vx+(e.recoilX||0),i=e.vz+(e.recoilZ||0),a=Math.hypot(r,i),o=e.heading??e.a,s=e.a-o,c=m(Math.atan2(Math.sin(s),Math.cos(s)),-9.6*t,9.6*t);e.heading=o+c;let l=y(a),u=Math.min(3.8*t,2*Math.max(0,Math.abs(c)-.55*t))*(1-h((a-1.45)/1.5))*h(a/.3)*h((.24-e.drive)/.34)*h((n-.12)/.1);e.stride+=Math.PI*(a*t*d/l.length+u),e.gaitTime=n;for(let o of[-1,1]){let s=(e.stride/p+(o>0?.5:0))%1,c=o<0?`left`:`right`,u=o<0?e.leftOff:e.rightOff,f=a>.62&&(!u||n-u.at>.11&&e.stride>u.next),g=e[c],_=!1;if(g){let t=(g.x-e.x)*d,n=(g.z-e.z)*d,r=o*(t*Math.sin(e.heading)-n*Math.cos(e.heading));_=t*t+n*n>.515**2||r<.025-.55*h((a-2.25)/1.5)}if(!_&&s<l.stance&&(e[c]?a>.23:f)){if(!e[c]){let t=m(e.bank*(a/5+.13),-.95,.95),u=S(r,i,a,e.heading,l.reach-2*l.length*s,o,t,e,n);e[c]={x:e.x+u.x/d,z:e.z+u.z/d,yaw:u.yaw,at:n}}}else if(e[c]){let r=Object.freeze({x:g.x-e.x,z:g.z-e.z,plant:Object.freeze({...g}),at:n-t,next:_?e.stride+(1-s)*p:e.stride});o<0?e.leftOff=r:e.rightOff=r,e[c]=null}}}function w(e,t){let n=e.p[e.carrier],r=g[n.id],i=g[t.id],a=i/(i+r),o=t.x-n.x,s=t.z-n.z,c=Math.hypot(o,s);c>1e-6?(o/=c,s/=c):(o=Math.cos(n.a),s=Math.sin(n.a));let l=(n.vx*r+t.vx*i)/(r+i),u=(n.vz*r+t.vz*i)/(r+i),d=Math.max(0,(n.vx-t.vx)*o+(n.vz-t.vz)*s),f=(n.vz-t.vz)*o-(n.vx-t.vx)*s,p=Math.hypot(l,u)>.8?Math.atan2(u,l):Math.atan2(-s,-o),h=Math.sign(o*Math.sin(p)-s*Math.cos(p))||Math.sign(f)||1,_=m(o*Math.cos(p)+s*Math.sin(p),-1,1),v=n.x+o*a*c,y=n.z+s*a*c,b=Math.max(.618,c);b>c&&(n.x=v-o*b*a,n.z=y-s*b*a,t.x=v+o*b*(1-a),t.z=y+s*b*(1-a)),e.tackle=t.id,e.contact={time:0,unload:.115,initialRange:b,ratio:a,dx:o,dz:s,closing:d,spin:m(f*.11,-.86,.86),vx:l,vz:u,cx:v,cz:y,entryX:v,entryZ:y,forward:e.ball.x,axis:p,side:h,longitudinal:_,startP:n.a,startD:t.a,pvx:n.vx,pvz:n.vz,dvx:t.vx,dvz:t.vz,wrap:m(.247-.0067*d,.135,.24),drop:m(.45-.005*d,.362,.45)}}function T(e,t){let n=e.contact;n.time+=t;let r=n.time,i=h(r/n.wrap),a=m((r-n.wrap*.5)/n.drop,0,1),o=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n,s=n.spin*h(r/.49),c=o(Math.atan2(n.dz,n.dx)+s,n.axis-n.side*Math.acos(.54*n.longitudinal),h(a*1.2)),l=Math.cos(c),u=Math.sin(c),d=Math.hypot(n.vx,n.vz),f=4.8+10*h(a),p=d?Math.max(0,1-f*t/d):0;n.cx+=n.vx*(1+p)*.5*t,n.cz+=n.vz*(1+p)*.5*t,n.vx*=p,n.vz*=p;let g=n.initialRange*(1-i)+(.632-.072*h(a))*i,_=e.p[e.carrier],v=e.p[e.tackle];for(let e of[_,v]){let t=e===_?-n.ratio:1-n.ratio;e.x=n.cx+g*l*t,e.z=n.cz+g*u*t,e.vx=n.vx,e.vz=n.vz,e.a=e===_?o(n.startP,n.axis,.39*i)+s*.48:o(n.startD,Math.atan2(-u,-l),.9*i),r>=n.unload&&(e.left=e.right=null)}e.ball.x=_.x+.22*Math.cos(_.a)-.18*Math.sin(_.a),e.ball.z=_.z+.22*Math.sin(_.a)+.18*Math.cos(_.a),e.ball.y=1.22-.9*a*a,r<=n.wrap&&(n.forward=e.returning?Math.min(n.forward,e.ball.x):Math.max(n.forward,e.ball.x))}var E=Array.from({length:22},(e,t)=>v(t)),D=E.map(e=>e.mass);function O(e,t,n){e.recoilX=(e.recoilX||0)-.91*t,e.recoilZ=(e.recoilZ||0)-.91*n,e.vx+=t,e.vz+=n}function k(e,t,n,r){let i=n.x-t.x;if(i>.86||i<-.86)return!1;let a=n.z-t.z,o=i*i+a*a,s=t.id>=6&&t.id<=10&&n.id<15?.84:.61;if(o>=s*s)return!1;let c=t.id===e.carrier||n.id===e.carrier,l=t.id<11&&n.id>=11,u=c&&l&&!e.hold&&e.phase===`live`;if(r&&c&&!e.hold)return!1;let d=Math.hypot(i,a);if(r&&d>1e-7){let e=(s-d)*.5/d,r=i*e,o=a*e;return t.x-=r,t.z-=o,n.x+=r,n.z+=o,!0}let f=d>1e-7?i/d:Math.cos(t.a),p=d>1e-7?a/d:Math.sin(t.a),m=D[n.id]/(D[t.id]+D[n.id]),h=s-d;t.x-=f*h*m,t.z-=p*h*m,n.x+=f*h*(1-m),n.z+=p*h*(1-m);let g=(t.vx-n.vx)*f+(t.vz-n.vz)*p;return g>0&&!u&&(O(t,-f*g*m,-p*g*m),O(n,f*g*(1-m),p*g*(1-m))),h>5e-4}function A(e){if(e.carrier<0||e.hold>.21||e.phase!==`live`)return;let t=e.p[e.carrier],n,r=1.81**2;for(let i=e.carrier<11?11:0,a=i+11;i<a;i++){let a=e.p[i];if(a.stun||a.id===e.returning?.target&&e.time<e.returning.recoverAt)continue;let o=(t.x-a.x)**2+(t.z-a.z)**2;o<r&&(r=o,n=a)}if(!n)return;let i=Math.sqrt(r),a=((t.vx-n.vx)*(n.x-t.x)+(t.vz-n.vz)*(n.z-t.z))/Math.max(.001,i),o=Math.max(0,a),s=h((1.81-i)/.93)*h((.21-e.hold)/.12)*h((.89-i+.18*o)/.1);if(s)return{a:t,b:n,weight:s,arrived:e.hold<.057&&i-.069*o<.79}}function j(e,t,n,r,i,a,o,s){let c=h((.67+m(r*.12,0,.6)-i)/.67)*o;if(!c)return;let l=e.brake?Math.min(1,a*15):1;if(e.braceX=(e.braceX||0)*(1-l)+l*t,e.braceZ=(e.braceZ||0)*(1-l)+l*n,e.brake=Math.max(e.brake||0,Math.min(c,(e.brake||0)+a*14)),s&&i>0&&r>0){let i=Math.min(Math.max(0,-e.vx*t-e.vz*n),r,c*a*11.5);e.vx+=t*i,e.vz+=n*i}}function M(e,t,n,r,i){let a=n.x-t.a.x,o=n.z-t.a.z;if(a*a+o*o>10.9)return!1;let{fx:s,fz:c,reach:l}=t,u=1/0,d=0,f=0,p;for(let e=0;e<2;e++){let r=e===0?t.a:t.b,i=n.x-r.x,a=n.z-r.z,o=m(i*s+a*c,-l,l),h=i-s*o,g=a-c*o,_=h*h+g*g;_<u&&(u=_,d=h,f=g,p=r)}let h=t.pad+.06*(E[n.id].w-1),g=Math.sqrt(u),_=g-h;if(_>1.28)return!1;let v=g>1e-7?d/g:-c,y=g>1e-7?f/g:s,b=e||p,x=(b.vx-n.vx)*v+(b.vz-n.vz)*y;if(i===0&&j(n,v,y,x,_,r,t.weight,e),_>=0||!e&&!t.arrived)return!1;let S=e?-_:Math.min(r*5.25,-_);if(n.x+=v*S,n.z+=y*S,x>0){if(e){let r=D[n.id]/(t.total+D[n.id])*(1-t.fall)*x;O(n,v*(x-r),y*(x-r)),e.vx-=v*r,e.vz-=y*r}else{let e=Math.min(x,Math.max(0,-n.vx*v-n.vz*y));e&&O(n,v*e,y*e)}}return S>5e-4}function N(e,t){let n=e.contact,r=e.p,i=!n&&!e.returning&&e.phase===`live`,a;if(n){let t=h((n.time-n.wrap*.21)/n.drop);a={a:r[e.carrier],b:r[e.tackle],weight:1,fx:Math.cos(n.axis),fz:Math.sin(n.axis),fall:t,reach:.9*t,pad:.61+.308*h(n.time/.063)+.01*t,total:D[e.carrier]+D[e.tackle]}}else a=A(e),a&&Object.assign(a,{fx:1,fz:0,reach:0,pad:.61+.31*a.weight});let o=Math.exp(-t*19);for(let e of r)e.brake&&=Math.max(0,e.brake-t*2.4),(e.recoilX||e.recoilZ)&&(e.recoilX*=o,e.recoilZ*=o,Math.abs(e.recoilX)+Math.abs(e.recoilZ)<.001&&(e.recoilX=e.recoilZ=0));let s=n?5:i?1:2;for(let o=0;o<s;o++){let s=!1;for(let t=+!!i;t<r.length;t++)if(!n||t!==e.carrier&&t!==e.tackle)for(let a=t+1;a<r.length;a++)(!n||a!==e.carrier&&a!==e.tackle)&&k(e,r[t],r[a],i)&&(s=!0);if(a)for(let e of r)e!==a.a&&e!==a.b&&M(n,a,e,t,o)&&(s=!0);if(!s)break}n&&(a.a.vx=a.b.vx=n.vx,a.a.vz=a.b.vz=n.vz)}function P(e,t){return!t.brake||e.carrier===t.id?0:e.contact&&e.tackle===t.id?t.brake*(1-h(e.contact.time/.092)):t.brake}function F(e,t,n,r){let i=e.heading??e.a,a=Math.PI/2-i,o=Math.cos(i)*e.braceX+Math.sin(i)*e.braceZ,s=Math.sin(i)*e.braceX-Math.cos(i)*e.braceZ,c=a+s*.25,l=t.clone().set(0,Math.sin(c/2),0,Math.cos(c/2)),u=.11+.11*o,d=-.164*s,f=t.clone().set(u,0,d,2).normalize();t.slerp(l.clone().multiply(f),r),n.slerp(l.multiply(f),.7*r)}function I(e,t,n,r,i,a,o,s,c,l){let u=e.heading??e.a,d=(e.braceX*Math.sin(u)-e.braceZ*Math.cos(u))*t,f=Math.max(0,-d),p=n.clone().set(t*(.165-.042*f),.309+.025*f,.224).applyQuaternion(r).add(n);i.lerp(p,o),a.lerp(n.clone().set(t*(.135-.27*f),-1,-.46).applyQuaternion(r),o);let m=ee(s,e,c,l);if(m){let{w:s,h:c}=E[e.id],l=n.clone().set(t*.216*s,.498*c,0).applyQuaternion(r).add(n);ne(m,i,.061,o),te(m,l,i,a,.329*c,.281*c,.069,o,t)}}function L(e,t,n,r,i,a,o=0,s,c,l){let u=e.braceX,f=e.braceZ,p=-((n.x-t.x)*u+(n.z-t.z)*f);if(!i&&p>0){let e=p*.93*a*o;n.x+=u*e,n.z+=f*e,n.y-=Math.max(0,n.y-.17)*.42*o*a*h(p/.142)}let m=Math.max(0,-r.x*u-r.z*f),g=e.heading??e.a,_=Math.sin(g),v=-Math.cos(g),y=Math.sign((t.x-(e.x-50)*d)*_+(t.z-e.z*d)*v),b=Math.max(0,-y*(_*u+v*f)),x=E[e.id].h*E[e.id].legScale,S=i?0:o*h((.65-t.distanceTo(n)/x)/.23),C=y*a*m*(.58-.62*b)*(1-.25*S);r.x+=C*_,r.z+=C*v;let w=Math.min(.67,.625*a*m);r.x+=u*w,r.z+=f*w;let T=ee(s,e,c,l);if(T){let{h:c,legScale:l}=E[e.id];if(!i){let e=n.y;ne(T,n,.079,a*(.66+.34*o)),n.y=Math.max(e,n.y)}te(T,t,n,r,.464*c*l,.447*c*l,.084,a*(.46+.54*h(s.contact.time/.092)),y)}}var R=new WeakMap;function ee(e,t,n,r){let i=e?.contact;if(!i||t.id===e.carrier||t.id===e.tackle||(t.x-i.cx)**2+(t.z-i.cz)**2>2.35**2)return;let a=R.get(i);if(a&&a.t===n&&a.age===i.time)return a.spheres;let o=[];for(let t of[e.carrier,e.tackle]){let i=r(e,e.p[t],n),a=i.arms[0].shoulder.clone().lerp(i.arms[1].shoulder,.5);o.push([i.head,.16],[i.center,.158],[i.center.clone().lerp(a,.48),.16],[a,.15]);for(let e of i.arms)o.push([e.shoulder,.116],[e.elbow,.073],[e.wrist,.058]);for(let e of i.legs)o.push([e.knee,.09],[e.ankle,.065])}return R.set(i,{t:n,age:i.time,spheres:o}),o}function te(e,t,n,r,i,a,o,s,c){let l=n.clone().sub(t),u=l.length();if(u<.05||u>=i+a-.001)return;l.multiplyScalar(1/u);let d=(u*u+i*i-a*a)/(2*u),f=Math.sqrt(Math.max(0,i*i-d*d));if(f<.045)return;let p=t.clone().addScaledVector(l,d),g=r.clone().addScaledVector(l,-l.dot(r)),_=g.length();if(_<.001)return;g.multiplyScalar(1/_);let v=p.clone().addScaledVector(g,f),y=l.clone().cross(g),b=0;for(let[t,n]of e){let e=v.distanceTo(t),r=o+n+.088;if(e>=r)continue;let i=t.clone().sub(p),a=i.dot(g),s=i.dot(y),l=Math.hypot(a,s);if(l<.02)continue;let u=o+n+.014,d=Math.acos(m((f*f+i.lengthSq()-u*u)/(2*f*l),-1,1)),_=Math.atan2(s,a),x=h((r-e)/.144),S=m((-_-.32*c)/.52,-1,1)*x*Math.min(.245,Math.max(.07,d-Math.abs(_)+.083));Math.abs(S)>Math.abs(b)&&(b=S)}r.addScaledVector(y,_*Math.tan(s*b))}function ne(e,t,n,r){let i=0,a;for(let[r,o]of e){let e=n+o-t.distanceTo(r);e>i&&(i=e,a=r)}a&&t.addScaledVector(t.clone().sub(a).normalize(),r*Math.min(.057,i))}var re=9.81,ie=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),ae=Array.from({length:22},(e,t)=>v(t)),oe=(e,t)=>e.start.y+t*(e.vy-e.drop*t);function se(e,t,n){let r=(e.x-e.start.x)/e.duration,i=(e.z-e.start.z)/e.duration,a=Math.hypot(r,i)||1,o=r/a,s=i/a,c=t.x-e.start.x-r*n,l=t.z-e.start.z-i*n;return{nx:o,nz:s,across:(l*o-c*s)*d,depth:(c*o+l*s)*d,speed:Math.hypot(r-t.vx,i-t.vz,e.vy-2*e.drop*n)*d,look:-Math.cos(t.heading??t.a)*o-Math.sin(t.heading??t.a)*s,lateral:Math.abs(t.vz*o-t.vx*s)*d}}function ce(e,t,n=!1){let r=e.air;if(!r||t.stun>0||t.launch>0||t.id<11)return null;let i=r.duration-r.t;if(i<.068||i>.5)return null;let a=(r.x-r.start.x)/r.duration,o=(r.z-r.start.z)/r.duration,s=Math.hypot(a,o)||1,c=a-t.vx,l=o-t.vz,u=t.x-r.start.x-a*r.t,f=t.z-r.start.z-o*r.t,p=((u-.38*a/s)*c+(f-.38*o/s)*l)/Math.max(1,c*c+l*l),h=r.style!==`jump`&&p>.068&&i-p>.018&&s>6,g=h?p:i,_=r.t+g,v=oe(r,_),y=ae[t.id].h,b=v*d,x=Math.sqrt(2*m(b-1.92*y+.04,0,.49)/re);if(b>2.58*y||b<.4||!n&&g<x-.021)return null;let S=Math.min(x,Math.max(0,g-.064));if(n&&b>1.53*y+re*S*S/2+.82*m(g/.21,.35,1))return null;let C=r.start.x+a*_,w=r.start.z+o*_,T=e.p[r.id],E=se(r,t,_),D=E.depth+(t.vx*E.nx+t.vz*E.nz)*g*d,O=E.across+(t.vz*E.nx-t.vx*E.nz)*g*d,k=Math.hypot(O,D),A=m(g-x,0,.36),j=5*A*A;if(k>1.02+j||!n&&E.look<-.32&&g<.23)return null;let M=((T.x+T.vx*g-C)*E.nx+(T.z+T.vz*g-w)*E.nz)*d-D,N=Math.hypot(T.x+T.vx*g-C,T.z+T.vz*g-w)*d,P=Math.hypot(O,D-.36),F=(n?.45:.38)+.018*e.level-.013*E.lateral-.012*Math.max(0,E.speed-19),I=b>.88*y&&b<2.13*y&&(g>=.146||E.speed<9&&g>.072)&&E.look>.33&&E.speed<29.5&&E.lateral<6.6&&(P<F+j*.25||E.speed<9&&P<.525)&&(M>.38||N>1.47);if(!I&&!n&&r.style!==`jump`&&(M<.035||b<.84*y||k>.72+j*.58||E.look<.03||e.level===0&&(h||M<.55)))return null;let L=t.heading??t.a,R=Math.sign((C-t.x-t.vx*g)*Math.sin(L)-(w-t.z-t.vz*g)*Math.cos(L))||1,ee=b>1.98*y?`jump`:b<1.06*y?`low`:`chest`,te=S;return{action:I?`pick`:`swat`,meet:{id:t.id,start:r.start,duration:_,x:C,z:w,vy:r.vy,drop:r.drop,height:v,style:ee,hang:ee===`jump`?te:0,run:L,shield:0,challenger:-1,catchSide:Math.sign(Math.sin(L-Math.atan2(-o,-a)))||1,cross:Math.abs(Math.sin(L-Math.atan2(o,a))),speedAt:E.speed,secureTime:(ee===`jump`?.205:ee===`low`?.17:.148)+m(E.speed*.002,.012,.057),swatSide:R,swatHang:te,swatAt:r.t},rank:k+.04*E.lateral-(I?1.2:0)-.62*(i-g)}}function le(e,t,n=!0){if(!e.air||e.phase!==`live`||n&&(e.recover>0||e.time<.22))return!1;let r=e.air;return r.manual||r.beaten||r.challenger>=0&&!n||r.challenger>=0&&r.meet.duration-r.t<.072?!1:r.challenger===t.id?!0:r.challenger>=0&&r.meet.duration-r.t<r.swatHang+.045?!1:!!ce(e,t,n)}function ue(e,t){let n=t.meet;e.playBall=t.action,e.meet=n,e.challenger=n.id,e.swatHang=n.swatHang,e.swatAt=n.swatAt,e.swatSide=n.swatSide}function de(e,t,n){if(!le(e,t,n))return!1;let r=e.air;return r.challenger!==t.id&&ue(r,ce(e,t,n)),n&&(r.manual=!0,r.pressedAt=r.t,e.recover=.77),!0}function fe(e){let t=e.air,n=t.duration-t.t;if(t.challenger>=0||n>.43||n<.068||t.lastRead!==void 0&&t.t-t.lastRead<1/30-1e-8&&n>.094)return;t.lastRead=t.t;let r=null;for(let t=11;t<22;t++){let i=e.p[t];if(e.pos&&!e.watch&&t===e.controlled&&n>.35)continue;let a=ce(e,i);a&&(!r||a.rank<r.rank)&&(r=a)}r&&ue(t,r)}function pe(e){let t=e.air,n=t.meet;return!n||t.beaten||t.t+1e-8<n.duration?null:me(t,e.p[n.id],e.p[t.id],e.level)}function me(e,t,n,r){let i=e.meet,a=ae[i.id].h,o=se(e,t,i.duration),s=((n.x-t.x)*o.nx+(n.z-t.z)*o.nz)*d,c=ie(t,i)*d,l=Math.max(0,i.height*d-(1.53*a+re*i.swatHang**2/2)),u=m((i.duration-i.swatAt)/.21,.35,1),f=!t.stun&&Math.abs(t.z)<80/3-.15&&t.x>-9.8&&t.x<109.85;if(f&&e.playBall===`pick`&&o.look>.12&&o.speed<30.5&&Math.hypot(o.across,o.depth-.34)<.54&&(s>.28||ie(n,i)>1.46))return`pick`;let p=(e.manual?.82:.69+.04*r)*u;return f&&Math.hypot(Math.max(0,c-.24),l)<p&&(s>-.16||e.manual&&c<.61)?`swat`:null}var he=e=>Math.hypot(e.vx,e.vz),ge=.225,_e=.135,ve=.49,ye=1.02,z=9.81;function be(e,t,n,r,i,a){let o=he(t),s=Math.atan2(t.z-n.z,t.x-n.x),c=o>.5?Math.atan2(t.vz,t.vx):t.a,l=Math.cos(c),u=Math.sin(c),d=Math.abs(Math.sin(s-c)),f=1/0,p=1/0,h=0;for(let n=11;n<22;n++){let i=e.p[n],a=i.x+i.vx*r*.54-t.x,o=i.z+i.vz*r*.54-t.z,s=Math.hypot(a,o);s<f&&(f=s,h=Math.sign(l*o-u*a)),p=Math.min(p,Math.hypot(a-1.6*l,o-1.6*u))}let g=f<2.1+Math.min(1.45,r*1.35),_=e.placement||`auto`;if(_===`auto`&&a){let n=t.x-e.spot,a=n>13||n>8&&[3,5,7,10].includes(e.off);a&&(g||r>1.18&&d<.48)?_=`high`:o>5.6&&p>2&&!g&&(e.off===2||a)&&(d>.94&&r>.84||r>1.15&&d<.62||i>.42)?_=`lead`:(e.call.screen&&t.id===5||g&&(e.off===6||d>.65&&n<7)||n>6&&n<13&&d>.71&&e.off!==0&&!g&&p<5||i>.72&&!a)&&(_=`low`)}_===`lead`&&(o<4||Math.cos(s-c)<-.68||p<.92)&&(_=`low`);let v=_===`lead`?1.06+.16*m(o/9,0,1):0;return{target:_,dx:v*l,dz:v*u,run:c,shield:g?h:0}}function xe(e,t,n,r,i,a,o){let s=v(e.id).h,c=he(e),l=(r-n.x)/a,u=(i-n.z)/a,f=Math.abs(Math.sin(t.run-Math.atan2(u,l))),p=Math.hypot(l-e.vx,u-e.vz)*d,h=((r-e.x)*Math.cos(t.run)+(i-e.z)*Math.sin(t.run))*d,g=m(.32+.006*p+.057*!!t.shield-.052*f,.31,.53),_=t.target===`high`?(1.92*s+g)/d:t.target===`low`?(.53*s+.09*f)/d:t.target===`lead`?(.61+.045*f)/d:1.48,y=o*a+(_-n.y)/a,b=(2*o*a-y)*d,x=Math.hypot(p,b),S=_*.9144>1.99*s?`jump`:_*.9144<.93*s?h>.74&&c>3.9&&x>3?`dive`:`low`:`chest`;return{style:S,height:_,vy:y,hang:S===`jump`?Math.sqrt(2*(_*d-1.92*s)/z):0,secureTime:S===`chest`?.14:(S===`jump`?.205:S===`low`?.167:.24)+m(x*.0019,.012,.064),speedAt:x,cross:f,run:t.run,shield:t.shield,challenger:-1}}function Se(e,t){return t.t-t.duration+(e.air?0:e.time-t.caughtAt)+(e.after||0)}function B(e){return e.style===`jump`?e.hang+.17:e.style===`low`?e.secureTime+.074:e.style===`dive`?ye:.14}function Ce(e){return e?.style===`jump`?e.hang:e?.style===`dive`?_e:0}function V(e,t,n){let r=e.returning?.target===t.id,i=r?e.returning.pass:e.air||e.reception;if(!i||i.id!==t.id&&i.challenger!==t.id)return!1;let a=i.id===t.id,o=a?i.hang:i.swatHang,s=a&&i.style===`dive`;if(r&&i.t-i.duration<-(s?.225:o))return!1;let c=r?i.t-i.duration+e.time+e.after-e.returning.at:Se(e,i)+(a?0:i.duration-(i.meet?.duration??i.duration));if(s?c<-.225||c>=.8400000000000001:!o||c<-o||c>=o)return!1;if(s&&c>=.135){let e=1-Math.min(1,(10.3+2.8*h((c-_e)/.19))*n/Math.max(.001,he(t)));t.vx*=e,t.vz*=e}return t.x+=t.vx*n,t.z+=t.vz*n,t.bank*=.93,t.drive*=.94,!0}function we(e){let t=e.reception;if(t?.style!==`dive`)return;let n=Se(e,t);if(n<0||!t.touched&&n>.8400000000000001)return;let r=e.p[t.id],i=Math.cos(t.run),a=Math.sin(t.run),o=h(n/_e)*(t.touched?1:1-h((n-ve)/.35));for(let t of e.p){if(t===r)continue;let e=t.x-r.x,n=t.z-r.z;if(e*e+n*n>3.5)continue;let s=m(e*i+n*a,-.51*o,.758*o),c=e-i*s,l=n-a*s,u=Math.hypot(c,l),d=.604+.092*o;if(u>=d)continue;let f=u>1e-5?c/u:-a,p=u>1e-5?l/u:i;t.x+=f*(d-u),t.z+=p*(d-u);let h=Math.min(0,t.vx*f+t.vz*p);t.vx-=f*h,t.vz-=p*h}}function Te(e,t){let n=e.reception,r=e.p[n.id],i=t.x-r.x,a=t.z-r.z,o=Math.cos(n.run),s=Math.sin(n.run);if(i*i+a*a>8.41)return null;let c=m(i*o+a*s,-.55,.79),l=Math.hypot(i-o*c,a-s*c);return l>=1.92?null:{gap:l,tagLoad:h((1.92-l)/1.09)*h((e.time-n.caughtAt)/.23),tagSide:Math.sign(a*Math.cos(t.a)-i*Math.sin(t.a))||1,nearSide:Math.sign(i*s-a*o)||1,tagAlong:c}}function Ee(e){let t=e.reception;if(t?.style!==`dive`)return!1;let n=e.time-t.caughtAt;if(n>=.645)return!1;if(!t.touched)for(let n=11;n<22;n++){let r=e.p[n];if(r.stun)continue;let i=Te(e,r);if(i&&i.gap<.83){t.touched=!0,t.tagAt=e.time,Object.assign(t,i),t.tagged=e.tackle=n;break}}return t.touched&&n>=.135}var De=e=>!!e.pos!=!!e.returning,Oe=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function ke(e,t=e.ball,n=!1){let r=e.returning?0:11,i=-1,a=1/0;for(let o=r;o<r+11;o++){let r=e.p[o];if(n&&(r.stun>0||o===e.returning?.target&&e.time<e.returning.recoverAt))continue;let s=Oe(t,r);s<a&&(a=s,i=o)}return i}function Ae(e){let t=e.air,n=t.meet,r=e.p[n.id],i=t.duration-t.t,a=i<=(t.style===`dive`?.225:t.hang)?i+(t.style===`dive`?ye:t.hang+.085):0;e.returning={id:r.id,target:t.id,pass:{...t},x:n.x,z:n.z,at:e.time,recoverAt:e.time+a,exited:n.x<100,committed:!1},e.carrier=r.id,e.reception={...n,t:t.t,heading:r.heading??r.a,caughtAt:e.time},e.air=null,e.controlled=e.pos?r.id:ke(e,r,!0),e.juke=e.recover=e.dive=0,e.hold=Math.max(n.secureTime+.056,B(n)),e.ball={x:n.x,y:n.height,z:n.z},e.sound=`catch`}function je(e,t){let n=0,r=0;for(let i=0;i<11;i++){let a=e.p[i],o=t.x-a.x,s=t.z-a.z;if(o<-.65||o>7||Math.abs(s)>3.9||a.stun)continue;let c=(1-h((o-1)/6))*(1-h(Math.abs(s)/3.9));c>n&&(n=c,r=Math.sign(s||-t.z||1))}let i=h((Math.abs(t.z)-19)/6);return(1-i)*.69*r*n-1.1*Math.sign(t.z)*i-t.z*.011}function Me(e,t,n){let r=e.returning,i=e.p[e.carrier],a=e.time-r.at,o=e.pos&&!e.watch&&t.move,s=Ce(e.reception);if(o&&(r.committed=!0),!V(e,i,n)){let c=h((a-s)/.21),l=je(e,i);if(!r.exited&&!r.committed)x(i,0,0,0,14,n);else{let e=o?(t.boost?10.45:8.85)*(t.pace??1):9.5,r=o?t.x:-1,u=o?t.z:l,d=i.heading??i.a;if(x(i,r,u,e*(.61+.39*c),7.2+6.7*c,n),a-s<.58&&(i.vx*r+i.vz*u<.9||a-s<.23)){let e=Math.atan2(u,r)-d,t=(2.1+3.7*c)*n;i.a=d+m(Math.atan2(Math.sin(e),Math.cos(e)),-t,t)}}}for(let o of e.p){if(o===i||(o.stun=Math.max(0,o.stun-n),V(e,o,n)))continue;let s=Oe(o,i);if(o.stun)x(o,0,0,0,16,n);else if(o.id<11){if(!e.pos&&!e.watch&&e.controlled===o.id&&t.move){x(o,t.x,t.z,t.boost?10:8.5,20,n);continue}let c=m(s/12,.03,.86),l=h((a-.065-(o.id===r.target?.075:0))/.165),u=o.id>=6?6.68:o.id===0?7.45:9.4;x(o,i.x+i.vx*c-o.x,i.z+i.vz*c-o.z,u,2.5+l*12,n)}else{let t=(o.id-11)%5-2,r=i.x-2.5-.6*Math.abs(t),a=i.z+t*2.3+(o.id>=16?1.1:-1.1),s=r,c=a,l=7;for(let t=0;t<11;t++){let n=e.p[t],u=Math.hypot(n.x-r,n.z-a)+.25*Oe(n,o);u<l&&n.x<i.x+.6&&(l=u,s=n.x+.72,c=n.z+m(.12*(i.z-n.z),-.46,.46))}let u=Math.min(o.id<=14?6.9:8.65,Math.hypot(s-o.x,c-o.z)*4);x(o,s-o.x,c-o.z,u,12,n)}}}function H(e){let t=e.p[e.carrier],n=e.returning,r=e.time-n.at,i=h(r/e.reception.secureTime),a=t.heading??t.a,o=t.x+.22*Math.cos(a)-.18*Math.sin(a),s=t.z+.22*Math.sin(a)+.18*Math.cos(a);e.ball.x=n.x+(o-n.x)*i,e.ball.z=n.z+(s-n.z)*i,e.ball.y=e.reception.height+(1.22-e.reception.height)*i,e.ball.x<100&&r>=Ce(e.reception)&&(n.exited=!0)}var Ne=[35,18,7];function Pe(e){e.spot=100-Ne[e.challenge.round],e.gain=Math.min(100,e.spot+10),e.hash=0,e.pos=1,e.down=1}function Fe(e){e.challenge={round:0,results:[]},Pe(e)}function Ie(e){let{round:t,results:n}=e.challenge,{first:r,turnover:i,kind:a}=e.outcome;if(!(n.length>t||!(r||i||a===`td`))&&(n.push(i&&!(a===`pick`&&e.outcome.safety)),n.length===Ne.length)){let t=n.filter(Boolean).length;e.result=(t>=2?`挑战成功`:`挑战失败`)+` · 守住 `+t+` 轮`}}function Le(e){let{round:t,results:n}=e.challenge;return n.length<=t||n.length===Ne.length?!1:(e.challenge.round++,Pe(e),!0)}var Re=[{name:`快速短传`,calls:[0,2,6]},{name:`纵深进攻`,calls:[3,5,7]},{name:`地面推进`,calls:[1,4,8]},{name:`变化进攻`,calls:[9,10,11]}],ze=[{name:`分区防守`,calls:[0,3]},{name:`盯人防守`,calls:[2,4]},{name:`施压突袭`,calls:[1,5]}],Be=[{name:`双斜线`,code:`SLANTS`,tip:`看内侧空当，快速短传`,routes:[[[4,-17],[16,-5]],[[8,-9],[8,-20]],[[6,5],[6,-7]],[[4,17],[18,4]],[[-2,8],[2,15]]]},{name:`内侧冲跑`,code:`INSIDE ZONE`,tip:`跟住左护锋，穿过防线`,run:-1.7,routes:[[],[],[],[],[[-4.6,.7],[1,-1.7],[12,-2]]]},{name:`交叉掩护`,code:`MESH`,tip:`等待两名接球手中路交叉`,routes:[[[13,-17],[11,-17]],[[5,-9],[5,14]],[[7,5],[7,-14]],[[12,17],[21,8]],[[0,11],[6,16]]]},{name:`四路纵深`,code:`VERTICALS`,tip:`让外接手越过安全卫`,routes:[[[33,-17]],[[31,-7]],[[32,5]],[[33,17]],[[1,-4],[6,-6]]]},{name:`右侧绕跑`,code:`SWEEP`,tip:`冲向外侧，再转入纵深`,run:9,routes:[[],[],[],[],[[-4.7,1],[-3,7],[3,12],[15,14]]]},{name:`边线高低`,code:`FLOOD`,tip:`观察右路外侧三层接应`,routes:[[[11,-17],[20,-6]],[[11,-9],[11,9]],[[10,5],[17,18]],[[31,17]],[[0,10],[4,19]]]},{name:`短钩外切`,code:`STICK`,tip:`看右侧线卫，短钩与平区二选一`,read:{at:.95,primary:3,outlet:5},routes:[[[6,-17],[6,-23]],[[5,-9],[12,-2]],[[6,5],[5,7]],[[25,17]],[[-2,8],[1,16]]]},{name:`深柱横切`,code:`POST DIG`,tip:`深柱牵制安全卫，找第二层横切`,read:{at:1.92,primary:2,outlet:4},routes:[[[28,-17]],[[12,-9],[12,12]],[[4,5],[4,-10]],[[14,17],[29,1]],[[-2,2],[1,-5]]]},{name:`左侧绕跑`,code:`SWEEP LEFT`,tip:`绕过左截锋，沿边线向前切入`,run:-9,routes:[[],[],[],[],[[-4.7,1],[-3,-7],[3,-12],[15,-14]]]},{name:`延迟交递`,code:`DRAW`,tip:`等冲传手上抢，再穿右侧内缝`,run:1.7,draw:!0,routes:[[],[],[],[],[[-6.2,-2.1],[-5,-.5],[1,1.7],[13,2]]]},{name:`假跑真传`,code:`PA CROSS`,tip:`用交球假动作引线卫上前，再传横切`,fake:!0,read:{at:1.65,primary:1,outlet:3},routes:[[[7,-17],[16,7]],[[11,-9],[23,-18]],[[4,5],[7,15]],[[27,17]],[[-4.1,.6],[-2.5,-5],[3,-13]]]},{name:`跑卫掩护`,code:`HB SCREEN`,tip:`引冲传手深入，短传给右侧跑卫`,screen:!0,read:{at:1.1,primary:5,outlet:3},routes:[[[20,-17]],[[8,-9],[12,-19]],[[6,5],[15,0]],[[24,17]],[[-3,2.3],[-2,8],[-1.5,13]]]}],Ve=[{name:`双深区`,code:`COVER 2`,tip:`两名安全卫各守半区`},{name:`中路突袭`,code:`MIKE BLITZ`,tip:`线卫协同冲击四分卫`},{name:`贴身盯防`,code:`PRESS MAN`,tip:`压缩接球手的出发空间`},{name:`三深区`,code:`COVER 3`,tip:`两角卫与自由安全卫各守后场三分之一`,alignment:{15:[7,-16],18:[7,16],19:[5,-3],20:[13,0],21:[6,3]},lanes:{15:-16,16:-17,17:17,18:16,19:-6,20:0,21:6}},{name:`后撤盯人`,code:`OFF MAN`,tip:`留出起步距离，线卫跟住跑卫`,alignment:{15:[7,-17],16:[6,-9],17:[6,5],18:[7,17],19:[4,1]}},{name:`槽位突袭`,code:`NICKEL BLITZ`,tip:`槽位角卫从左缘施压，安全卫补位`,alignment:{16:[1.5,-5.4],19:[4,1],20:[6,-9],21:[13,0]}}],U=1/120,He=80/3,Ue=(e,t,n)=>Math.max(t,Math.min(n,e)),We=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Ge={quick:`快速比赛`,practice:`战术训练`,defense:`防守挑战`,drive:`99 码征途`,chase:`倒数十三秒`,stand:`门线死守`,inches:`第四档突围`,watch:`观战`},Ke=[``,`J`,`K`,`L`,`U`,`I`],qe=[7,11,18,84,13,26,71,64,55,68,76,90,99,95,94,24,21,33,2,51,31,20],Je=`VALE BANKS MARSH RIVERS REED BELL WOODS GRANT PARKS PERRY LEE RHODES JIN HALL IRWIN WALKER VAUGHN SNOW LAKE WEST FOX SHAW`.split(` `),Ye=`QB WR WR TE WR HB LT LG C RG RT LE DT DT RE CB DB LB CB MLB FS SS`.split(` `),Xe=[[-4.7,0],[-.3,-17],[-1.3,-9],[-1.1,5],[-.3,17],[-5.65,2.3],[-.65,-2.6],[-.56,-1.29],[-.38,0],[-.56,1.29],[-.65,2.6],[.72,-3.45],[.69,-1],[.69,1],[.72,3.45],[5,-17],[4,-9],[4,5],[5,17],[5,0],[12,-8],[12,8]],Ze=e=>[Math.floor(Math.ceil(e)/60),Math.ceil(e)%60].map(e=>String(e).padStart(2,`0`)).join(`:`),Qe=e=>[``,`1ST`,`2ND`,`3RD`,`4TH`][e.down]+` & `+(e.gain===100?`GOAL`:Math.max(1,Math.ceil(e.gain-e.spot-.001))),$e=e=>e===50?`50`:(e<50?`OWN `:`OPP `)+Math.max(1,Math.round(Math.min(e,100-e)));function et(e,t){let n={drive:1,practice:45,inches:63,chase:76,stand:95}[e]??30,r={mode:e,placement:`auto`,away:t.away,level:t.level,period:t.period,watch:e===`watch`,spot:n,hash:0,down:e===`inches`?4:1,gain:Math.min(100,n+(e===`inches`?1:10)),pos:+(e===`stand`),q:e===`chase`||e===`stand`?4:1,clock:e===`chase`?13:t.period,timed:[`quick`,`watch`,`chase`].includes(e),score:e===`chase`?[17,21]:e===`stand`?[24,20]:[0,0],stats:[0,0],plays:0,off:0,def:0};return e===`defense`&&Fe(r),rt(r)}var tt=[0,1,2,5,4,3,0,4,1,5,6,8,10,7,9,11],nt=[0,1,0,2,0,1,2,0,3,5,4,3,4,5];function rt(e){let t=e.away-1,n=nt[e.plays%nt.length];(!e.pos||e.watch)&&(e.def=(n>=3?3:0)+(n+t)%3),(e.pos||e.watch)&&(e.off=tt[(e.plays+t)%tt.length]),e.mode===`defense`&&e.away===1&&e.plays===0&&(e.off=3),Object.assign(e,{time:0,phase:`ready`,carrier:0,controlled:e.pos?19:0,ball:{x:e.spot,z:e.hash,y:.21},throwAt:0,aimId:0,gather:0,lead:null,handoffAt:0,reception:null,returning:null,air:null,queued:0,crossed:!1,tackle:-1,contact:null,frames:[],flight:!1,done:!1,after:0,juke:0,recover:0,dive:0,hold:0,thrown:!1});let r=Ve[e.def].alignment;return e.p=Xe.map(([t,n],i)=>(r?.[i]&&([t,n]=r[i]),e.def===2&&i>=15&&i<=18&&(t=1.5),e.def===1&&i===19&&(t=2.6),e.off===4&&i===5&&(n=-2.45),Be[e.off].draw&&i===5&&(n=-2.3),{id:i,x:Math.min(108,e.spot+t),z:e.hash+n,vx:0,vz:0,a:i<11?0:Math.PI,stride:i*.68,bank:0,drive:0,left:null,right:null,cutTime:0,launch:0,route:0,stun:0})),it(e)}function it(e){return e.call=Be[e.off],e.tracks=e.call.routes.map(t=>t.map(([t,n])=>({x:Math.min(107.8,e.spot+t),z:Ue(e.hash+n,-25.7,25.7)}))),e}var at=e=>e.pos?Ve:Be,ot=e=>e.pos?e.def:e.off;function st(e,t){if(e.phase!==`ready`||e.watch||!Number.isInteger(t))return;let n=at(e).length;e[e.pos?`def`:`off`]=(t%n+n)%n,rt(e)}function ct(e){return{p:e.p.map(e=>({...e,left:e.left&&{...e.left},right:e.right&&{...e.right}})),plays:e.plays,placement:e.placement,off:e.off,def:e.def,level:e.level,queued:e.queued,thrown:e.thrown,hold:e.hold,juke:e.juke,dive:e.dive,recover:e.recover,reception:e.reception?{...e.reception,start:{...e.reception.start}}:null,air:e.air?lt(e.air):null,returning:e.returning?{...e.returning,pass:lt(e.returning.pass)}:null,ball:{...e.ball},time:e.time,clock:e.clock,carrier:e.carrier,controlled:e.controlled,tackle:e.tackle,contact:e.contact?{...e.contact}:null,pos:e.pos,spot:e.spot,hash:e.hash,away:e.away,gain:e.gain,down:e.down,after:e.after,throwAt:e.throwAt,aimId:e.aimId,gather:e.gather,lead:e.lead&&{...e.lead},handoffAt:e.handoffAt,phase:e.phase,crossed:e.crossed,timed:e.timed,score:[...e.score],q:e.q,target:e.air?.id}}function lt(e){let t={...e,start:{...e.start}};return e.meet&&(t.meet={...e.meet,start:t.start}),t}function ut(e){if(e.phase!==`live`)throw Error(`The ball is dead`);let t=ct(e);return Object.assign(t,{mode:`rewrite`,watch:!1,frames:[],stats:[0,0],done:!1}),it(t)}function dt(e){if(e.phase===`ready`){for(let t of e.p)t.heading=t.a;e.phase=`live`,e.frames=[ct(e)],e.stamp=Qe(e),e.initClock=e.clock}}function ft(e,t,n,r,i=26){x(e,t,n,r,i,U)}function pt(e,t,n,r=8,i=26){let a=Math.hypot(t-e.x,n-e.z);ft(e,t-e.x,n-e.z,Math.min(r,a*5),i)}function mt(e,t){let n=e.tracks[t.id-1];for(;t.route<n.length-1&&We(t,n[t.route])<1.05;)t.route++;let r=n[t.route];if(!r)return;let i=t.id===3?8.2:9.1;if(e.call.read){let e=n[t.route+1],a=e?((r.x-t.x)*(e.x-r.x)+(r.z-t.z)*(e.z-r.z))/Math.max(.01,We(t,r)*We(r,e)):-1,o=e?3.3+4*Math.max(a,0):0;i=Math.min(i,Math.sqrt(o*o+21*Math.max(0,We(t,r)-+!!e)))}pt(t,r.x,r.z,i,33),We(t,r)<.6&&(t.a=Math.atan2(e.p[0].z-t.z,e.p[0].x-t.x))}function ht(e){return e.carrier===0&&!e.call.run&&!e.air&&!e.contact&&!e.crossed&&!e.thrown}function gt(e){return!e.watch&&!e.pos&&e.phase===`live`&&!e.queued&&ht(e)}function _t(e,t){let n=Math.cos(t),r=Math.sin(t);return{x:e.x+.58*n-.25*r,z:e.z+.58*r+.25*n,y:2.08}}function vt(e,t,n){let r=e.p[0],i=e.p[t],a={...i},o=e.call.read?.43*Ue((i.x-e.spot+2)/4,0,1):0,s=Ue(.18+We(r,i)/25,.34+o,2.35);for(let t=0;t<Math.round(s/U);t++)mt(e,a);let c=Math.max(0,2.75-Math.min(...e.p.slice(11).map(e=>We(e,r)))),l=(c*.9+Math.hypot(r.vx,r.vz)*.082)*Math.sin(e.time*9+t),u=5.364,d=be(e,a,r,s,c,n),f=a.x+l*.5+d.dx,p=a.z+l+d.dz,m=Math.atan2(p-r.z,f-r.x),h=n?_t(r,m):{x:r.x+.4,z:r.z+.29,y:1.8},g=xe(a,d,h,f,p,s,u),{vy:_}=g,v=n?{angle:m,yaw:-Math.atan2(p-h.z,f-h.x),pitch:Math.atan2(_*s,Math.hypot(p-h.z,f-h.x))}:null,y=Math.atan2(h.z-p,h.x-f),b=Math.hypot(a.vx,a.vz)>.5?Math.atan2(a.vz,a.vx):a.a,x=Math.sign(Math.sin(b-y))||1;return{air:{id:t,start:h,duration:s,t:0,x:f,z:p,drop:u,...g,catchSide:x,playBall:`tackle`},lead:v}}function yt(e,t){if(!Number.isInteger(t)||t<1||t>5||e.phase!==`live`||!ht(e)||e.queued&&e.queued!==t)return!1;if(e.time<.3)return e.queued=t,!0;let{air:n,lead:r}=vt(e,t,e.aimId===t&&e.gather>=1);return e.air=n,e.lead=r,e.gather=e.aimId=0,e.thrown=!0,e.throwAt=e.time,e.carrier=-1,e.ball={...n.start},e.queued=0,!0}function bt(e,t=0,n=!1){if(e.contact||e.phase!==`live`||e.time<.22)return;let r=De(e);if(n){r&&(e.controlled=ke(e,e.air?.meet||e.air||e.ball,!!e.returning));return}if(e.recover>0)return;let i=e.p[e.controlled];if(e.air)e.pos&&de(e,i,!0);else if((r||!e.hold||!e.returning&&e.reception?.style===`chest`)&&!(e.returning&&i.id===e.returning.target&&e.time<e.returning.recoverAt)){if(e.recover=1.4,r){e.dive=.38;let t=e.ball,n=We(i,t)||1;i.fx=(t.x-i.x)/n,i.fz=(t.z-i.z)/n,i.launch=.38}else{e.juke=.36;let n=e.p[ke(e,i)];i.cutSide=Math.sign(t||i.z-n.z||1),i.cutTime=.36}}}function xt(e){let t=e.call.read;if(!ht(e))return;let n=.225;if(e.aimId){e.gather=Math.min(1,e.gather+U/n),e.gather>=1-1e-8&&(e.gather=1,yt(e,e.aimId));return}if(e.time+n<(t?.at??1.15+.3*(e.plays%3)))return;let r=-100,i=1;for(let n=1;n<=5;n++){let a=e.p[n],o=We(e.p[ke(e,a)],a),s=t?Math.min(5,o)+(n===t.primary?2.5:+(n===t.outlet)):Math.min(5,o)+(a.x-e.spot)*.22;s>r&&(r=s,i=n)}(r>3.65||e.time+n>2.65)&&(e.aimId=i)}function St(e){let t=e.ball,n=e.air;n.t+=U;let r=Math.min(n.duration,n.t),i=r/n.duration;t.x=n.start.x+(n.x-n.start.x)*i,t.z=n.start.z+(n.z-n.start.z)*i,t.y=n.start.y+n.vy*r-n.drop*r*r,fe(e);let a=e.p[n.id];if(Math.abs(t.z)>=26.666666666666668||t.x>=110||t.x<=-10)return Et(e,`miss`,e.spot);let o=n.meet;if(o&&!n.beaten&&n.t+1e-8>=o.duration){let t=pe(e);if(t===`pick`)return Ae(e);if(t===`swat`)return n.batted=!0,e.tackle=n.challenger,e.ball={x:o.x,y:o.height,z:o.z},Et(e,`miss`,e.spot);n.beaten=!0}if(i>=1){if(Math.abs(a.z)>=26.666666666666668||a.x>=110||a.x<=-10||We(a,t)>(n.style===`dive`?1.52:1.15))return Et(e,`miss`,e.spot);e.carrier=n.id,e.reception={...n,start:{...n.start},caughtAt:e.time,heading:a.heading??a.a},e.air=null,e.hold=B(n),e.pos||(e.controlled=a.id),e.sound=`catch`}}function Ct(e,t){let n=e.p[0],r=e.p[5],i=e.hash,a=e.spot,{run:o,draw:s,fake:c,screen:l}=e.call,u=e.pos||e.watch;o&&e.time>(s?.78:.24)&&e.carrier===0&&We(r,n)<(s?.85:1.1)&&(e.handoffAt=e.time,e.carrier=5,e.pos||(e.controlled=5),e.sound=`catch`);let d=e.p[e.carrier];e.carrier===0?(!u&&t.move&&!o&&e.time>.25?(ft(n,t.x,t.z,(t.boost?8:6)*(t.pace??1)),e.crossed||(n.a=.67*Math.atan2(n.vz,3.25+.4*Math.abs(n.vx)))):s?(pt(n,a-5.05,i-.14,2),n.a=0):c&&!e.gather&&!e.queued&&e.time<1.05?(pt(n,a-5,i+.27,1.7),n.a=.66*Math.sin(Math.PI*e.time/1.05)):(pt(n,a-(o?4.6:5.4),i+(o?.35*Math.sign(-o):0),2),n.a=0),n.x>a&&(e.crossed=!0),e.queued&&e.time>=.3&&yt(e,e.queued),u&&xt(e)):(ft(n,0,0,0,14),e.thrown&&e.lead&&(n.a=.64*e.lead.angle));for(let r=1;r<=5;r++){let c=e.p[r];if(!V(e,c,.008333333333333333)){if(r===e.carrier){if(!u&&t.move)ft(c,t.x,t.z,(t.boost?10.6:8.75)*(t.pace??1),e.juke?9:28);else{let n=e.p[ke(e,c)],r=n.x>c.x&&We(n,c)<4?Math.sign(c.z-n.z)*.48:0,s=o&&c.x<a+3?(i+o-c.z)*.42:r,l=Math.abs(o)>5?2.3:1.3;ft(c,1,Ue(s,-l,l)-c.z*.008,t.boost||u?9.6:8.75)}}else if(s&&r===5&&e.time<.35){let t=e.tracks[4][0];pt(c,t.x,t.z,2.5),c.a=0}else if(s&&r===5)pt(c,n.x+.72,n.z-.48,6);else if(e.off===8&&r===5)pt(c,n.x-.77,n.z-.75,6);else if(o&&r===5)pt(c,n.x,n.z,6);else if(!o)mt(e,c);else if(s&&!e.handoffAt)pt(c,a+7,i+Xe[r][1],8);else{let t=e.p[r+14];pt(c,t.x-.7,t.z,6)}}}for(let t=6;t<=10;t++){let n=e.p[t],c=t===6||t===10,u=Ue(e.time-.24,0,2.7),d=(t-8)*.25;if(l&&t>=9&&e.time>.44&&(!e.thrown||e.air?.id===5||e.carrier===5)){let o=t===9?7:11;pt(n,e.carrier===5?Math.min(107,r.x+3):a-.7,i+o,6.4);continue}let f=o&&(!s||e.handoffAt),p=f?-.4*u:(c?1.04:.39)*u;pt(n,a-.48-p,i+Xe[t][1]+d*Math.min(1,u*2)+(f?Math.sign(Xe[t][1]-o)*u*.65:0),5.2),n.a=.14*(t-8)}if(!e.air&&d){let t=e.ball,r=e.p[e.carrier];if(e.time<.25){let r=e.time*4;t.x=a+(n.x-a)*r,t.z=n.z,t.y=.2+1.05*r+.24*Math.sin(r*Math.PI)}else t.x=r.x+.22*Math.cos(r.a)-.18*Math.sin(r.a),t.z=r.z+.22*Math.sin(r.a)+.18*Math.cos(r.a),t.y=1.22}}function wt(e,t){let n=t===15||t===20||t===18,r=e.hash+Ve[3].lanes[t],i=e.spot+(n?12:6),a=i,o=r,s=8;for(let t=1;t<=5;t++){let c=e.p[t];if(!(Math.abs(c.z-r)>(n?10:6))){if(n){if(c.x+3<=a)continue;a=c.x+3}else{let t=Math.hypot(c.x-i,c.z-r);if(t>=s)continue;s=t,a=Ue(c.x+1.8,e.spot+3,e.spot+9)}o=r+(c.z-r)*.55}}return{x:a,z:o}}function Tt(e,t){let n=e.spot,r=e.ball,i=e.time,a=e.carrier>0||e.crossed,o=e.air,s=e.call.draw&&!a?0:e.call.run,c=Math.abs(e.call.run)>5,l=e.pos?1:1+(e.level-1)*.09;for(let u=11;u<22;u++){let d=e.p[u],f=u<15;if(d.stun=Math.max(0,d.stun-U),V(e,d,.008333333333333333))continue;if(d.stun){ft(d,0,0,0,16);continue}if(e.pos&&!e.watch&&u===e.controlled){if(e.dive>0){ft(d,d.vx,d.vz,9,8);continue}if(t.move){ft(d,t.x,t.z,t.boost?10.1:8.3);continue}}let p=e.def===5&&u===16,m=f||e.def===1&&u===19||p,h=r.x,g=r.z,_=f?6.6:8.45;if(p&&!o&&i<.72&&d.x>n-.7)h=n-1.5,g=e.hash-4.55;else if(u===19&&s&&i<(c?1.41:.94)&&!m)h=n+4.55,g=e.hash+(c?1.5:.4)*Math.sign(s),_=4;else if(u===19&&e.call.fake&&!m&&!o&&!a&&i>.24&&i<1.02)h=n+1.2,g=e.hash-1.6,_=5;else if(u===19&&m&&i<1.5&&(!a||i<.97))h=e.p[8].x+.84,g=e.p[8].z,_=5;else if(c&&!m&&u===(s>0?17:16)&&i<1.75)h=n+1,g=e.hash+4.3*Math.sign(s),_=4;else if(f&&!(e.call.screen&&u>=13&&i>.55)&&i<(s?1.67:2+(u+e.plays)%4*.35-(e.level-1)*.45)&&!e.crossed){let t=e.p[[6,7,9,10][u-11]];h=t.x+.85,g=t.z+.2*Math.sin(u+i*7),_=6,s&&(g+=Math.sign(g-e.hash-e.call.run)*.95,h+=i*.6)}else if(!m&&!a&&(!o||o.t<.14)){if(e.def===3){let t=wt(e,u);h=t.x,g=t.z}else if(e.def===5&&u===21){h=n+13;for(let t=1;t<=4;t++)h=Math.max(h,e.p[t].x+3);g=e.hash}else if(e.def===4&&u<=19||e.def===5){let t=e.p[u===20?2:u-14],r=e.def===4?Math.max(1.15,5.5-2.2*i):.95;h=Math.max(n+1,t.x+r),g=t.z+Ue(e.hash-t.z,-.5,.5)}else if(u<19){let t=e.p[u-14];e.def===0?(h=Math.max(n+4,Math.min(n+12,t.x+2.1)),g=e.hash+Xe[u][1]*.91):(h=t.x+(e.def===2?.65:1.3),g=t.z*.965),i<.38&&e.def!==2&&(h=d.x,g=d.z)}else if(u===19)h=n+6,g=e.hash+Math.sin(i*2)*2;else{let t=e.p[u===20?2:3];h=Math.min(107,Math.max(n+11,t.x+4)),g=e.hash+Xe[u][1]+(t.z-e.hash)*.35}h=Math.min(108,h),_=e.def===2||e.def>=4?8.25:7.2}else if(o){if(u===o.challenger&&!o.beaten&&o.meet&&o.meet.duration<o.duration){let e=o.meet,t=We(e,e.start)||1;h=e.x+.4*(e.x-e.start.x)/t,g=e.z+.4*(e.z-e.start.z)/t}else{h=o.x,g=o.z;let t=o.duration-o.t;if(t<.22&&o.playBall===`tackle`&&o.style!==`dive`){let n=We(d,o),r=e.p[o.id];if(r.vx>0&&n>1.14+t*9&&n<9){let e=Ue((n-1.14-t*9)/18,0,.205)*Ue(1-t/.22,0,1);h+=r.vx*e,g+=r.vz*e}}}}else{let t=e.p[e.carrier],n=Ue(We(d,t)/15,0,.83);h+=t.vx*n,g+=t.vz*n}pt(d,h,g,_*l),!a&&!m&&d.x>r.x&&(d.a=Math.atan2(r.z-d.z,r.x-d.x))}}function Et(e,t,n){if(e.phase!==`live`)return;let r=Ue(n,0,100),i=t===`pick`,a=i&&n<=0,o=i&&n>=100&&!e.returning.exited,s=t===`td`||a,c=i?n>=100&&!o:n<=0&&t!==`miss`,l=t===`miss`||i?0:r-e.spot,u=!i&&r>=e.gain&&t!==`miss`,d=i||c||!u&&e.down===4,f=e.score,p=i?1-e.pos:e.pos;s&&(f[p]+=7),c&&(f[1-p]+=2),e.stats[e.pos]+=l,e.plays++;let m=i&&!o?Math.round(e.returning.x-r):0,h=a?`抄截回攻达阵  +7`:s?`达阵  +7`:c?`安全分  +2`:i?o?`端区抄截 · 触回`:`抄截回攻`:d?`四档未过线`:u?`拿到首攻`:t===`miss`?e.air?.batted?`破坏传球`:`传球未完成`:t===`out`?`出界`:t===`sack`?`四分卫被擒杀`:`擒抱倒地`,g=Math.round(l);e.outcome={kind:t,text:h,desc:h+(i&&!o&&!c?`　`+m+` 码`:i||t===`miss`||c?``:`　`+(g>0?`+`:``)+g+` 码`),...i&&{returnYards:m,six:a,touchback:o,returnHash:e.ball.z},spot:r,first:u,turnover:d,safety:c},e.mode===`defense`&&Ie(e),e.mode===`drive`&&(s||d)&&(e.result=t===`td`?`99 码达阵`:`推进 `+Math.max(0,Math.round((i?e.spot:r)-1))+` 码`),e.mode===`stand`&&(s||d)&&(e.result=t===`td`||i&&c?`端区失守`:`成功守住门线`),e.mode===`chase`&&(s||d||!e.clock)&&(e.result=t===`td`?`逆转取胜`:`挑战失败`),e.mode===`inches`&&(e.result=u?`成功突破`:`未能过线`),(e.mode===`quick`||e.mode===`watch`)&&(!s&&!d&&t!==`miss`&&t!==`out`&&(e.clock=Math.max(0,e.clock-4)),!e.clock&&e.q===4&&(e.result=f[0]===f[1]?`平局`:f[0]>f[1]?`主队获胜`:`客队获胜`)),e.phase=`dead`,e.sound=s?`score`:t===`hit`||t===`sack`?`hit`:`end`,e.after=0}function Dt(e){if(e.phase!==`dead`||e.result)return;if(e.mode===`defense`&&Le(e))return rt(e);let t=e.outcome;if(e.mode===`practice`)return e.score=[0,0],e.stats=[0,0],rt(e);let n=t.spot;t.six||t.kind===`pick`&&t.safety?(n=30,e.hash=0,e.down=1,e.gain=40):t.turnover||t.kind===`td`?(e.pos=1-e.pos,n=t.kind===`td`||t.safety?30:t.touchback?20:Ue(100-n,.1,99.9),e.hash=t.kind===`td`||t.safety||t.touchback?0:-Ue(t.returnHash??e.ball.z,-3.08,3.08),e.down=1,e.gain=Math.min(100,n+10)):(t.kind!==`miss`&&(e.hash=Ue(e.ball.z,-3.08,3.08)),t.first?(e.down=1,e.gain=Math.min(100,n+10)):e.down++),e.spot=n,e.timed&&e.clock<=0&&(e.q++,e.clock=e.period,e.q===3&&Object.assign(e,{spot:30,gain:40,down:1,pos:1,hash:0})),rt(e)}function Ot(e,t={}){if(!(e.phase===`ready`||e.done)){if(e.phase===`dead`){e.after+=U,e.contact&&T(e,U);for(let t of e.p){if(e.contact&&(t.id===e.carrier||t.id===e.tackle)||V(e,t,.008333333333333333))continue;let n=Math.hypot(t.vx,t.vz),r=n?Math.max(0,1-16*U/n):0;t.vx*=r,t.vz*=r,t.x+=t.vx*U,t.z+=t.vz*U}N(e,U),we(e);for(let t of e.p)(!e.contact||t.id!==e.tackle&&t.id!==e.carrier)&&C(t,U,e.time+e.after);if(!e.contact&&e.carrier>=0){let t=e.p[e.carrier];e.ball.x=t.x+.22*Math.cos(t.a)-.18*Math.sin(t.a),e.ball.z=t.z+.22*Math.sin(t.a)+.18*Math.cos(t.a)}if(!e.contact&&e.air){let t=e.air;if(t.batted){let n=e.after,r=(1-Math.exp(-1.8*n))/1.8,i=t.meet||t;e.ball.x=i.x+r*(i.x-i.start.x)/i.duration*.115,e.ball.z=i.z+r*(t.swatSide*3.1+(i.z-i.start.z)/i.duration*.082),e.ball.y=Math.max(.115,i.height-1.35*n-i.drop*n*n)}else e.ball.y=Math.max(.115,e.ball.y-8*U*e.after)}e.mode!==`rewrite`&&Math.round((e.time+e.after)/.008333333333333333)%4==0&&e.frames.push(ct(e)),e.after>=(e.contact?.79:.62)&&(e.done=!0)}else{e.time+=U,e.timed&&(e.clock=Math.max(0,e.clock-U));for(let t of[`hold`,`recover`,`juke`,`dive`])e[t]=Math.max(0,e[t]-U);if(e.contact){T(e,U);for(let t of e.p)t.id!==e.tackle&&t.id!==e.carrier&&ft(t,0,0,0,14);N(e,U);for(let t of e.p)t.id!==e.tackle&&t.id!==e.carrier&&C(t,U,e.time);let t=e.contact;e.returning?(t.forward<=0||t.time>=t.wrap||Math.abs(e.ball.z)>=26.666666666666668)&&Et(e,`pick`,t.forward):t.forward>=100?Et(e,`td`,100):(t.time>=t.wrap||Math.abs(e.ball.z)>=26.666666666666668)&&Et(e,e.carrier===0&&t.forward<e.spot?`sack`:`hit`,t.forward),e.mode!==`rewrite`&&Math.round(e.time/.008333333333333333)%4==0&&e.frames.push(ct(e))}else{e.returning?Me(e,t,U):(Ct(e,t),Tt(e,t)),N(e,U),we(e);for(let t of e.p)C(t,U,e.time);if(e.returning&&H(e),e.air&&!(e.lead&&e.time===e.throwAt)&&St(e),e.carrier>=0&&e.time>.28&&e.phase===`live`){let t=e.p[e.carrier],n=e.p[ke(e,t,!0)],r=e.reception,i=Ce(r),a=i>0&&e.time-r.caughtAt<i+.008333333333333333,o=Math.abs(t.z)>=26.51666666666667||t.x<=-9.8||t.x>=109.85,s=Ee(e),c=e.returning;a&&o?(r.lostAt=e.time,c&&(e.returning=null),Et(e,`miss`,e.spot)):c&&!a&&(e.ball.x<=0||o||!c.exited&&!c.committed&&e.time-c.at>.38)?Et(e,`pick`,e.ball.x):!c&&e.ball.x>=100&&(!a||e.time-r.caughtAt>=i)?Et(e,`td`,100):o?Et(e,`out`,e.ball.x):s?Et(e,`hit`,e.ball.x):n&&e.hold<=0&&We(n,t)<(e.dive>0&&n.id===e.controlled?1.17:.79)&&!n.stun&&(e.juke&&Math.abs(t.vz)>3?(n.stun=.65,e.juke=0):w(e,n))}e.time>16&&e.phase===`live`&&Et(e,e.returning?`pick`:`hit`,e.air?e.spot:e.ball.x),e.thrown||(e.gather&&e.aimId&&ht(e)?e.lead=vt(e,e.aimId,!0).lead:(!e.gather||e.contact)&&(e.lead=null)),e.mode!==`rewrite`&&Math.round(e.time/.008333333333333333)%4==0&&e.frames.push(ct(e))}}}}var kt={tilt:`M11 3L19 6L13 21L5 18ZM9 16L11 17M3 10Q3 6 7 4M21 14Q21 18 17 20`,jersey:`M9 3L4 5L1 10L5.5 12.5L7 10V21H17V10L18.5 12.5L23 10L20 5L15 3Q12 8 9 3ZM11 10L12 9V15`,shutter:`M2 8Q2 6 4 6H7L9 3H15L17 6H20Q22 6 22 8V18Q22 20 20 20H4Q2 20 2 18ZM8 12.8a4 4 0 1 0 8 0a4 4 0 1 0 -8 0`,play:`M6 4L20 12L6 20Z`,advance:`M4 5L11 12L4 19M13 5L20 12L13 19`,bolt:`M14 2L4 14H11L10 22L20 9H13Z`,focus:`M2 8V3H7M17 3H22V8M2 16V21H7M17 21H22V16M6 12H18M12 6V18M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0`,field:`M2 5H22V19H2ZM6 5V19M18 5V19M10 5V8M14 5V8M10 16V19M14 16V19`,camera:`M2 6H15V18H2ZM15 10L22 6V18L15 14Z`,rewind:`M3 10A9 9 0 1 1 5 18M3 4V10H9M12 7V12L16 14`,speaker:`M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19`,mute:`M3 9H7L12 5V19L7 15H3ZM16 10L21 15M21 10L16 15`,settings:`M3 6H13M17 6H21M3 12H6M10 12H21M3 18H14M18 18H21M13 4H17V8H13ZM6 10H10V14H6ZM14 16H18V20H14Z`,expand:`M3 9V3H9M15 3H21V9M3 15V21H9M15 21H21V15`,eye:`M2 12Q12 -2 22 12Q12 26 2 12ZM8.5 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0`,stadium:`M2 8Q12 3 22 8L20 17Q12 21 4 17ZM2 8Q12 13 22 8M6 10L7 18M18 10L17 18M12 11V19M12 5V1H17L15 3H12`,right:`M9 5L16 12L9 19`,left:`M15 5L8 12L15 19`,next:`M3 12H21M14 5L21 12L14 19`,back:`M21 12H3M10 5L3 12L10 19`,x:`M5 5L19 19M19 5L5 19`,pause:`M7 4H9V20H7ZM15 4H17V20H15Z`,pin:`M12 22C9 18 4 13 4 9A8 8 0 0 1 20 9C20 13 15 18 12 22ZM9.5 9a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0`,pad:`M7 5C3 5 2 11 1 16C0 20 4 21 7 17L9 15H15L17 17Q23 23 23 16C22 11 21 5 17 5ZM5 10H10M7.5 7.5V12.5M16 11h.4M18 9h.4`,ball:`M2 21C1 10 10 1 22 3C23 15 14 23 2 21ZM6 18L18 6M8 12L12 16M11 9L15 13`,board:`M4 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M4 4L9 9M9 4L4 9M17 16L22 21M22 16L17 21M9 15L19 5M14 5H19V10`,medal:`M6 3H18V9A6 6 0 0 1 6 9ZM6 5H2Q2 12 7 12M18 5H22Q22 12 17 12M12 15V21M7 21H17`,switch:`M3 8H20L16 4M21 16H4L8 20`,compass:`M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M8 16L10 10L16 8L14 14Z`,clock:`M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M12 6V12L16 14`,save:`M12 2V16M7 11L12 16L17 11M3 16V21H21V16`,check:`M3 12L9 18L21 5`};function At(e,t=18){return`<svg width="`+t+`" height="`+t+`" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="`+([`play`,`pause`,`bolt`].includes(e)?`currentColor`:`none`)+`" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="`+kt[e]+`"/></svg>`}var jt={field:1.5,wipe:3.96,end:4.3},Mt=[[.98,1.17,5.91],[6.9,-3.4,6.41],[8.1,1.1,6.73],[4.3,3.1,6.08],[6.7,4.5,6.5],[1.2,-1.4,5.87],[5.4,-4.3,5.81],[3.2,-4.8,5.64],[5.8,-.2,5.86],[3.7,.88,5.78],[5.9,2,5.8],[2.6,-3.1,5.95],[0,0,5.55],[3.7,6.3,5.59],[.5,3.5,5.42],[7.6,-1.3,6.52],[8.4,3.3,6.62],[4.7,-2.6,6.03],[7.9,-4.8,6.38],[3.2,4.8,5.9],[1.3,-4.2,5.66],[5.7,3.4,6.01]];function Nt(){return Mt.map(([e,t],n)=>({id:n,x:-13+e,z:12+t,vx:3.4+.05*e,vz:0,stride:n*2.4%(2*Math.PI),a:0,bank:0,drive:0}))}function Pt(e,t,n){let[r,i,a]=Mt[e.id],o=h((t-.76+r*.054)/1.72);b(e,1,(.011+.054*o)*i-.19*o,a-.92+.92*h((t-.47+r*.081)/1.59),4.2,n)}function Ft(){let e=Nt(),t=0;return n=>{let r=.48+.76*m(n,0,jt.end),i=Math.floor(r/U);for(i<t&&(e=Nt(),t=0);t<i;){let n=++t*U;for(let t of e)Pt(t,n,U)}let a=r-t*U,o=e.map(e=>{let t={...e};return a>1e-7&&Pt(t,r,a),t}),s=o[12];return{entrance:!0,phase:`live`,time:r,after:0,crossed:!0,carrier:-1,controlled:s.id,spot:50,air:null,p:o,ball:{x:s.x+16,z:6,y:1}}}}function It(e,t,n){let r=e.p[e.controlled],i=(r.x-50)*d,a=r.z*d,o=h((t-jt.field)/(jt.end-jt.field)),s=m((1.24-n)/.8,0,1),c=.27+.16*s-(.36+.16*s)*o,l=4.24+.86*o;return{eye:[i-l*Math.cos(c),.73+.77*o,a+l*Math.sin(c)],look:[i+.19,1.03-.03*o,a-.16+(.13+.32*s)*o],fov:32+2*o+20*s}}function Lt(e){let t=n[e];return`<div class="airClub" style="--club:`+t.color+`">`+u(e)+`<span><small>`+t.city+`</small><strong>`+t.name+`</strong><em>`+t.zh+`</em></span></div>`}function Rt(e){return`<div class="airBrand">`+l(`type`)+`</div><div class="airMatch"><div class="airVenue">`+At(`stadium`)+`熔炉球场 <b>THE FOUNDRY</b></div><div class="airTeams">`+Lt(0)+`<i>VS</i>`+Lt(e.away)+`</div><div class="airLabel">`+Ge[e.mode]+` <span>·</span> `+(e.mode===`practice`?`PLAY LAB`:e.mode===`watch`?`LIVE`:`GAME DAY`)+`</div></div><button type="button" class="airSkip">跳过 `+At(`advance`,15)+`</button>`}function zt(e){let t=document.createElement(`div`);t.id=`air`,t.hidden=!0,document.body.append(t);let n=``,r,i,a=!1;function o(t=!1){if(!e.motion)return;document.querySelector(`.feWipe`)?.remove();let n=document.createElement(`div`);n.className=`feWipe`+(t?` fullWipe`:``),n.innerHTML=`<div><span>`+l(`fe`)+`</span></div>`,document.body.append(n),n.addEventListener(`animationend`,e=>{e.target===n&&n.remove()}),setTimeout(()=>n.remove(),1250)}function s(o,s){e.motion||(o=``),(o!==n||o===`open`)&&(t.hidden=o!==`open`,t.removeAttribute(`data-field`),o===`open`?t.innerHTML=Rt(s):t.replaceChildren(),o?document.body.dataset.air=o:delete document.body.dataset.air,n=o,r=i=void 0,a=!1)}function c(){return n===`open`&&(s(``),o(),!0)}return t.addEventListener(`click`,c),{open:e=>s(`open`,e),clear(){s(``),document.querySelector(`.feWipe`)?.remove()},skip:c,get opening(){return n===`open`},run(c,l,u,d){if(!e.motion)return n&&s(``),!1;if(u&&u!==`book`?n!==`break`&&(s(`break`),o()):l.done&&n!==`post`?(s(`post`),o()):(n===`break`||n===`post`&&!l.done)&&(s(``),o()),!n)return!1;r??=c;let f=(c-r)/1e3;return n===`open`&&(!a&&f>=jt.wipe&&(a=!0,o(!0)),f>=jt.end)?(s(``),!1):((i===void 0||c-i>(n===`open`?15:31))&&(n===`open`&&t.toggleAttribute(`data-field`,f>=jt.field),d.establish(l,c/1e3,f,n),i=c),!0)}}}function Bt(e){return`<svg class="playInk" viewBox="0 0 128 68" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g stroke-width="1.5">`+[`<path d="M8 54V33Q8 28 13 26L46 9M37 8L46 9L42 17M39 54V36Q39 31 44 31H111M104 25L111 31L104 37M116 54V42L83 8M82 17L83 8L92 9"/>`,`<path d="M13 54V32Q13 24 21 24H58L79 4M69 5L79 4V13M56 54V37H122M115 31L122 37L115 43M101 54V29Q101 23 96 23H84"/>`,`<path d="M14 54V43Q14 31 28 31H64Q74 31 74 21V5M67 12L74 5L80 12M38 54V44L99 12M90 11L99 12L95 20M117 54V40L90 39"/>`,`<path d="M9 54L66 8M56 8H66L64 17M41 54V40Q41 23 60 23H118M111 17L118 23L111 29M115 54H97Q82 54 82 39V33"/>`][e]+`</g><path stroke-width="1.6" d="M20 7l6 6m0-6-6 6m38 30 6 6m0-6-6 6M94 9l5 5m0-5-5 5M24 42l5 5m0-5-5 5"/><g stroke-width="1.4">`+[8,39,54,63,72,81,90,116].map(e=>`<circle cx="`+e+`" cy="58" r="2.7"/>`).join(``)+`</g></svg>`}var Vt=(e,t,n=``,r=``)=>`<button type="button" data-act="`+e+`" class="`+n+`"`+(r?` title="`+r+`" aria-label="`+r+`"`:``)+`>`+t+`</button>`,Ht=(e,t,n)=>Vt(e,At(t,19),`square`,n),Ut=(e,t)=>`<span class="key"><kbd>`+e+`</kbd>`+t+`</span>`,Wt=[[`quick`,`play`,`快速比赛`,`EXHIBITION`],[`drive`,`advance`,`99 码征途`,`THE DRIVE`],[`clutch`,`bolt`,`决胜时刻`,`CLUTCH TIME`],[`practice`,`board`,`战术训练`,`PLAY LAB`]],Gt=[`四分卫`,`高位战术`,`场边转播`],Kt=[`新秀`,`职业`,`全明星`],qt=[`舒缓`,`标准`,`原速`],Jt=[[`chase`,`倒数十三秒`,`00:13`,`落后 4 分，推进 24 码达阵。`],[`inches`,`第四档突围`,`4TH & 1`,`只差一码首攻，最后一次机会。`],[`stand`,`门线死守`,`GOAL LINE`,`对手距端区五码，守住四档。`]];function Yt(e,t){let r=(e,t)=>{let r=n[e];return Vt(`rivals`,`<span class="badge">`+u(e)+`</span><span class="clubText"><small>`+r.city+`</small><b>`+r.name+`</b><span>`+r.zh+`</span></span>`+(t?At(`right`,16):``),`club`,`选择对手`)};return`<header class="nightHeader">`+Vt(`brand`,l(),`logo`,`品牌与制作名单`)+Vt(`defense`,`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 4h18v6q0 7-9 12Q3 17 3 10ZM3 8h18M4 12l8 4 8-4"/></svg>防守挑战<kbd>D</kbd>`,`defenseLaunch`,`防守挑战 D`)+`<nav class="nav">`+Vt(`roster`,At(`jersey`)+`<span>球员</span>`,`navtext`,`球员特写`)+Vt(`watch`,At(`eye`)+`<span>观战</span>`,`navtext`,`观战`)+Vt(`film`,At(`rewind`)+`<span>比赛回看</span>`,`navtext`,`比赛回看`)+Vt(`help`,At(`pad`)+`<span>操作指南</span>`,`navtext`,`操作指南`)+`<div class="headset">`+Ht(`sound`,e.audio?`speaker`:`mute`,`现场声音`)+Ht(`settings`,`settings`,`比赛设置`)+Ht(`full`,`expand`,`全屏`)+`</div></nav></header><main id="home" class="gameNight`+(e.motion?` motion`:``)+`"><div class="playDial"><div class="dialCap"><i></i>PLAYBOOK<b></b><em>01 — 04</em></div><div class="modes" aria-label="比赛模式"><div class="selector" style="transform:translateY(`+100*t+`%)" aria-hidden="true"><div></div></div>`+Wt.map(([e,n,r,i],a)=>Vt(e,`<em>0`+(a+1)+`</em><span>`+r+`<small>`+i+`</small></span>`+Bt(a)+`<b>`+At(`next`,20)+`</b>`,`mode `+(a===t?`active`:``))).join(``)+`</div></div><section class="admit" aria-label="本场对阵"><div class="matchStub"><div class="meet">`+r(0)+`<u>VS</u>`+r(e.away,!0)+`</div><div class="matchopts">`+Vt(`rivals`,At(`switch`,15)+`更换对手`)+Vt(`duration`,At(`clock`,15)+`每节 `+e.period+` 秒`)+Vt(`level`,At(`focus`,15)+Kt[e.level]+`难度`)+`</div></div>`+Vt(`tour`,At(`stadium`,28)+`<span>熔炉球场<small>THE FOUNDRY</small></span>`+At(`right`,14),`visit`,`球场漫游`)+`</section><div class="shortcuts">`+Ut(`↑ ↓`,`选择`)+Ut(`Enter`,`确认`)+Ut(`C`,Gt[e.camera])+`</div></main>`}function Xt(e,t,n,r=``){return`<section class="sheet `+r+`" role="dialog" aria-modal="true" aria-label="`+e+`"><div class="title"><div><small>`+t+`</small><h2>`+e+`</h2></div>`+Ht(`close`,`x`,`返回`)+`</div><div class="scroll">`+n+`</div></section>`}function Zt(e,t,n,r=`right`){return Vt(e,`<span>`+t+`</span><b>`+n+At(r,16)+`</b>`,`option`)}function Qt(e,t,r,i,a){let o=``,s=``,c=``,d=e=>`<div class="copy">`+e+`</div>`,f=(e,t,n=`play`)=>Vt(e,At(n,17)+t,`primary`);switch(e){case`settings`:c=`比赛设置`,s=`GAME SETTINGS`,o=Zt(`level`,`难度`,Kt[t.level])+Zt(`duration`,`每节时长`,t.period+` 秒`)+Zt(`camera`,`比赛视角`,Gt[t.camera])+Zt(`speed`,`比赛速度`,qt[t.speed])+Zt(`quality`,`渲染精度`,[`流畅`,`高清`,`超清`][t.quality])+Zt(`routes`,`赛前跑位线`,t.routes?`开启`:`关闭`)+Zt(`sound`,`现场声音`,t.audio?`开启`:`关闭`)+Zt(`motion`,`动态光效与运镜`,t.motion?`开启`:`关闭`)+f(`close`,`完成`,`check`);break;case`rivals`:c=`更换对手`,s=`AWAY TEAM`,o=n.slice(1).map((e,n)=>Vt(`team`+(n+1),u(n+1)+`<span><small>`+e.city+` `+e.name+`</small><strong>`+e.zh+`</strong></span><b>`+e.scheme+`</b>`+At(n+1===t.away?`check`:`right`),`rival `+(n+1===t.away?`selected`:``))).join(``);break;case`clutch`:c=`决胜时刻`,s=`CLUTCH TIME`,o=Jt.map(([e,t,n,r])=>Vt(e,`<b>`+n+`</b><span><strong>`+t+`</strong><small>`+r+`</small></span>`+At(`next`,20),`trial`)).join(``);break;case`help`:c=`操作指南`,s=`CONTROLS`,o=[[`开球前`,`先选战术类别，再看分支路线。↑ ↓ 换类别，数字 1–3 选具体战术，B 查看详图，G 切换跑位线，空格开球。`],[`手机转向`,`拖动左下摇杆控制跑动，或点「倾斜转向」后左右倾斜手机。向前压低手机顶边即可冲跑。触摸摇杆会优先接管，松开后恢复倾斜控制。`],[`手机传球`,`按住队友、背号或背号上方，金环蓄满自动出手。锁定后无需追着队友移动。提前松手或滑开可取消，越过蓝线后只能跑球。`],[`四分卫`,`WASD 移动。看球员头顶的 J、K、L、U、I 传球，也可按 1–5。越过蓝线后只能跑球。`],[`冲球与接球`,`接稳后自动接管。W 向前，A、D 横移，按住 Shift 加速，空格侧切。跑球战术会自动交递。`],[`传球落点`,`在战术训练中选择传球战术，开球前按 F 或点「落点」，可循环切换自动、高传、低传和领传。`],[`防守挑战`,`在主菜单按 D 开始。每轮最多四档，前两轮阻止对手拿到首攻，最后一轮阻止达阵。三轮守住两轮即获胜。`],[`防守`,`按 Q 或点「切人」接管最靠近球的队员，传球时优先切到落点附近。用方向键或摇杆移动，按空格或点「飞扑」扑倒持球人。`],[`争球`,`球在空中时按 Q 切到传球路线附近。看准金色提示按空格或点按键。正面抢到路线时双手抄截，够不到双手接球的位置时单手拍球。晚到就收步准备擒抱。`],[`抄截回攻`,`抄截后自动接管回攻者，跟随比分牌箭头推进。默认机位向下，场边机位向左。按住加速或侧切摆脱追兵。自己的传球被断后，可切人回追。`],[`比赛与回放`,`C 切机位，R 回放上一档，Esc 暂停。场边视角下，沿屏幕向右推进。`],[`改写这一档`,`回放里用方向键逐帧找时机，按 V 或点「接管此刻」重打。原比赛和原回放会保留。`],[`场边摄影`,`回放用 C 切换长焦、跟拍和比赛机位。球员页拖动环视，滚轮变焦。按 H 隐藏界面，轻点画面恢复。按 P 保存无界面照片。`],[`首版赛制`,`快速比赛共四节，每档间压缩计时。达阵含自动附加分共 7 分。四档未过黄线则交换球权。训练每档重置。`]].map(([e,t])=>`<div class="guide"><b>`+e+`</b><p>`+t+`</p></div>`).join(``)+f(`close`,`返回`,`back`);break;case`film`:c=`比赛回看`,s=`FILM ROOM`,o=i.length?i.map((e,t)=>Vt(`film`+t,`<b>`+e.stamp+`</b><span><strong>`+e.desc+`</strong><small>`+e.call+`　·　`+e.label+`</small></span>`+At(`play`,17),`trial`)).join(``):d(`打完第一档就能在这里回看。保留本次打开游戏后最近 12 档的完整跑位和球路。`)+f(`watch`,`进入观战`),r.length&&(o+=`<h3>最近成绩</h3>`+r.map(e=>`<div class="line"><span>`+e.name+`　`+e.team+`</span><b>`+e.result+`</b></div>`).join(``));break;case`pause`:c=`比赛暂停`,s=`TIMEOUT`,o=f(`close`,`继续比赛`)+(i.length?Zt(`film`,`比赛回看`,i.length+` 档`):``)+Zt(`camera`,`比赛视角`,Gt[t.camera])+Zt(`speed`,`比赛速度`,qt[t.speed])+Zt(`routes`,`赛前跑位线`,t.routes?`开启`:`关闭`)+Zt(`sound`,`现场声音`,t.audio?`开启`:`关闭`)+Zt(`help`,`操作指南`,`按键与规则`)+Zt(`restart`,`重新开始`,`本场`)+Zt(`home`,`回主菜单`,`退出`);break;case`brand`:c=`FERRUM 99`,s=`RIVAL SPORTS`,o=`<div class="signature">`+l(`stack`)+`</div>`+d(`Fe 是铁的元素符号。99 是从己方一码线到对面端区的距离。`)+`<div class="line">`+n.map((e,t)=>u(t)).join(``)+`</div>`+Zt(`art`,`下载矢量标志`,`SVG`,`save`)+(window.ferrumAsset?``:Zt(`kit`,`品牌与队徽`,`12 份矢量图`))+Zt(`credits`,`场馆与制作名单`,`署名与许可`)}return Xt(c,s,o,e)}var $t=[1,5,2,4,5,3,3,2,5,5,1,5],en=e=>e.pos?ze:Re,tn=e=>en(e).findIndex(t=>t.calls.includes(ot(e)));function nn(e,t){let n=e.hash,r=e.spot,i=t<15||t===19&&e.def===1||t===16&&e.def===5;if(i)return{x:r-3.65,z:n+(t<15?(t-12.5)*.76:t===16?-2.4:0),rush:i};let a=t<=18?t-14:t===19?5:e.def===5&&t===20?2:null;if(a&&(e.def===2||e.def===4||e.def===5||e.def===1&&t<=18)){let t=e.p[a];return{x:t.x+.9,z:t.z}}let o=e.def===3&&[15,18,20].includes(t),s=e.def===5?t===21:e.def===3?o:t>=20,c=e.def===3?Ve[3].lanes[t]:e.def===5&&t===21||t===19?0:t===20?-11:t===21?11:Xe[t][1]*.92;return{x:Math.min(108,r+(s?18:t===19?6:9)),z:Ue(n+c,-25,25),safety:s}}function rn(e,t){let n={...e};st(n,t);let r=e=>[60+(e.z-n.hash)*2.05,48-(e.x-n.spot)*(n.pos?1.98:1.32)],i=(e,t=!1)=>{if(e.length<2)return``;let[n,r]=e.at(-1),[i,a]=e.at(-2),o=Math.atan2(r-a,n-i)*180/Math.PI;return`<g stroke="`+(t?`#ffda91`:`#9fcae2`)+`" stroke-width="`+(t?2.8:1.55)+`"><polyline points="`+e.map(e=>e.join(`,`)).join(` `)+`"/><path transform="translate(`+n+` `+r+`) rotate(`+o+`)" d="m-3.7 -2.6 3.7 2.6 -3.7 2.6"/></g>`},a=n.p.slice(n.pos?11:0,n.pos?22:11),o=``;if(n.pos)for(let e of a){let t=nn(n,e.id),[a,s]=r(t);t.safety&&(o+=`<ellipse cx="`+a+`" cy="`+s+`" rx="16" ry="8" fill="#97d6ff20" stroke="#a1d6fb75"/>`),o+=i([r(e),[a,s]],t.rush)}else if(n.tracks.forEach((e,a)=>{e.length&&(o+=i([r(n.p[a+1]),...e.map(r)],a+1===$t[t]))}),t===11)for(let e of[9,10])o+=i([r(n.p[e]),[75,50],[88+(e-9)*5,44]]);return`<svg class="callArt" viewBox="0 0 120 64" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9H115M5 22H115M5 35H115M5 48H115" stroke="#c7d9e534"/>`+o+a.map(e=>{let[i,a]=r(e);return`<circle cx="`+i+`" cy="`+a+`" r="2.3" fill="`+(n.pos||e.id===$t[t]?`#ffda91`:`white`)+`" stroke="#0d1623" stroke-width=".8"/>`}).join(``)+`</svg>`}function an(e){let t=tn(e);return`<div class="families" role="group" aria-label="战术类别">`+en(e).map((e,n)=>`<button type="button" data-act="family`+n+`" aria-pressed="`+(n===t)+`"><span>`+e.name+`</span></button>`).join(``)+`</div>`}function on(e){let t=en(e)[tn(e)];return`<div class="concepts" role="group" aria-label="`+t.name+`">`+t.calls.map(t=>{let n=at(e)[t],r=ot(e)===t;return`<button type="button" data-act="select`+t+`" class="concept" aria-pressed="`+r+`" title="`+n.name+` · `+n.tip+`">`+rn(e,t)+`<span><small>`+n.code+`</small><b>`+n.name+`</b><em>`+n.tip+`</em></span>`+(r?At(`check`,14):``)+`</button>`}).join(``)+`</div>`}function sn(e){return`<div class="callGuide">`+an(e)+on(e)+`</div>`}function cn(e,t){return`<div id="before" class="callTray"><section class="playbook"><div class="callTop">`+Vt(`book`,At(`board`,17)+`<span>战术册</span>`,`openBook`,`战术详解 B`)+an(e)+`<div class="flip">`+Ht(`prev`,`left`,`上一战术`)+Ht(`next`,`right`,`下一战术`)+`</div></div>`+on(e)+`</section><div class="snapgroup">`+(e.mode===`practice`&&!e.call.run?Vt(`placement`,`<kbd>F</kbd><span>落点</span>`+{auto:`自动`,high:`高传`,low:`低传`,lead:`领传`}[e.placement],`aimSlot`,`切换传球落点 F`):``)+(e.pos?``:`<div id="steering"></div>`)+(t?Ht(`replay`,`rewind`,`上档回放`):``)+Vt(`snap`,`<kbd>空格</kbd>`+(e.pos?`防守`:`开球`)+At(`next`),`primary snap`)+`</div></div>`}var ln=Math.PI/180,un=2.5*ln,dn=18*ln,fn=45,pn=3500;function mn(e,t,n){let r=e*ln,i=t*ln,a=Math.cos(r)*Math.sin(i),o=Math.sin(r),s=Math.cos(r)*Math.cos(i);return n===1?{x:o,y:-a,z:s}:n===2?{x:-a,y:-o,z:s}:n===3?{x:-o,y:a,z:s}:{x:a,y:o,z:s}}function hn({x:e,y:t,z:n},r){let i=Math.hypot(r.y,r.z),a,o;if(i>.1)a=e*i-r.x*(t*r.y+n*r.z)/i,o=(t*r.z-n*r.y)/i;else{let i=Math.hypot(r.x,r.z);a=(e*r.z-n*r.x)/i,o=t*i-r.y*(e*r.x+n*r.z)/i}let s=Math.hypot(a,o),c=Math.atan2(s,e*r.x+t*r.y+n*r.z);if(c<=un||s<1e-7)return{x:0,y:0};let l=Math.min(1,(c-un)/(dn-un));return{x:l*a/s,y:l*o/s}}function gn(e,t=globalThis.window){let n=t?.screen?.orientation,r=t?.document,i=`off`,a=0,o,s,c,l,u,d=0,f=0,p={x:d,y:f};function m(t){return i!==t&&(i=t,e?.(t)),i}function h(){let e=Number.isFinite(n?.angle)?n.angle:t.orientation||0;return(Math.round(e/90)%4+4)%4}function g(){d=f=0,p={x:d,y:f},l=c=null,o!==void 0&&t.clearTimeout(o),o=void 0}function _(e){return a++,g(),t?.removeEventListener(`deviceorientation`,C),t?.removeEventListener(`orientationchange`,y),n?.removeEventListener?.(`change`,y),r?.removeEventListener(`visibilitychange`,b),m(e)}function v(){g(),s=h(),r?.hidden||(o=t.setTimeout(()=>_(`unavailable`),pn)),m(`waiting`)}function y(){s!==h()&&v()}function b(){t.removeEventListener(`deviceorientation`,C),r?.hidden||t.addEventListener(`deviceorientation`,C),v()}function x(){let e=t.performance.now(),n=1-Math.exp(-Math.max(0,e-u)/fn);d+=(p.x-d)*n,f+=(p.y-f)*n,u=e,!p.x&&!p.y&&Math.hypot(d,f)<.005&&(d=f=0)}function S(){return i!==`ready`||(y(),!c)?!1:(l=c,d=f=0,p={x:d,y:f},u=t.performance.now(),!0)}function C({beta:e,gamma:n}){y(),!Number.isFinite(e)||!Number.isFinite(n)?i===`ready`&&v():(c=mn(e,n,s),l?(x(),p=hn(c,l)):(t.clearTimeout(o),o=void 0,l=c,u=t.performance.now(),m(`ready`)))}async function w(){if(i===`asking`||i===`waiting`||i===`ready`)return i;let e=t?.DeviceOrientationEvent;if(!t||t.isSecureContext===!1||!e&&!(`ondeviceorientation`in t))return m(`unavailable`);let o=++a;if(typeof e?.requestPermission==`function`){m(`asking`);let t;try{t=await e.requestPermission()}catch(e){return o===a?_(e?.name===`NotSupportedError`?`unavailable`:`denied`):i}if(o!==a)return i;if(t!==`granted`)return _(`denied`)}return t.addEventListener(`orientationchange`,y),n?.addEventListener?.(`change`,y),r?.addEventListener(`visibilitychange`,b),b(),i}return{enable:w,disable:()=>_(`off`),calibrate:S,read(){return i===`ready`&&(y(),l&&x()),{x:d,y:f}},get status(){return i}}}function _n(e,t,n){return n===2?{x:e,z:t}:{x:-t,z:e}}function vn(e,t,n,r){if(e.phase!==`live`||e.watch||De(e)||e.air||e.contact||e.controlled!==e.carrier||e.carrier===0&&e.call.run)return null;let{x:i,z:a}=_n(n.x,n.y,t),o=Math.min(1,Math.hypot(i,a)),s=e.carrier===0&&!e.crossed,c=e.returning?-1:1;if(o<.04)return!r&&!(e.carrier===0&&e.crossed)?null:s?{x:0,z:0,pace:0}:{x:c,z:0};if(s)return{x:i,z:a,pace:.12+.88*Math.sqrt(o)};let l=c*(1-o)+i;return{x:l,z:a,pace:Math.min(1,Math.hypot(l,a)/.55)}}var yn=e=>window.ferrumAsset?.(e)??`./`+e,bn,xn,Sn,Cn,wn,Tn=!1,En=!0;function Dn(e){if(En=e,!e)Sn&&(Sn.gain.value=0);else{if(!bn&&window.AudioContext){bn=new AudioContext,Sn=bn.createGain(),Sn.connect(bn.destination),xn=bn.createBuffer(1,bn.sampleRate*.5,bn.sampleRate);for(let e=xn.getChannelData(0),t=0;t<e.length;t++)e[t]=Math.random()*2-1;Cn=bn.createGain(),Cn.connect(Sn),[`stands.wav`,`goal.m4a`].forEach(async(e,t)=>{try{let n=await bn.decodeAudioData(await(await fetch(yn(`venue/`+e))).arrayBuffer());if(t)wn=n;else{let e=bn.createBufferSource();e.buffer=n,e.loop=!0,e.connect(Cn),e.start(),On(Tn)}}catch{}})}bn&&(Sn.gain.value=.62,bn.resume().catch(()=>{}))}}function On(e){Tn=e,Cn&&Cn.gain.setTargetAtTime(e?.56:.14,bn.currentTime,.25)}function kn(e){if(!En||!bn)return;let t=bn.currentTime;if(e===`score`&&wn){let e=bn.createBufferSource();e.buffer=wn,e.connect(Sn),e.start()}let n=[`hit`,`snap`,`catch`,`kick`].includes(e),r=e===`end`,i=r?.18:n?.145:.06,a=bn.createGain();a.gain.setValueAtTime(n?.6:r?.06:.055,t),a.gain.exponentialRampToValueAtTime(1e-4,t+i),a.connect(Sn);let o;if(n){o=bn.createBufferSource(),o.buffer=xn;let t=bn.createBiquadFilter();t.type=`lowpass`,t.frequency.value=e===`hit`?460:1300,o.connect(t),t.connect(a)}else{o=bn.createOscillator(),o.type=r?`sine`:`triangle`;let n=r?2300:e===`pick`?690:460;o.frequency.value=n,o.frequency.exponentialRampToValueAtTime(r?1930:135,t+i),o.connect(a)}o.start(t),o.stop(t+i)}var An=`attached`,jn=1e3,Mn=1001,Nn=1002,Pn=1003,Fn=1004,In=1005,Ln=1006,Rn=1007,zn=1008,Bn=1009,Vn=1010,Hn=1011,Un=1012,Wn=1013,Gn=1014,Kn=1015,qn=1016,Jn=1017,Yn=1018,Xn=1020,Zn=35902,Qn=35899,$n=1021,er=1022,tr=1023,nr=1026,rr=1027,ir=1028,ar=1029,or=1030,sr=1031,cr=1033,lr=33776,ur=33777,dr=33778,fr=33779,pr=35840,mr=35841,hr=35842,gr=35843,_r=36196,vr=37492,yr=37496,br=37488,xr=37489,Sr=37490,Cr=37491,wr=37808,Tr=37809,Er=37810,Dr=37811,Or=37812,kr=37813,Ar=37814,jr=37815,Mr=37816,Nr=37817,Pr=37818,Fr=37819,Ir=37820,Lr=37821,Rr=36492,zr=36494,Br=36495,Vr=36283,Hr=36284,Ur=36285,Wr=36286,Gr=2300,Kr=2301,qr=2302,Jr=2303,Yr=2400,Xr=2401,Zr=2402,Qr=2500,$r=3200,ei=`srgb`,ti=`srgb-linear`,ni=`linear`,ri=`srgb`,ii=7680,ai=35044,oi=35048,si=2e3;function ci(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function li(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ui(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function di(){let e=ui(`canvas`);return e.style.display=`block`,e}var fi={};function pi(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function mi(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=mi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=mi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function hi(...e){let t=e.join(` `);t in fi||(fi[t]=!0,W(...e))}function gi(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var _i={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},yi=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),bi=1234567,xi=Math.PI/180,Si=180/Math.PI;function Ci(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(yi[e&255]+yi[e>>8&255]+yi[e>>16&255]+yi[e>>24&255]+`-`+yi[t&255]+yi[t>>8&255]+`-`+yi[t>>16&15|64]+yi[t>>24&255]+`-`+yi[n&63|128]+yi[n>>8&255]+`-`+yi[n>>16&255]+yi[n>>24&255]+yi[r&255]+yi[r>>8&255]+yi[r>>16&255]+yi[r>>24&255]).toLowerCase()}function wi(e,t,n){return Math.max(t,Math.min(n,e))}function Ti(e,t){return(e%t+t)%t}function Ei(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Di(e,t,n){return e===t?0:(n-e)/(t-e)}function Oi(e,t,n){return(1-n)*e+n*t}function ki(e,t,n,r){return Oi(e,t,1-Math.exp(-n*r))}function Ai(e,t=1){return t-Math.abs(Ti(e,t*2)-t)}function ji(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Mi(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Ni(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Pi(e,t){return e+Math.random()*(t-e)}function Fi(e){return e*(.5-Math.random())}function Ii(e){e!==void 0&&(bi=e);let t=bi+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Li(e){return e*xi}function Ri(e){return e*Si}function zi(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Bi(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Vi(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Hi(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:W(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ui(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wi(e,t){if(t.constructor===Float32Array)return e;let n=Ui(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Gi(e,t){if(t.constructor===Float32Array)return e;let n=Ui(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Ki={DEG2RAD:xi,RAD2DEG:Si,generateUUID:Ci,clamp:wi,euclideanModulo:Ti,mapLinear:Ei,inverseLerp:Di,lerp:Oi,damp:ki,pingpong:Ai,smoothstep:ji,smootherstep:Mi,randInt:Ni,randFloat:Pi,randFloatSpread:Fi,seededRandom:Ii,degToRad:Li,radToDeg:Ri,isPowerOfTwo:zi,ceilPowerOfTwo:Bi,floorPowerOfTwo:Vi,setQuaternionFromProperEuler:Hi,normalize:Gi,denormalize:Wi},K=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wi(this.x,e.x,t.x),this.y=wi(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wi(this.x,e,t),this.y=wi(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wi(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wi(this.x,e.x,t.x),this.y=wi(this.y,e.y,t.y),this.z=wi(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wi(this.x,e,t),this.y=wi(this.y,e,t),this.z=wi(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ji.copy(this).projectOnVector(e),this.sub(Ji)}reflect(e){return this.sub(Ji.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ji=new q,Yi=new qi,Xi=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return hi(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Zi.makeScale(e,t)),this}rotate(e){return hi(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Zi.makeRotation(-e)),this}translate(e,t){return hi(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Zi.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zi=new Xi,Qi=new Xi().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$i=new Xi().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ea(){let e={enabled:!0,workingColorSpace:ti,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=na(e.r),e.g=na(e.g),e.b=na(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ra(e.r),e.g=ra(e.g),e.b=ra(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ni:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ti]:{primaries:t,whitePoint:r,transfer:ni,toXYZ:Qi,fromXYZ:$i,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:t,whitePoint:r,transfer:ri,toXYZ:Qi,fromXYZ:$i,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),e}var ta=ea();function na(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ra(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ia,aa=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ia===void 0&&(ia=ui(`canvas`)),ia.width=e.width,ia.height=e.height;let t=ia.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ia}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ui(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=na(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(na(t[e]/255)*255):t[e]=na(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},oa=0,sa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oa++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ca(r[t].image)):e.push(ca(r[t]))}else e=ca(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ca(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?aa.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var la=0,ua=new q,da=class e extends vi{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Mn,i=Mn,a=Ln,o=zn,s=tr,c=Bn,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:la++}),this.uuid=Ci(),this.name=``,this.source=new sa(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xi,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ua).x}get height(){return this.source.getSize(ua).y}get depth(){return this.source.getSize(ua).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jn:e.x-=Math.floor(e.x);break;case Mn:e.x=e.x<0?0:1;break;case Nn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case jn:e.y-=Math.floor(e.y);break;case Mn:e.y=e.y<0?0:1;break;case Nn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};da.DEFAULT_IMAGE=null,da.DEFAULT_MAPPING=300,da.DEFAULT_ANISOTROPY=1;var fa=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wi(this.x,e.x,t.x),this.y=wi(this.y,e.y,t.y),this.z=wi(this.z,e.z,t.z),this.w=wi(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wi(this.x,e,t),this.y=wi(this.y,e,t),this.z=wi(this.z,e,t),this.w=wi(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pa=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new fa(0,0,e,t),this.scissorTest=!1,this.viewport=new fa(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new da({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new sa(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ma=class extends pa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ha=class extends da{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ga=class extends da{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},_a=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/va.setFromMatrixColumn(e,0).length(),i=1/va.setFromMatrixColumn(e,1).length(),a=1/va.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ba,e,xa)}lookAt(e,t,n){let r=this.elements;return wa.subVectors(e,t),wa.lengthSq()===0&&(wa.z=1),wa.normalize(),Sa.crossVectors(n,wa),Sa.lengthSq()===0&&(Math.abs(n.z)===1?wa.x+=1e-4:wa.z+=1e-4,wa.normalize(),Sa.crossVectors(n,wa)),Sa.normalize(),Ca.crossVectors(wa,Sa),r[0]=Sa.x,r[4]=Ca.x,r[8]=wa.x,r[1]=Sa.y,r[5]=Ca.y,r[9]=wa.y,r[2]=Sa.z,r[6]=Ca.z,r[10]=wa.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=va.set(r[0],r[1],r[2]).length(),o=va.set(r[4],r[5],r[6]).length(),s=va.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ya.copy(this);let c=1/a,l=1/o,u=1/s;return ya.elements[0]*=c,ya.elements[1]*=c,ya.elements[2]*=c,ya.elements[4]*=l,ya.elements[5]*=l,ya.elements[6]*=l,ya.elements[8]*=u,ya.elements[9]*=u,ya.elements[10]*=u,t.setFromRotationMatrix(ya),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=si,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=si,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},va=new q,ya=new _a,ba=new q(0,0,0),xa=new q(1,1,1),Sa=new q,Ca=new q,wa=new q,Ta=new _a,Ea=new qi,Da=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(wi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-wi(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(wi(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-wi(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(wi(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-wi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ta.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ta,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ea.setFromEuler(this),this.setFromQuaternion(Ea,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Da.DEFAULT_ORDER=`XYZ`;var Oa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ka=0,Aa=new q,ja=new qi,Ma=new _a,Na=new q,Pa=new q,Fa=new q,Ia=new qi,La=new q(1,0,0),Ra=new q(0,1,0),za=new q(0,0,1),Ba={type:`added`},Va={type:`removed`},Ha={type:`childadded`,child:null},Ua={type:`childremoved`,child:null},Wa=class e extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ka++}),this.uuid=Ci(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new Da,r=new qi,i=new q(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _a},normalMatrix:{value:new Xi}}),this.matrix=new _a,this.matrixWorld=new _a,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ja.setFromAxisAngle(e,t),this.quaternion.multiply(ja),this}rotateOnWorldAxis(e,t){return ja.setFromAxisAngle(e,t),this.quaternion.premultiply(ja),this}rotateX(e){return this.rotateOnAxis(La,e)}rotateY(e){return this.rotateOnAxis(Ra,e)}rotateZ(e){return this.rotateOnAxis(za,e)}translateOnAxis(e,t){return Aa.copy(e).applyQuaternion(this.quaternion),this.position.add(Aa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(La,e)}translateY(e){return this.translateOnAxis(Ra,e)}translateZ(e){return this.translateOnAxis(za,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ma.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Na.copy(e):Na.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ma.lookAt(Pa,Na,this.up):Ma.lookAt(Na,Pa,this.up),this.quaternion.setFromRotationMatrix(Ma),r&&(Ma.extractRotation(r.matrixWorld),ja.setFromRotationMatrix(Ma),this.quaternion.premultiply(ja.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(G(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ba),Ha.child=e,this.dispatchEvent(Ha),Ha.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Va),Ua.child=e,this.dispatchEvent(Ua),Ua.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ma.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ma.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ma),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ba),Ha.child=e,this.dispatchEvent(Ha),Ha.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,e,Fa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,Ia,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Wa.DEFAULT_UP=new q(0,1,0),Wa.DEFAULT_MATRIX_AUTO_UPDATE=!0,Wa.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ga=class extends Wa{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ka={type:`move`},qa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ga,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ga,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ga,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ka)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ga;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ja={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ya={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function Za(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ta.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ta.workingColorSpace){return this.r=e,this.g=t,this.b=n,ta.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ta.workingColorSpace){if(e=Ti(e,1),t=wi(t,0,1),n=wi(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Za(i,r,e+1/3),this.g=Za(i,r,e),this.b=Za(i,r,e-1/3)}return ta.colorSpaceToWorking(this,r),this}setStyle(e,t=ei){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ei){let n=Ja[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}copyLinearToSRGB(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return ta.workingToColorSpace(Qa.copy(this),e),Math.round(wi(Qa.r*255,0,255))*65536+Math.round(wi(Qa.g*255,0,255))*256+Math.round(wi(Qa.b*255,0,255))}getHexString(e=ei){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ta.workingColorSpace){ta.workingToColorSpace(Qa.copy(this),t);let n=Qa.r,r=Qa.g,i=Qa.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ta.workingColorSpace){return ta.workingToColorSpace(Qa.copy(this),t),e.r=Qa.r,e.g=Qa.g,e.b=Qa.b,e}getStyle(e=ei){ta.workingToColorSpace(Qa.copy(this),e);let t=Qa.r,n=Qa.g,r=Qa.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ya),this.setHSL(Ya.h+e,Ya.s+t,Ya.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ya),e.getHSL(Xa);let n=Oi(Ya.h,Xa.h,t),r=Oi(Ya.s,Xa.s,t),i=Oi(Ya.l,Xa.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qa=new J;J.NAMES=Ja;var $a=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new J(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},eo=class extends Wa{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Da,this.environmentIntensity=1,this.environmentRotation=new Da,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},to=new q,no=new q,ro=new q,io=new q,ao=new q,oo=new q,so=new q,co=new q,lo=new q,uo=new q,fo=new fa,po=new fa,mo=new fa,ho=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),to.subVectors(e,t),r.cross(to);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){to.subVectors(r,t),no.subVectors(n,t),ro.subVectors(e,t);let a=to.dot(to),o=to.dot(no),s=to.dot(ro),c=no.dot(no),l=no.dot(ro),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,io)!==null&&io.x>=0&&io.y>=0&&io.x+io.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,io)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,io.x),s.addScaledVector(a,io.y),s.addScaledVector(o,io.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(e,t),po.fromBufferAttribute(e,n),mo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fo,i.x),a.addScaledVector(po,i.y),a.addScaledVector(mo,i.z),a}static isFrontFacing(e,t,n,r){return to.subVectors(n,t),no.subVectors(e,t),to.cross(no).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return to.subVectors(this.c,this.b),no.subVectors(this.a,this.b),to.cross(no).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ao.subVectors(r,n),oo.subVectors(i,n),co.subVectors(e,n);let s=ao.dot(co),c=oo.dot(co);if(s<=0&&c<=0)return t.copy(n);lo.subVectors(e,r);let l=ao.dot(lo),u=oo.dot(lo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ao,a);uo.subVectors(e,i);let f=ao.dot(uo),p=oo.dot(uo);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(oo,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return so.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(so,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ao,a).addScaledVector(oo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},go=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,vo):vo.fromBufferAttribute(r,t),vo.applyMatrix4(e.matrixWorld),this.expandByPoint(vo);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vo),vo.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Eo),Do.subVectors(this.max,Eo),bo.subVectors(e.a,Eo),xo.subVectors(e.b,Eo),So.subVectors(e.c,Eo),Co.subVectors(xo,bo),wo.subVectors(So,xo),To.subVectors(bo,So);let t=[0,-Co.z,Co.y,0,-wo.z,wo.y,0,-To.z,To.y,Co.z,0,-Co.x,wo.z,0,-wo.x,To.z,0,-To.x,-Co.y,Co.x,0,-wo.y,wo.x,0,-To.y,To.x,0];return!Ao(t,bo,xo,So,Do)||(t=[1,0,0,0,1,0,0,0,1],!Ao(t,bo,xo,So,Do))?!1:(Oo.crossVectors(Co,wo),t=[Oo.x,Oo.y,Oo.z],Ao(t,bo,xo,So,Do))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(_o[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_o[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_o[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_o[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_o[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_o[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_o[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_o[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_o)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_o=[new q,new q,new q,new q,new q,new q,new q,new q],vo=new q,yo=new go,bo=new q,xo=new q,So=new q,Co=new q,wo=new q,To=new q,Eo=new q,Do=new q,Oo=new q,ko=new q;function Ao(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ko.fromArray(e,a);let o=i.x*Math.abs(ko.x)+i.y*Math.abs(ko.y)+i.z*Math.abs(ko.z),s=t.dot(ko),c=n.dot(ko),l=r.dot(ko);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var jo=new q,Mo=new K,No=0,Po=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:No++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ai,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e===void 0?void 0:Ui(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mo.fromBufferAttribute(this,t),Mo.applyMatrix3(e),this.setXY(t,Mo.x,Mo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jo.fromBufferAttribute(this,t),jo.applyMatrix3(e),this.setXYZ(t,jo.x,jo.y,jo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jo.fromBufferAttribute(this,t),jo.applyMatrix4(e),this.setXYZ(t,jo.x,jo.y,jo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jo.fromBufferAttribute(this,t),jo.applyNormalMatrix(e),this.setXYZ(t,jo.x,jo.y,jo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jo.fromBufferAttribute(this,t),jo.transformDirection(e),this.setXYZ(t,jo.x,jo.y,jo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Wi(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Gi(e,this.array):Math.round(e*t)}},Fo=class extends Po{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Io=class extends Po{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Y=class extends Po{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lo=new go,Ro=new q,zo=new q,Bo=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Lo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ro.subVectors(e,this.center);let t=Ro.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ro,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ro.copy(e.center).add(zo)),this.expandByPoint(Ro.copy(e.center).sub(zo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vo=0,Ho=new _a,Uo=new Wa,Wo=new q,Go=new go,Ko=new go,qo=new q,Jo=class e extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vo++}),this.uuid=Ci(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ci(e)?Io:Fo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Xi().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ho.makeRotationFromQuaternion(e),this.applyMatrix4(Ho),this}rotateX(e){return Ho.makeRotationX(e),this.applyMatrix4(Ho),this}rotateY(e){return Ho.makeRotationY(e),this.applyMatrix4(Ho),this}rotateZ(e){return Ho.makeRotationZ(e),this.applyMatrix4(Ho),this}translate(e,t,n){return Ho.makeTranslation(e,t,n),this.applyMatrix4(Ho),this}scale(e,t,n){return Ho.makeScale(e,t,n),this.applyMatrix4(Ho),this}lookAt(e){return Uo.lookAt(e),Uo.updateMatrix(),this.applyMatrix4(Uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wo).negate(),this.translate(Wo.x,Wo.y,Wo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Y(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new go);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Go.setFromBufferAttribute(n),this.morphTargetsRelative?(qo.addVectors(this.boundingBox.min,Go.min),this.boundingBox.expandByPoint(qo),qo.addVectors(this.boundingBox.max,Go.max),this.boundingBox.expandByPoint(qo)):(this.boundingBox.expandByPoint(Go.min),this.boundingBox.expandByPoint(Go.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(Go.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ko.setFromBufferAttribute(n),this.morphTargetsRelative?(qo.addVectors(Go.min,Ko.min),Go.expandByPoint(qo),qo.addVectors(Go.max,Ko.max),Go.expandByPoint(qo)):(Go.expandByPoint(Ko.min),Go.expandByPoint(Ko.max))}Go.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)qo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(qo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)qo.fromBufferAttribute(a,t),o&&(Wo.fromBufferAttribute(e,t),qo.add(Wo)),r=Math.max(r,n.distanceToSquared(qo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Po(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new K,p=new K,m=new K,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Po(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qo.fromBufferAttribute(e,t),qo.normalize(),e.setXYZ(t,qo.x,qo.y,qo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Po(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Yo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ai,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Xo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Xo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Xo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Ci()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Zo=new q,Qo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Ui(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zo.fromBufferAttribute(this,t),Zo.applyMatrix4(e),this.setXYZ(t,Zo.x,Zo.y,Zo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zo.fromBufferAttribute(this,t),Zo.applyNormalMatrix(e),this.setXYZ(t,Zo.x,Zo.y,Zo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zo.fromBufferAttribute(this,t),Zo.transformDirection(e),this.setXYZ(t,Zo.x,Zo.y,Zo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){pi(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Po(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){pi(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Wi(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Gi(e,this.data.array):Math.round(e*t)}},$o=new q,es=new q,ts=new Xi,ns=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=$o.subVectors(n,t).cross(es.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta($o),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ts.getNormalMatrix(e),r=this.coplanarPoint($o).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rs=0,is=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rs++}),this.uuid=Ci(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ii,this.stencilZFail=ii,this.stencilZPass=ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ns().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},as=class extends is{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},os,ss=new q,cs=new q,ls=new q,us=new K,ds=new K,fs=new _a,ps=new q,ms=new q,hs=new q,gs=new K,_s=new K,vs=new K,ys=class extends Wa{constructor(e=new as){if(super(),this.isSprite=!0,this.type=`Sprite`,os===void 0){os=new Jo;let e=new Yo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);os.setIndex([0,1,2,0,2,3]),os.setAttribute(`position`,new Qo(e,3,0,!1)),os.setAttribute(`uv`,new Qo(e,2,3,!1))}this.geometry=os,this.material=e,this.center=new K(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&G(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),cs.setFromMatrixScale(this.matrixWorld),fs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-ls.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;bs(ps.set(-.5,-.5,0),ls,a,cs,r,i),bs(ms.set(.5,-.5,0),ls,a,cs,r,i),bs(hs.set(.5,.5,0),ls,a,cs,r,i),gs.set(0,0),_s.set(1,0),vs.set(1,1);let o=e.ray.intersectTriangle(ps,ms,hs,!1,ss);if(o===null&&(bs(ms.set(-.5,.5,0),ls,a,cs,r,i),_s.set(0,1),o=e.ray.intersectTriangle(ps,hs,ms,!1,ss),o===null))return;let s=e.ray.origin.distanceTo(ss);s<e.near||s>e.far||t.push({distance:s,point:ss.clone(),uv:ho.getInterpolation(ss,ps,ms,hs,gs,_s,vs,new K),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function bs(e,t,n,r,i,a){us.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ds.copy(us):(ds.x=a*us.x-i*us.y,ds.y=i*us.x+a*us.y),e.copy(t),e.x+=ds.x,e.y+=ds.y,e.applyMatrix4(fs)}var xs=new q,Ss=new q,Cs=new q,ws=new q,Ts=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xs.copy(this.origin).addScaledVector(this.direction,t),xs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ss.copy(e).add(t).multiplyScalar(.5),Cs.copy(t).sub(e).normalize(),ws.copy(this.origin).sub(Ss);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Cs),o=ws.dot(this.direction),s=-ws.dot(Cs),c=ws.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ss).addScaledVector(Cs,d),f}intersectSphere(e,t){if(e.radius<0)return null;xs.subVectors(e.center,this.origin);let n=xs.dot(this.direction),r=xs.dot(xs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,ee=O-P*A,te=k-F*A,ne=j-P*N,re=M-F*N,ie=ne*te-re*ee,ae=L*re-R*ne,oe=ee*R-te*L;if(r){if(ie<0||ae<0||oe<0)return null}else if((ie<0||ae<0||oe<0)&&(ie>0||ae>0||oe>0))return null;let se=ie+ae+oe;if(se===0)return null;let ce=I*(ie*D+ae*A+oe*N);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Es=class extends is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Da,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ds=new _a,Os=new Ts,ks=new Bo,As=new q,js=new q,Ms=new q,Ns=new q,Ps=new q,Fs=new q,Is=new q,Ls=new q,Rs=class extends Wa{constructor(e=new Jo,t=new Es){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Fs.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ps.fromBufferAttribute(s,e),a?Fs.addScaledVector(Ps,r):Fs.addScaledVector(Ps.sub(t),r))}t.add(Fs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(i),Os.copy(e.ray).recast(e.near),ks.containsPoint(Os.origin)===!1&&(Os.intersectSphere(ks,As)===null||Os.origin.distanceToSquared(As)>(e.far-e.near)**2)||(Ds.copy(i).invert(),Os.copy(e.ray).applyMatrix4(Ds),(n.boundingBox===null||Os.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Bs(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Bs(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Bs(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Bs(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function zs(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ls.copy(s),Ls.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ls);return l<n.near||l>n.far?null:{distance:l,point:Ls.clone(),object:e}}function Bs(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,js),e.getVertexPosition(c,Ms),e.getVertexPosition(l,Ns);let u=zs(e,t,n,r,js,Ms,Ns,Is);if(u){let e=new q;ho.getBarycoord(Is,js,Ms,Ns,e),i&&(u.uv=ho.getInterpolatedAttribute(i,s,c,l,e,new K)),a&&(u.uv1=ho.getInterpolatedAttribute(a,s,c,l,e,new K)),o&&(u.normal=ho.getInterpolatedAttribute(o,s,c,l,e,new q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new q,materialIndex:0};ho.getNormal(js,Ms,Ns,t.normal),u.face=t,u.barycoord=e}return u}var Vs=new fa,Hs=new fa,Us=new fa,Ws=new fa,Gs=new _a,Ks=new q,qs=new Bo,Js=new _a,Ys=new Ts,Xs=class extends Rs{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=An,this.bindMatrix=new _a,this.bindMatrixInverse=new _a,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new go),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ks),this.boundingBox.expandByPoint(Ks)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ks),this.boundingSphere.expandByPoint(Ks)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qs.copy(this.boundingSphere),qs.applyMatrix4(r),e.ray.intersectsSphere(qs)!==!1&&(Js.copy(r).invert(),Ys.copy(e.ray).applyMatrix4(Js),(this.boundingBox===null||Ys.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Ys)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new fa,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():W(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Hs.fromBufferAttribute(r.attributes.skinIndex,e),Us.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Vs.copy(t),t.set(0,0,0,0)):(Vs.set(t.x,t.y,t.z,1),t.set(0,0,0)),Vs.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Us.getComponent(e);if(r!==0){let i=Hs.getComponent(e);Gs.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Ws.copy(Vs).applyMatrix4(Gs),r)}}return t.isVector4&&(t.w=Vs.w),t.applyMatrix4(this.bindMatrixInverse)}},Zs=class extends Wa{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Qs=class extends da{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Pn,l=Pn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$s=new _a,ec=new _a,tc=class e{constructor(e=[],t=[]){this.uuid=Ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){W(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new _a)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new _a;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ec;$s.multiplyMatrices(i,t[r]),$s.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qs(t,e,e,tr,Kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(W(`Skeleton: No bone found with UUID:`,r),i=new Zs),this.bones.push(i),this.boneInverses.push(new _a().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},nc=class extends Po{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rc=new _a,ic=new _a,ac=[],oc=new go,sc=new _a,cc=new Rs,lc=new Bo,uc=class extends Rs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,sc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new go),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rc),oc.copy(e.boundingBox).applyMatrix4(rc),this.boundingBox.union(oc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rc),lc.copy(e.boundingSphere).applyMatrix4(rc),this.boundingSphere.union(lc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(cc.geometry=this.geometry,cc.material=this.material,cc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lc.copy(this.boundingSphere),lc.applyMatrix4(n),e.ray.intersectsSphere(lc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,rc),ic.multiplyMatrices(n,rc),cc.matrixWorld=ic,cc.raycast(e,ac);for(let e=0,n=ac.length;e<n;e++){let n=ac[e];n.instanceId=i,n.object=this,t.push(n)}ac.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new nc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(r*this.count),r,this.count,ir,Kn));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},dc=new Bo,fc=new K(.5,.5),pc=new q,mc=class{constructor(e=new ns,t=new ns,n=new ns,r=new ns,i=new ns,a=new ns){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dc)}intersectsSprite(e){return dc.center.set(0,0,0),dc.radius=.7071067811865476+fc.distanceTo(e.center),dc.applyMatrix4(e.matrixWorld),this.intersectsSphere(dc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(pc.x=r.normal.x>0?e.max.x:e.min.x,pc.y=r.normal.y>0?e.max.y:e.min.y,pc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(pc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hc=new _a,gc=class e{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];hc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new mc),n[e].setFromProjectionMatrix(hc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new mc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},_c=class extends is{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vc=new q,yc=new q,bc=new _a,xc=new Ts,Sc=new Bo,Cc=new q,wc=new q,Tc=class extends Wa{constructor(e=new Jo,t=new _c){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)vc.fromBufferAttribute(t,e-1),yc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=vc.distanceTo(yc);e.setAttribute(`lineDistance`,new Y(n,1))}else W(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(r),Sc.radius+=i,e.ray.intersectsSphere(Sc)===!1)return;bc.copy(r).invert(),xc.copy(e.ray).applyMatrix4(bc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Ec(this,e,xc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Ec(this,e,xc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Ec(this,e,xc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Ec(this,e,xc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ec(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(vc.fromBufferAttribute(s,i),yc.fromBufferAttribute(s,a),n.distanceSqToSegment(vc,yc,Cc,wc)>r)return;Cc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Cc);if(!(c<t.near||c>t.far))return{distance:c,point:wc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Dc=new q,Oc=new q,kc=class extends Tc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Dc.fromBufferAttribute(t,e),Oc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Dc.distanceTo(Oc);e.setAttribute(`lineDistance`,new Y(n,1))}else W(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Ac=class extends Tc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},jc=class extends is{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mc=new _a,Nc=new Ts,Pc=new Bo,Fc=new q,Ic=class extends Wa{constructor(e=new Jo,t=new jc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pc.copy(n.boundingSphere),Pc.applyMatrix4(r),Pc.radius+=i,e.ray.intersectsSphere(Pc)===!1)return;Mc.copy(r).invert(),Nc.copy(e.ray).applyMatrix4(Mc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Fc.fromBufferAttribute(l,n),Lc(Fc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Fc.fromBufferAttribute(l,a),Lc(Fc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Lc(e,t,n,r,i,a,o){let s=Nc.distanceSqToPoint(e);if(s<n){let n=new q;Nc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Rc=class extends da{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zc=class extends da{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bc=class extends da{constructor(e,t,n=Gn,r,i,a,o=Pn,s=Pn,c,l=nr,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vc=class extends Bc{constructor(e,t=Gn,n=301,r,i,a=Pn,o=Pn,s,c=nr){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Hc=class extends da{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Uc=class e extends Jo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Y(c,3)),this.setAttribute(`normal`,new Y(l,3)),this.setAttribute(`uv`,new Y(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wc=class e extends Jo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Y(u,3)),this.setAttribute(`normal`,new Y(d,3)),this.setAttribute(`uv`,new Y(f,2));function _(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gc=class e extends Wc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){W(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new K:new q);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,r=[],i=[],a=[],o=new q,s=new _a;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new q)}i[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(wi(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(wi(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},qc=class extends Kc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new K){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jc=class extends qc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Yc(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Xc=new q,Zc=new q,Qc=new Yc,$c=new Yc,el=new Yc,tl=class extends Kc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new q){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Zc.subVectors(r[0],r[1]).add(r[0]),c=Zc);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Xc.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Xc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Qc.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),$c.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),el.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Qc.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),$c.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),el.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Qc.calc(s),$c.calc(s),el.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function rl(e,t){let n=1-e;return n*n*t}function il(e,t){return 2*(1-e)*e*t}function al(e,t){return e*e*t}function ol(e,t,n,r){return rl(e,t)+il(e,n)+al(e,r)}function sl(e,t){let n=1-e;return n*n*n*t}function cl(e,t){let n=1-e;return 3*n*n*e*t}function ll(e,t){return 3*(1-e)*e*e*t}function ul(e,t){return e*e*e*t}function dl(e,t,n,r,i){return sl(e,t)+cl(e,n)+ll(e,r)+ul(e,i)}var fl=class extends Kc{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(dl(e,r.x,i.x,a.x,o.x),dl(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends Kc{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(dl(e,r.x,i.x,a.x,o.x),dl(e,r.y,i.y,a.y,o.y),dl(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ml=class extends Kc{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Kc{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends Kc{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ol(e,r.x,i.x,a.x),ol(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends Kc{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ol(e,r.x,i.x,a.x),ol(e,r.y,i.y,a.y),ol(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=Object.freeze({__proto__:null,ArcCurve:Jc,CatmullRomCurve3:tl,CubicBezierCurve:fl,CubicBezierCurve3:pl,EllipseCurve:qc,LineCurve:ml,LineCurve3:hl,QuadraticBezierCurve:gl,QuadraticBezierCurve3:_l,SplineCurve:class extends Kc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new K){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(nl(o,s.x,c.x,l.x,u.x),nl(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this}}}),yl=class e extends Jo{constructor(e=[new K(0,-.5),new K(.5,0),new K(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=wi(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new q,d=new K,f=new q,p=new q,m=new q,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Y(a,3)),this.setAttribute(`uv`,new Y(o,2)),this.setAttribute(`normal`,new Y(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},bl=class e extends Jo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},xl=class e extends Jo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new q,p=new K;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Y(s,3)),this.setAttribute(`normal`,new Y(c,3)),this.setAttribute(`uv`,new Y(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Sl=class e extends Jo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Cl=class e extends Jo{constructor(e=new _l(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new q,s=new q,c=new K,l=new q,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Y(u,3)),this.setAttribute(`normal`,new Y(d,3)),this.setAttribute(`uv`,new Y(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new vl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function wl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(El(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(El(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Tl(e){let t={};for(let n=0;n<e.length;n++){let r=wl(e[n]);for(let e in r)t[e]=r[e]}return t}function El(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Dl(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ol(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ta.workingColorSpace}var kl={clone:wl,merge:Tl},Al=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ml=class extends is{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Al,this.fragmentShader=jl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wl(e.uniforms),this.uniformsGroups=Dl(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new fa().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Xi().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new _a().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Nl=class extends Ml{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Pl=class extends is{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Da,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fl=class extends Pl{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wi(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new J(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new J(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new J(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return hi(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){hi(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Il=class extends is{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Da,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ll=class extends is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=$r,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rl=class extends is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Bl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Vl(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function Hl(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function Ul(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var Wl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Gl=class extends Wl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yr,endingEnd:Yr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xr:i=e,o=2*t-n;break;case Zr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Xr:a=e,s=2*n-t;break;case Zr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Kl=class extends Wl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ql=class extends Wl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Jl=class extends Wl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Zl(n,t,g,y,r);i[p]=Yl(x,o,_,b,m)}return i}};function Yl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Xl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Zl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Yl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Xl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ql=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=zl(t,this.TimeBufferType),this.values=zl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zl(e.times,Array),values:zl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Bl(e.settings)&&(n.settings={inTangents:zl(e.settings.inTangents,Array),outTangents:zl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Jl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gr:t=this.InterpolantFactoryMethodDiscrete;break;case Kr:t=this.InterpolantFactoryMethodLinear;break;case qr:t=this.InterpolantFactoryMethodSmooth;break;case Jr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return Kr;case this.InterpolantFactoryMethodSmooth:return qr;case this.InterpolantFactoryMethodBezier:return Jr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Bl(this.settings)&&($l(this.settings.inTangents,e),$l(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Bl(this.settings)&&(eu(this.settings.inTangents,e),eu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&li(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===qr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Bl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function $l(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function eu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ql.prototype.ValueTypeName=``,Ql.prototype.TimeBufferType=Float32Array,Ql.prototype.ValueBufferType=Float32Array,Ql.prototype.DefaultInterpolation=Kr;var tu=class extends Ql{constructor(e,t,n){super(e,t,n)}};tu.prototype.ValueTypeName=`bool`,tu.prototype.ValueBufferType=Array,tu.prototype.DefaultInterpolation=Gr,tu.prototype.InterpolantFactoryMethodLinear=void 0,tu.prototype.InterpolantFactoryMethodSmooth=void 0;var nu=class extends Ql{constructor(e,t,n,r){super(e,t,n,r)}};nu.prototype.ValueTypeName=`color`;var ru=class extends Ql{constructor(e,t,n,r){super(e,t,n,r)}};ru.prototype.ValueTypeName=`number`;var iu=class extends Wl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)qi.slerpFlat(i,0,a,c-o,a,c,s);return i}},au=class extends Ql{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new iu(this.times,this.values,this.getValueSize(),e)}};au.prototype.ValueTypeName=`quaternion`,au.prototype.InterpolantFactoryMethodSmooth=void 0;var ou=class extends Ql{constructor(e,t,n){super(e,t,n)}};ou.prototype.ValueTypeName=`string`,ou.prototype.ValueBufferType=Array,ou.prototype.DefaultInterpolation=Gr,ou.prototype.InterpolantFactoryMethodLinear=void 0,ou.prototype.InterpolantFactoryMethodSmooth=void 0;var su=class extends Ql{constructor(e,t,n,r){super(e,t,n,r)}};su.prototype.ValueTypeName=`vector`;var cu=class{constructor(e=``,t=-1,n=[],r=Qr){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Ci(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(uu(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Ql.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Vl(o);o=Hl(o,1,c),s=Hl(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new ru(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function lu(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return ru;case`vector`:case`vector2`:case`vector3`:case`vector4`:return su;case`color`:return nu;case`quaternion`:return au;case`bool`:case`boolean`:return tu;case`string`:return ou}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function uu(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=lu(e.type);if(e.times===void 0){let t=[],n=[];Ul(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Bl(e.settings)&&(n.settings={inTangents:zl(e.settings.inTangents,Float32Array),outTangents:zl(e.settings.outTangents,Float32Array)}),n}var du={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(fu(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!fu(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function fu(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var pu=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},mu=class{constructor(e){this.manager=e===void 0?pu:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};mu.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var hu={},gu=class extends Error{constructor(e,t){super(e),this.response=t}},_u=class extends mu{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=du.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(hu[e]!==void 0){hu[e].push({onLoad:t,onProgress:n,onError:r});return}hu[e]=[],hu[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&W(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=hu[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new gu(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{du.add(`file:${e}`,t);let n=hu[e];delete hu[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=hu[e];if(n===void 0)throw this.manager.itemError(e),t;delete hu[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},vu=new WeakMap,yu=class extends mu{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=du.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=vu.get(a);e===void 0&&(e=[],vu.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ui(`img`);function s(){l(),t&&t(this);let n=vu.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}vu.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),du.remove(`image:${e}`);let n=vu.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}vu.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),du.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},bu=class extends mu{constructor(e){super(e)}load(e,t,n,r){let i=new da,a=new yu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},xu=class extends Wa{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Su=class extends xu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Wa.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Cu=new _a,wu=new q,Tu=new q,Eu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new _a,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mc,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new fa(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wu.setFromMatrixPosition(e.matrixWorld),t.position.copy(wu),Tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Cu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Cu,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Cu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Du=new q,Ou=new qi,ku=new q,Au=class extends Wa{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new _a,this.projectionMatrix=new _a,this.projectionMatrixInverse=new _a,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Du,Ou,ku),ku.x===1&&ku.y===1&&ku.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Du,Ou,ku.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Du,Ou,ku),ku.x===1&&ku.y===1&&ku.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Du,Ou,ku.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ju=new q,Mu=new K,Nu=new K,Pu=class extends Au{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Si*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Si*2*Math.atan(Math.tan(xi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ju.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ju.x,ju.y).multiplyScalar(-e/ju.z),ju.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ju.x,ju.y).multiplyScalar(-e/ju.z)}getViewSize(e,t){return this.getViewBounds(e,Mu,Nu),t.subVectors(Nu,Mu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xi*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fu=class extends Eu{constructor(){super(new Pu(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Si*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Iu=class extends xu{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Wa.DEFAULT_UP),this.updateMatrix(),this.target=new Wa,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Fu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Lu=class extends Eu{constructor(){super(new Pu(90,1,.5,500)),this.isPointLightShadow=!0}},Ru=class extends xu{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Lu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},zu=class extends Au{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bu=class extends Eu{constructor(){super(new zu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vu=class extends xu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Wa.DEFAULT_UP),this.updateMatrix(),this.target=new Wa,this.shadow=new Bu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Hu=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Uu=class extends Jo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Wu=new WeakMap,Gu=class extends mu{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&W(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&W(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=du.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{Wu.has(a)===!0?(r&&r(Wu.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return du.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Wu.set(s,t),du.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});du.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ku=-90,qu=1,Ju=class extends Wa{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pu(Ku,qu,e,t);r.layers=this.layers,this.add(r);let i=new Pu(Ku,qu,e,t);i.layers=this.layers,this.add(i);let a=new Pu(Ku,qu,e,t);a.layers=this.layers,this.add(a);let o=new Pu(Ku,qu,e,t);o.layers=this.layers,this.add(o);let s=new Pu(Ku,qu,e,t);s.layers=this.layers,this.add(s);let c=new Pu(Ku,qu,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Yu=class extends Pu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Xu=`\\[\\]\\.:\\/`,Zu=RegExp(`[\\[\\]\\.:\\/]`,`g`),Qu=`[^\\[\\]\\.:\\/]`,$u=`[^`+Xu.replace(`\\.`,``)+`]`,ed=`((?:WC+[\\/:])*)`.replace(`WC`,Qu),td=`(WCOD+)?`.replace(`WCOD`,$u),nd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Qu),rd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Qu),id=RegExp(`^`+ed+td+nd+rd+`$`),ad=[`material`,`materials`,`bones`,`map`],od=class{constructor(e,t,n){let r=n||sd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},sd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Zu,``)}static parseTrackName(e){let t=id.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ad.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){G(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sd.Composite=od,sd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},sd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},sd.prototype.GetterByBindingType=[sd.prototype._getValue_direct,sd.prototype._getValue_array,sd.prototype._getValue_arrayElement,sd.prototype._getValue_toArray],sd.prototype.SetterByBindingTypeAndVersioning=[[sd.prototype._setValue_direct,sd.prototype._setValue_direct_setNeedsUpdate,sd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sd.prototype._setValue_array,sd.prototype._setValue_array_setNeedsUpdate,sd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sd.prototype._setValue_arrayElement,sd.prototype._setValue_arrayElement_setNeedsUpdate,sd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sd.prototype._setValue_fromArray,sd.prototype._setValue_fromArray_setNeedsUpdate,sd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function cd(e,t,n,r){let i=ld(r);switch(n){case $n:return e*t;case ir:case ar:return e*t/i.components*i.byteLength;case or:case sr:return e*t*2/i.components*i.byteLength;case er:return e*t*3/i.components*i.byteLength;case tr:case cr:return e*t*4/i.components*i.byteLength;case lr:case ur:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case dr:case fr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case mr:case gr:return Math.max(e,16)*Math.max(t,8)/4;case pr:case hr:return Math.max(e,8)*Math.max(t,8)/2;case _r:case vr:case br:case xr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case yr:case Sr:case Cr:case wr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Tr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Er:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Dr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Or:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case kr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ar:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case jr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Mr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Nr:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Pr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Fr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ir:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Lr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Rr:case zr:case Br:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Vr:case Hr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ur:case Wr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ld(e){switch(e){case Bn:case Vn:return{byteLength:1,components:1};case Un:case Hn:case qn:return{byteLength:2,components:1};case Jn:case Yn:return{byteLength:2,components:4};case Gn:case Wn:case Kn:return{byteLength:4,components:1};case Zn:case Qn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function ud(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function dd(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var fd={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},X={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xi},alphaMap:{value:null},alphaMapTransform:{value:new Xi},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xi}},envmap:{envMap:{value:null},envMapRotation:{value:new Xi},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xi}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xi}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xi},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xi},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xi},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xi}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xi}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xi}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xi},alphaTest:{value:0},uvTransform:{value:new Xi}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xi},alphaMap:{value:null},alphaMapTransform:{value:new Xi},alphaTest:{value:0}}},pd={basic:{uniforms:Tl([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:fd.meshbasic_vert,fragmentShader:fd.meshbasic_frag},lambert:{uniforms:Tl([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:fd.meshlambert_vert,fragmentShader:fd.meshlambert_frag},phong:{uniforms:Tl([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fd.meshphong_vert,fragmentShader:fd.meshphong_frag},standard:{uniforms:Tl([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fd.meshphysical_vert,fragmentShader:fd.meshphysical_frag},toon:{uniforms:Tl([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new J(0)}}]),vertexShader:fd.meshtoon_vert,fragmentShader:fd.meshtoon_frag},matcap:{uniforms:Tl([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:fd.meshmatcap_vert,fragmentShader:fd.meshmatcap_frag},points:{uniforms:Tl([X.points,X.fog]),vertexShader:fd.points_vert,fragmentShader:fd.points_frag},dashed:{uniforms:Tl([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fd.linedashed_vert,fragmentShader:fd.linedashed_frag},depth:{uniforms:Tl([X.common,X.displacementmap]),vertexShader:fd.depth_vert,fragmentShader:fd.depth_frag},normal:{uniforms:Tl([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:fd.meshnormal_vert,fragmentShader:fd.meshnormal_frag},sprite:{uniforms:Tl([X.sprite,X.fog]),vertexShader:fd.sprite_vert,fragmentShader:fd.sprite_frag},background:{uniforms:{uvTransform:{value:new Xi},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fd.background_vert,fragmentShader:fd.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xi}},vertexShader:fd.backgroundCube_vert,fragmentShader:fd.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fd.cube_vert,fragmentShader:fd.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fd.equirect_vert,fragmentShader:fd.equirect_frag},distance:{uniforms:Tl([X.common,X.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fd.distance_vert,fragmentShader:fd.distance_frag},shadow:{uniforms:Tl([X.lights,X.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:fd.shadow_vert,fragmentShader:fd.shadow_frag}};pd.physical={uniforms:Tl([pd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xi},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xi},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xi},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xi},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xi},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xi},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xi},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xi},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xi},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xi},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xi},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xi},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xi}}]),vertexShader:fd.meshphysical_vert,fragmentShader:fd.meshphysical_frag};var md={r:0,b:0,g:0},hd=new _a,gd=new Xi;gd.set(-1,0,0,0,1,0,0,0,1);function _d(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Rs(new Uc(1,1,1),new Ml({name:`BackgroundCubeMaterial`,uniforms:wl(pd.backgroundCube.uniforms),vertexShader:pd.backgroundCube.vertexShader,fragmentShader:pd.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(hd.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gd),l.material.toneMapped=ta.getTransfer(i.colorSpace)!==ri,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Rs(new bl(2,2),new Ml({name:`BackgroundMaterial`,uniforms:wl(pd.background.uniforms),vertexShader:pd.background.vertexShader,fragmentShader:pd.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ta.getTransfer(i.colorSpace)!==ri,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(md,Ol(e)),n.buffers.color.setClear(md.r,md.g,md.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function vd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function yd(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function bd(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(W(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function xd(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ns,s=new Xi,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Sd=class extends ma{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Rc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Uc(5,5,5),i=new Ml({name:`CubemapFromEquirect`,uniforms:wl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Rs(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ln),new Ju(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Cd=256,wd=3,Td=20,Ed=256,Dd=16,Od=3,kd=new q,Ad=new J,jd=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ju(1,10,null),this._boxMesh=new Rs(new Uc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=kd}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Ad));let h=new Ju(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cd,Vi(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Cd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Md(e,!1,!1),n=Math.log2(e)-wd;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Md(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ld()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Pd(),this._integrationMaterial=Fd());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Dd);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Od)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ed*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Id());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Md(e,t,n){return new Sd(e,{minFilter:zn,generateMipmaps:t,type:qn,colorSpace:ti,depthBuffer:n})}function Nd(e,t,n){return new Ml({name:e,uniforms:t,vertexShader:fd.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Pd(){return Nd(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ed}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Fd(){return Nd(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Id(){return Nd(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Td}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ld(){return Nd(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Rd(){return Nd(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zd(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Sd(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new jd(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new jd(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Bd(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&hi(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Vd(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Io:Fo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Hd(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ud(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Wd(e,t,n){let r=new WeakMap,i=new fa;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ha(h,p,m,u);g.type=Kn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new K(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Gd(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Kd={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function qd(e,t,n,r,i,a){let o=new ma(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Jo;u.setAttribute(`position`,new Y([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Y([0,2,0,0,2,0],2));let d=new Nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Rs(u,d),p=new zu(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ma(t,n,{type:qn,depthBuffer:!1,stencilBuffer:!1}),c=new ma(t,n,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Bc(t,n),a===!0&&(l.format=rr,l.type=Xn)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ta.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Kd[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Jd=new da,Yd=new Bc(1,1),Xd=new Vc(1),Zd=new ha,Qd=new ga,$d=new Rc,ef=[],tf=[],nf=new Float32Array(16),rf=new Float32Array(9),af=new Float32Array(4);function of(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ef[i];if(a===void 0&&(a=new Float32Array(i),ef[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function sf(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function cf(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function lf(e,t){let n=tf[t];n===void 0&&(n=new Int32Array(t),tf[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function uf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function df(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sf(n,t))return;e.uniform2fv(this.addr,t),cf(n,t)}}function ff(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(sf(n,t))return;e.uniform3fv(this.addr,t),cf(n,t)}}function pf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sf(n,t))return;e.uniform4fv(this.addr,t),cf(n,t)}}function mf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sf(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),cf(n,t)}else{if(sf(n,r))return;af.set(r),e.uniformMatrix2fv(this.addr,!1,af),cf(n,r)}}function hf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sf(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),cf(n,t)}else{if(sf(n,r))return;rf.set(r),e.uniformMatrix3fv(this.addr,!1,rf),cf(n,r)}}function gf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sf(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),cf(n,t)}else{if(sf(n,r))return;nf.set(r),e.uniformMatrix4fv(this.addr,!1,nf),cf(n,r)}}function _f(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function vf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sf(n,t))return;e.uniform2iv(this.addr,t),cf(n,t)}}function yf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sf(n,t))return;e.uniform3iv(this.addr,t),cf(n,t)}}function bf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sf(n,t))return;e.uniform4iv(this.addr,t),cf(n,t)}}function xf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Sf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sf(n,t))return;e.uniform2uiv(this.addr,t),cf(n,t)}}function Cf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sf(n,t))return;e.uniform3uiv(this.addr,t),cf(n,t)}}function wf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sf(n,t))return;e.uniform4uiv(this.addr,t),cf(n,t)}}function Tf(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Ef(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Tf(Yd):Jd,n.setTexture2D(t||a,i)}function Df(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Qd,i)}function Of(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Tf(Xd):$d,n.setTextureCube(t||a,i)}function kf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Zd,i)}function Af(e){switch(e){case 5126:return uf;case 35664:return df;case 35665:return ff;case 35666:return pf;case 35674:return mf;case 35675:return hf;case 35676:return gf;case 5124:case 35670:return _f;case 35667:case 35671:return vf;case 35668:case 35672:return yf;case 35669:case 35673:return bf;case 5125:return xf;case 36294:return Sf;case 36295:return Cf;case 36296:return wf;case 35678:case 36198:case 36298:case 36306:case 35682:return Ef;case 35679:case 36299:case 36307:return Df;case 35680:case 36300:case 36308:case 36293:return Of;case 36289:case 36303:case 36311:case 36292:return kf}}function jf(e,t){e.uniform1fv(this.addr,t)}function Mf(e,t){let n=of(t,this.size,2);e.uniform2fv(this.addr,n)}function Nf(e,t){let n=of(t,this.size,3);e.uniform3fv(this.addr,n)}function Pf(e,t){let n=of(t,this.size,4);e.uniform4fv(this.addr,n)}function Ff(e,t){let n=of(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function If(e,t){let n=of(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Lf(e,t){let n=of(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Rf(e,t){e.uniform1iv(this.addr,t)}function zf(e,t){e.uniform2iv(this.addr,t)}function Bf(e,t){e.uniform3iv(this.addr,t)}function Vf(e,t){e.uniform4iv(this.addr,t)}function Hf(e,t){e.uniform1uiv(this.addr,t)}function Uf(e,t){e.uniform2uiv(this.addr,t)}function Wf(e,t){e.uniform3uiv(this.addr,t)}function Gf(e,t){e.uniform4uiv(this.addr,t)}function Kf(e,t,n){let r=this.cache,i=t.length,a=lf(n,i);sf(r,a)||(e.uniform1iv(this.addr,a),cf(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Tf(Yd):Jd;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function qf(e,t,n){let r=this.cache,i=t.length,a=lf(n,i);sf(r,a)||(e.uniform1iv(this.addr,a),cf(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Qd,a[e])}function Jf(e,t,n){let r=this.cache,i=t.length,a=lf(n,i);sf(r,a)||(e.uniform1iv(this.addr,a),cf(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Tf(Xd):$d;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Yf(e,t,n){let r=this.cache,i=t.length,a=lf(n,i);sf(r,a)||(e.uniform1iv(this.addr,a),cf(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Zd,a[e])}function Xf(e){switch(e){case 5126:return jf;case 35664:return Mf;case 35665:return Nf;case 35666:return Pf;case 35674:return Ff;case 35675:return If;case 35676:return Lf;case 5124:case 35670:return Rf;case 35667:case 35671:return zf;case 35668:case 35672:return Bf;case 35669:case 35673:return Vf;case 5125:return Hf;case 36294:return Uf;case 36295:return Wf;case 36296:return Gf;case 35678:case 36198:case 36298:case 36306:case 35682:return Kf;case 35679:case 36299:case 36307:return qf;case 35680:case 36300:case 36308:case 36293:return Jf;case 36289:case 36303:case 36311:case 36292:return Yf}}var Zf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Af(t.type)}},Qf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xf(t.type)}},$f=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ep=/(\w+)(\])?(\[|\.)?/g;function tp(e,t){e.seq.push(t),e.map[t.id]=t}function np(e,t,n){let r=e.name,i=r.length;for(ep.lastIndex=0;;){let a=ep.exec(r),o=ep.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){tp(n,l===void 0?new Zf(s,e,t):new Qf(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new $f(s),tp(n,e)),n=e}}}var rp=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);np(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ip(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ap=37297,op=0;function sp(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var cp=new Xi;function lp(e){ta._getMatrix(cp,ta.workingColorSpace,e);let t=`mat3( ${cp.elements.map(e=>e.toFixed(4))} )`;switch(ta.getTransfer(e)){case ni:return[t,`LinearTransferOETF`];case ri:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function up(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+sp(e.getShaderSource(t),r)}return i}function dp(e,t){let n=lp(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var fp={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function pp(e,t){let n=fp[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var mp=new q;function hp(){return ta.getLuminanceCoefficients(mp),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${mp.x.toFixed(4)}, ${mp.y.toFixed(4)}, ${mp.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function gp(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(yp).join(`
`)}function _p(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function vp(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function yp(e){return e!==``}function bp(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cp(e){return e.replace(Sp,wp)}function wp(e,t){let n=fd[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Cp(n)}var Tp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ep(e){return e.replace(Tp,Dp)}function Dp(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Op(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var kp={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ap(e){return kp[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var jp={302:`ENVMAP_MODE_REFRACTION`};function Mp(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:jp[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Np={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Pp(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Np[e.combine]||`ENVMAP_BLENDING_NONE`}function Fp(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ap(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Mp(n),d=Pp(n),f=gp(n),p=_p(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yp).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yp).join(`
`),g.length>0&&(g+=`
`)):(h=[Op(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(yp).join(`
`),g=[Op(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:fd.tonemapping_pars_fragment,n.toneMapping===0?``:pp(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,fd.colorspace_pars_fragment,dp(`linearToOutputTexel`,n.outputColorSpace),hp(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(yp).join(`
`)),o=Cp(o),o=bp(o,n),o=xp(o,n),s=Cp(s),s=bp(s,n),s=xp(s,n),o=Ep(o),s=Ep(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ip(i,i.VERTEX_SHADER,v),x=ip(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=up(i,b,`vertex`),n=up(i,x,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new rp(i,m),w=vp(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ap)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=op++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ip=0,Lp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rp(e),t.set(e,n)),n}},Rp=class{constructor(e){this.id=Ip++,this.code=e,this.usedTimes=0}};function zp(e){return e===1030||e===37490||e===36285}function Bp(e,t,n,r,i,a){let o=new Oa,s=new Lp,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=pd[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,L=I&&b.isPMREMTexture===!0,R=!!i.aoMap,ee=!!i.lightMap,te=!!i.bumpMap&&i.wireframe===!1,ne=!!i.normalMap,re=!!i.displacementMap,ie=!!i.emissiveMap,ae=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=se&&!!i.anisotropyMap,ge=ce&&!!i.clearcoatMap,_e=ce&&!!i.clearcoatNormalMap,ve=ce&&!!i.clearcoatRoughnessMap,ye=le&&!!i.diffuseRoughnessMap,z=fe&&!!i.iridescenceMap,be=fe&&!!i.iridescenceThicknessMap,xe=pe&&!!i.sheenColorMap,Se=pe&&!!i.sheenRoughnessMap,B=!!i.specularMap,Ce=!!i.specularColorMap,V=!!i.specularIntensityMap,we=me&&!!i.transmissionMap,Te=me&&!!i.thicknessMap,Ee=!!i.gradientMap,De=!!i.alphaMap,Oe=i.alphaTest>0,ke=!!i.alphaHash,Ae=!!i.extensions,je=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(je=e.toneMapping);let Me=L?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,H={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ta.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:L,envMapMaxLod:L?Me.length-1:null,envMapSize:L?Me[0].width:null,aoMap:R,lightMap:ee,bumpMap:te,normalMap:ne,displacementMap:re,emissiveMap:ie,normalMapObjectSpace:ne&&i.normalMapType===1,normalMapTangentSpace:ne&&i.normalMapType===0,packedNormalMap:ne&&i.normalMapType===0&&zp(i.normalMap.format),metalnessMap:ae,roughnessMap:oe,anisotropy:se,anisotropyMap:he,clearcoat:ce,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:ye,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:z,iridescenceThicknessMap:be,sheen:pe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:B,specularColorMap:Ce,specularIntensityMap:V,transmission:me,transmissionMap:we,thicknessMap:Te,gradientMap:Ee,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:De,alphaTest:Oe,alphaHash:ke,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:R&&p(i.aoMap.channel),lightMapUv:ee&&p(i.lightMap.channel),bumpMapUv:te&&p(i.bumpMap.channel),normalMapUv:ne&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:ie&&p(i.emissiveMap.channel),metalnessMapUv:ae&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:z&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:B&&p(i.specularMap.channel),specularColorMapUv:Ce&&p(i.specularColorMap.channel),specularIntensityMapUv:V&&p(i.specularIntensityMap.channel),transmissionMapUv:we&&p(i.transmissionMap.channel),thicknessMapUv:Te&&p(i.thicknessMap.channel),alphaMapUv:De&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ne||se),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||De),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ne===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:je,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&ta.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&i.emissiveMap.isVideoTexture===!0&&ta.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ae&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ae&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return H.vertexUv1s=c.has(1),H.vertexUv2s=c.has(2),H.vertexUv3s=c.has(3),c.clear(),H}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=pd[t];n=kl.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Fp(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Vp(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Hp(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Up(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Wp(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Hp),r.length>1&&r.sort(t||Up),i.length>1&&i.sort(t||Up)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Gp(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Wp,e.set(t,[i])):n>=r.length?(i=new Wp,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Kp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new J};break;case`SpotLight`:n={position:new q,direction:new q,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function qp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Jp=0;function Yp(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Xp(e){let t=new Kp,n=qp(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new q);let i=new q,a=new _a,o=new _a;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Yp);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Jp++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Zp(e){let t=new Xp(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Qp(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Zp(e),t.set(n,[a])):r>=i.length?(a=new Zp(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var $p=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,em=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tm=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],nm=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],rm=new _a,im=new q,am=new q;function om(e,t,n){let r=new mc,i=new K,a=new K,o=new fa,s=new Ll,c=new Rl,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Ml({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:$p,fragmentShader:em}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Jo;m.setAttribute(`position`,new Po(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Rs(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){W(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ma(i.x,i.y,{format:or,type:qn,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Bc(i.x,i.y,Kn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=nr,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Pn,d.map.depthTexture.magFilter=Pn}else l.isPointLight?(d.map=new Sd(i.x),d.map.depthTexture=new Vc(i.x,Gn)):(d.map=new ma(i.x,i.y),d.map.depthTexture=new Bc(i.x,i.y,Gn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=nr,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Ln,d.map.depthTexture.magFilter=Ln):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Pn,d.map.depthTexture.magFilter=Pn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),im.setFromMatrixPosition(l.matrixWorld),e.position.copy(im),am.copy(e.position),am.add(tm[t]),e.up.copy(nm[t]),e.lookAt(am),e.updateMatrixWorld(),n.makeTranslation(-im.x,-im.y,-im.z),rm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(rm,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ma(i.x,i.y,{format:or,type:qn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function sm(e,t){function n(){let t=!1,n=new fa,r=null,i=new fa(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=_i[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new J(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,L={},R=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new fa().fromArray(R),ne=new fa().fromArray(ee);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ae(e.DEPTH_TEST),o.setFunc(3),me(!1),he(1),ae(e.CULL_FACE),fe(0);function ae(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function oe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function le(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(oe(e.BLEND),g=!1);else if(g===!1&&(ae(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ue[n],ue[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function pe(t,n){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function he(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ge(t){t!==k&&(N&&e.lineWidth(t),k=t)}function _e(t,n,r){t?(ae(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):oe(e.POLYGON_OFFSET_FILL)}function ve(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)}function ye(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function z(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=L[r];i===void 0&&(i={type:void 0,texture:void 0},L[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)}function be(){let t=L[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function xe(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function B(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Ce(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function V(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function we(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Te(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Ee(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function De(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Oe(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function ke(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ae(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function je(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))}function Me(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))}function H(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ne(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,L={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new J(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ae,disable:oe,bindFramebuffer:se,drawBuffers:ce,useProgram:le,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:he,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:ve,activeTexture:ye,bindTexture:z,unbindTexture:be,compressedTexImage2D:xe,compressedTexImage3D:Se,texImage2D:De,texImage3D:Oe,pixelStorei:Ae,getParameter:ke,updateUBOMapping:H,uniformBlockBinding:Ne,texStorage2D:Te,texStorage3D:Ee,texSubImage2D:B,texSubImage3D:Ce,compressedTexSubImage2D:V,compressedTexSubImage3D:we,scissor:je,viewport:Me,reset:Pe}}function cm(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new K,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ui(`canvas`)}function v(e,t,n){let r=1,i=_e(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ni:ta.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,i){let a=r.get(t);if(t.isVideoTexture&&he(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function L(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let R={[jn]:e.REPEAT,[Mn]:e.CLAMP_TO_EDGE,[Nn]:e.MIRRORED_REPEAT},ee={[Pn]:e.NEAREST,[Fn]:e.NEAREST_MIPMAP_NEAREST,[In]:e.NEAREST_MIPMAP_LINEAR,[Ln]:e.LINEAR,[Rn]:e.LINEAR_MIPMAP_NEAREST,[zn]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ne(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&W(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,R[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,R[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,R[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ee[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ee[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function re(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ie(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ae(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ie(n.start,r.width,4),c=ie(t.start,r.width,4);n.start<=i+1&&a===c&&ie(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=re(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ta.getPrimaries(ta.workingColorSpace),r=o.colorSpace===``?null:ta.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=ge(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ne(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===rr,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ae(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=cd(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=cd(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=_e(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=_e(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,o,s){if(o.image.length!==6)return;let c=re(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ta.getPrimaries(ta.workingColorSpace),r=o.colorSpace===``?null:ta.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ge(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);ne(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===rr,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=_e(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?L(i.depthTexture,0):I(i.depthTexture,0);let u=c.__webglTexture,d=pe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function pe(e){return Math.min(i.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function ge(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ta.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function _e(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=L,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ne(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ne(c,a),ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ne(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=me,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function lm(e,t){function n(n,r=``){let i,a=ta.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var um=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,fm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ml({vertexShader:um,fragmentShader:dm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rs(new bl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pm=class extends vi{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new fm,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new K,C=null,w=null,T=new Pu;T.viewport=new fa;let E=new Pu;E.viewport=new fa;let D=[T,E],O=new Yu,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new qa,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new qa,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new qa,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,R.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?rr:nr,a=_.stencil?Xn:Gn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ma(d.textureWidth,d.textureHeight,{format:tr,type:Bn,depthTexture:new Bc(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ma(f.framebufferWidth,f.framebufferHeight,{format:tr,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),R.setContext(r),R.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Si*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null;function L(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Pu,o.layers.enable(n),o.viewport=new fa,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Hc,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let R=new ud;R.setAnimationLoop(L),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},mm=new _a,hm=new Xi;hm.set(-1,0,0,0,1,0,0,0,1);function gm(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ol(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(mm.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(hm),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function _m(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var vm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ym=null;function bm(){return ym===null&&(ym=new Qs(vm,16,16,or,qn),ym.name=`DFG_LUT`,ym.minFilter=Ln,ym.magFilter=Ln,ym.wrapS=Mn,ym.wrapT=Mn,ym.generateMipmaps=!1,ym.needsUpdate=!0),ym}var xm=class{constructor(e={}){let{canvas:t=di(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Bn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([cr,sr,ar]),g=new Set([Bn,Gn,Un,Xn,Jn,Yn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ei;let j=0,M=0,N=null,P=-1,F=null,I=new fa,L=new fa,R=null,ee=new J(0),te=0,ne=t.width,re=t.height,ie=1,ae=null,oe=null,se=new fa(0,0,ne,re),ce=new fa(0,0,ne,re),le=!1,ue=new mc,de=new gc,fe=!1,pe=!1,me=new _a,he=new q,ge=new fa,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function ye(){return N===null?ie:1}let z=n;function be(e,n){return t.getContext(e,n)}let xe,Se,B,Ce,V,we,Te,Ee,De,Oe,ke,Ae,je,Me,H,Ne,Pe,Fe,Ie,Le,Re,ze,Be;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,He,!1),t.addEventListener(`webglcontextrestored`,Ue,!1),t.addEventListener(`webglcontextcreationerror`,We,!1),z===null){let t=`webgl2`;if(z=be(t,e),z===null)throw be(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ve()}catch(e){throw t.removeEventListener(`webglcontextlost`,He,!1),t.removeEventListener(`webglcontextrestored`,Ue,!1),t.removeEventListener(`webglcontextcreationerror`,We,!1),G(`WebGLRenderer: `+e.message),e}function Ve(){xe=new Bd(z),xe.init(),Re=new lm(z,xe),Se=new bd(z,xe,e,Re),B=new sm(z,xe),Se.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),O=z.createFramebuffer(),k=z.createFramebuffer(),A=z.createFramebuffer(),Ce=new Ud(z),V=new Vp,we=new cm(z,xe,B,V,Se,Re,Ce),Te=new zd(T),Ee=new dd(z),ze=new vd(z,Ee),De=new Vd(z,Ee,Ce,ze),Oe=new Gd(z,De,Ee,ze,Ce),Fe=new Wd(z,Se,we),H=new xd(V),ke=new Bp(T,Te,xe,Se,ze,H),Ae=new gm(T,V),je=new Gp,Me=new Qp(xe),Pe=new _d(T,Te,B,Oe,p,s),Ne=new om(T,Oe,Se),Be=new _m(z,Ce,Se,B),Ie=new yd(z,xe,Ce),Le=new Hd(z,xe,Ce),Ce.programs=ke.programs,T.capabilities=Se,T.extensions=xe,T.properties=V,T.renderLists=je,T.shadowMap=Ne,T.state=B,T.info=Ce}m!==1009&&(w=new qd(m,t.width,t.height,o,r,i));let U=new pm(T,z);this.xr=U,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=xe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=xe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(e){e!==void 0&&(ie=e,this.setSize(ne,re,!1))},this.getSize=function(e){return e.set(ne,re)},this.setSize=function(e,n,r=!0){U.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(ne=e,re=n,t.width=Math.floor(e*ie),t.height=Math.floor(n*ie),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ne*ie,re*ie).floor()},this.setDrawingBufferSize=function(e,n,r){ne=e,re=n,ie=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(se)},this.setViewport=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),B.viewport(I.copy(se).multiplyScalar(ye()).round())},this.getScissor=function(e){return e.copy(ce)},this.setScissor=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),B.scissor(L.copy(ce).multiplyScalar(ye()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(e){B.setScissorTest(le=e)},this.setOpaqueSort=function(e){ae=e},this.setTransparentSort=function(e){oe=e},this.getClearColor=function(e){return e.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Pe.getClearColor(),r=Pe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,z.clearBufferuiv(z.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,z.clearBufferiv(z.COLOR,0,v))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,He,!1),t.removeEventListener(`webglcontextrestored`,Ue,!1),t.removeEventListener(`webglcontextcreationerror`,We,!1),Pe.dispose(),je.dispose(),Me.dispose(),we.dispose(),V.dispose(),Te.dispose(),Oe.dispose(),De.dispose(),ze.dispose(),Be.dispose(),ke.dispose(),U.dispose(),U.removeEventListener(`sessionstart`,Ze),U.removeEventListener(`sessionend`,Qe),$e.stop()};function He(e){e.preventDefault(),pi(`WebGLRenderer: Context Lost.`),E=!0}function Ue(){pi(`WebGLRenderer: Context Restored.`),E=!1;let e=Ce.autoReset,t=Ne.enabled,n=Ne.autoUpdate,r=Ne.needsUpdate,i=Ne.type;Ve(),Ce.autoReset=e,Ne.enabled=t,Ne.autoUpdate=n,Ne.needsUpdate=r,Ne.type=i}function We(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ge(e){let t=e.target;t.removeEventListener(`dispose`,Ge),Ke(t)}function Ke(e){qe(e),V.remove(e)}function qe(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){ke.releaseProgram(e)}),e.isShaderMaterial&&ke.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=_e);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ut(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=De.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ze.setup(i,r,s,n,c);let h,g=Ie;if(c!==null&&(h=Ee.get(c),g=Le,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*ye()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*ye()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(xe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ee.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Je(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),fe===!0&&H.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ot(e,t,r),e.side=0,e.needsUpdate=!0,ot(e,t,r),e.side=2):ot(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Me.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),pe=this.localClippingEnabled,fe=H.init(this.clippingPlanes,pe),fe===!0&&H.setGlobalState(this.clippingPlanes,t),D!==null&&Ne.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Je(o,n,t,e),r.add(o)}else Je(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}xe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ye=null;function Xe(e){Ye&&Ye(e)}function Ze(){$e.stop()}function Qe(){$e.start()}let $e=new ud;$e.setAnimationLoop(Xe),typeof self<`u`&&$e.setContext(self),this.setAnimationLoop=function(e){Ye=e,U.setAnimationLoop(e),e===null?$e.stop():$e.start()},U.addEventListener(`sessionstart`,Ze),U.addEventListener(`sessionend`,Qe),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=U.enabled===!0&&U.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(U.cameraAutoUpdate===!0&&U.updateCamera(t),t=U.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Me.get(e,C.length),x.init(t),x.state.textureUnits=we.getTextureUnits(),C.push(x),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?de.setFromArrayCamera(t):ue.setFromProjectionMatrix(me,si,t.reversedDepth),pe=this.localClippingEnabled,fe=H.init(this.clippingPlanes,pe),b=je.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,U.enabled===!0&&U.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&et(e,t,-1/0,T.sortObjects)}et(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ae,oe),ve=U.enabled===!1||U.isPresenting===!1||U.hasDepthSensing()===!1,ve&&Pe.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),fe===!0&&H.beginShadows();let i=x.state.shadowsArray;if(Ne.render(i,e,t),fe===!0&&H.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)nt(n,r,e,i[t]);ve&&Pe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];tt(b,e,n,n.viewport)}}else r.length>0&&nt(n,r,e,t),ve&&Pe.render(e),tt(b,e,t)}N!==null&&M===0&&(we.updateMultisampleRenderTarget(N),we.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ze.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],we.setTextureUnits(x.state.textureUnits),fe===!0&&H.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function et(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?de:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ge.setFromMatrixPosition(e.matrixWorld).applyMatrix4(me);let i=Oe.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ge.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?de:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Oe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ge.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ge.copy(e.boundingSphere.center)),ge.applyMatrix4(e.matrixWorld).applyMatrix4(me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ge.z,s,t)}}else a.visible&&b.push(e,i,a,n,ge.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)et(i[e],t,n,r)}function tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),fe===!0&&H.setGlobalState(T.clippingPlanes,n),r&&B.viewport(I.copy(r)),i.length>0&&rt(i,t,n),a.length>0&&rt(a,t,n),o.length>0&&rt(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function nt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=xe.has(`EXT_color_buffer_half_float`)||xe.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ma(1,1,{generateMipmaps:!0,type:e?qn:Bn,minFilter:zn,samples:Math.max(4,Se.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ta.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ee),te=T.getClearAlpha(),te<1&&T.setClearColor(0xffffff,.5),T.clear(),ve&&Pe.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),fe===!0&&H.setGlobalState(T.clippingPlanes,r),rt(e,n,r),we.updateMultisampleRenderTarget(a),we.updateRenderTargetMipmap(a),xe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,it(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(we.updateMultisampleRenderTarget(a),we.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ee,te),d!==void 0&&(r.viewport=d),T.toneMapping=u}function rt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&it(o,t,n,s,l,c)}}function it(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function at(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ot(e,t,n){t.isScene!==!0&&(t=_e);let r=V.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ke.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ke.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Te.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ge),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return lt(e,s),d}else s.uniforms=ke.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ke.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=H.uniform),lt(e,s),r.needsLights=ft(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=at(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function st(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ot(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ct(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=rp.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function lt(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ut(e,t,n,r,i){t.isScene!==!0&&(t=_e),we.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ta.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Te.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),b=x.state.lights;if(fe===!0&&(pe===!0||e!==F)){let t=e===F&&r.id===P;H.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==H.numPlanes||v.numIntersection!==H.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===at(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?st(r,t,i,s,h):ot(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(B.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(z,`projectionMatrix`,e.projectionMatrix),A.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(z,he.setFromMatrixPosition(e.matrixWorld)),Se.logarithmicDepthBuffer&&A.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(z,`sunShadowMap`,b.state.sunShadowMap,we),b.state.directionalShadowMap.length>0&&A.setValue(z,`directionalShadowMap`,b.state.directionalShadowMap,we),b.state.spotShadowMap.length>0&&A.setValue(z,`spotShadowMap`,b.state.spotShadowMap,we),b.state.pointShadowMap.length>0&&A.setValue(z,`pointShadowMap`,b.state.pointShadowMap,we)),i.isSkinnedMesh){A.setOptional(z,i,`bindMatrix`),A.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(z,`boneTexture`,e.boneTexture,we))}i.isBatchedMesh&&(A.setOptional(z,i,`batchingTexture`),A.setValue(z,`batchingTexture`,i._matricesTexture,we),A.setOptional(z,i,`batchingIdTexture`),A.setValue(z,`batchingIdTexture`,i._indirectTexture,we),A.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(z,`batchingColorTexture`,i._colorsTexture,we));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Fe.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=bm()),O){if(A.setValue(z,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&dt(j,k),a&&r.fog===!0&&Ae.refreshFogUniforms(j,a),Ae.refreshMaterialUniforms(j,r,ie,re,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}rp.upload(z,ct(v),j,we)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(rp.upload(z,ct(v),j,we),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(z,`center`,i.center),A.setValue(z,`modelViewMatrix`,i.modelViewMatrix),A.setValue(z,`normalMatrix`,i.normalMatrix),A.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Be.update(n,w),Be.bind(n,w)}}return w}function dt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ft(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),L.copy(e.scissor),R=e.scissorTest,B.viewport(I),B.scissor(L),B.setScissorTest(R),P=-1;return}if(o.__webglFramebuffer===void 0)we.setupRenderTarget(e);else if(o.__hasExternalTextures)we.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);we.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&we.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),L.copy(e.scissor),R=e.scissorTest}else I.copy(se).multiplyScalar(ie).floor(),L.copy(ce).multiplyScalar(ie).floor(),R=le;if(n!==0&&(r=O),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(I),B.scissor(L),B.setScissorTest(R),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}P=-1};function pt(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Se.textureFormatReadable(e.format),t.__typeReadable=Se.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){B.bindFramebuffer(z.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=pt(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,Re.convert(c),Re.convert(l),a)}finally{let e=N===null?null:V.get(N).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(z.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let d=pt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,Re.convert(l),Re.convert(u),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let p=N===null?null:V.get(N).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,p);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await gi(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(f),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;we.setTexture2D(e,0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Re.convert(t.format),_=Re.convert(t.type),v;t.isData3DTexture?(we.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(we.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(we.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,k),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&we.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?we.setTextureCube(e,0):e.isData3DTexture?we.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?we.setTexture2DArray(e,0):we.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,B.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ta._getDrawingBufferColorSpace(e),t.unpackColorSpace=ta._getUnpackColorSpace()}},Sm=16384,Cm=5.2;function wm(e){let t=document.createElement(`canvas`);t.width=768,t.height=96;let n=t.getContext(`2d`);for(let t=0;t<8;t++)for(let r=0;r<13;r++){let r=96*t+12+72*e(),i=7+56*e(),a=(e()-.5)*23,o=1.3+1.9*e(),s=n.createLinearGradient(r,96,r,i);s.addColorStop(0,`#353535`),s.addColorStop(.6,`#929292`),s.addColorStop(1,`#f2f2f2`),n.fillStyle=s,n.globalAlpha=.72+e()*.28,n.beginPath(),n.moveTo(r-o,96),n.quadraticCurveTo(r-o*.72,i+19,r+a,i),n.quadraticCurveTo(r+o*.72,i+19,r+o,96),n.fill()}let r=new zc(t);return r.premultiplyAlpha=!0,r}function Tm(e,t){let n=new Uu;n.setAttribute(`position`,new Y([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),n.setAttribute(`normal`,new Y([0,1,0,0,1,0,0,1,0,0,1,0],3)),n.setIndex([0,1,2,2,1,3]);let r=new Float32Array(Sm*4),i=new Float32Array(Sm*4),a=971,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<Sm;e++){let t=e*4,n=o()*Math.PI*2,a=.018+.009*o();r[t]=(e*.754877666+.005*o())%1*Cm,r[t+1]=(e*.569840291+.005*o())%1*Cm,r[t+2]=.019+.014*o(),r[t+3]=8*o(),i[t]=a*Math.cos(n),i[t+1]=a*Math.sin(n),i[t+2]=.012*(o()-.34),i[t+3]=.014*(o()-.53)}n.setAttribute(`grassRoot`,new nc(r,4)),n.setAttribute(`grassShape`,new nc(i,4));let s=new K,c=new Float32Array(64),l=wm(o),u=new Il({map:t,side:2,transparent:!0,forceSinglePass:!0,depthWrite:!1});u.onBeforeCompile=e=>{e.uniforms.grassFocus={value:s},e.uniforms.footprints={value:c},e.uniforms.grassAtlas={value:l},e.vertexShader=`
      attribute vec4 grassRoot, grassShape;
      uniform vec2 grassFocus;
      uniform vec4 footprints[16];
      varying vec4 vBlade;
    `+e.vertexShader.replace(`#include <begin_vertex>`,`
      const float span = ${Cm};
      vec2 root = grassRoot.xy + span * floor((grassFocus - grassRoot.xy) / span + .5);
      vec2 delta = root - grassFocus;
      float fade = 1. - smoothstep(1.2, 6.6, dot(delta, delta));
      fade *= 1. - smoothstep(9., 15., distance(cameraPosition, vec3(root.x, 0., root.y)));
      vec2 blade = root + (grassShape.xy * position.x + grassShape.zw * position.y) * step(.001, fade);
      float pressure = 0.;
      vec2 push = vec2(0.);
      for (int i = 0; i < 16; ++i) {
        vec4 p = footprints[i];
        if (p.w <= 0.) break;
        vec2 offset = root - p.xy;
        float load = p.w * (1. - smoothstep(.09, 1., dot(offset,offset)*p.z));
        if (load > pressure) {
          pressure = load;
          push = offset * .135;
        }
      }
      blade += push * pressure * position.y;
      vec3 transformed = vec3(blade.x, position.y * grassRoot.z * (1.-.81*pressure) - .0001, blade.y);
      vMapUv = vec2(.5) + (root + grassShape.xy * position.x) / vec2(${128*d}, -${72*d});
      vBlade = vec4((floor(grassRoot.w) + .5 + .5 * position.x) / 8., position.y, fade, fract(grassRoot.w) * (1.-.72*pressure));
    `),e.fragmentShader=`varying vec4 vBlade; uniform sampler2D grassAtlas;
`+e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
 normal *= faceDirection;`).replace(`#include <map_fragment>`,`
        #include <map_fragment>
        vec4 tuft = texture2D(grassAtlas, vBlade.xy);
        if(tuft.a < .012) discard;
        diffuseColor.a *= vBlade.z * tuft.a * smoothstep(.0, .22, vBlade.y) * .94;
        float paint = smoothstep(.3, .73, diffuseColor.r);
        float tip = tuft.r / max(.012, tuft.a);
        float shade = (.46 + 1.1 * tip) * (.78 + .44 * vBlade.w);
        float glint = smoothstep(.67, .94, tip) * max(0., vBlade.w - .5);
        diffuseColor.rgb *= mix(vec3(1.12, 1., .94) * shade, vec3(.85 + .22 * tip), paint);
        diffuseColor.rgb += vec3(.15, .18, .12) * glint * (1. - paint);
      `)};let f=new Rs(n,u);return f.name=`turf-blades`,f.frustumCulled=!1,f.receiveShadow=!0,f.renderOrder=-1,e.add(f),{mesh:f,focus:s,footprints:c}}function Em(e){if(e?.p&&!e.showBall)return e.showcase?e.p[e.controlled]:e.p[e.carrier>=0?e.carrier:e.air?.id]??e.ball}function Dm(e,t){let n;return(r,i,a,o)=>{let s=i&&a>0&&t&&Em(r);if(!s){n&&(n.mesh.visible=!1);return}let c=!r.showcase&&r.contact,{x:l,z:u}=s;if(c){let e=h(c.time/.42);l+=(c.cx-l)*e,u+=(c.cz-u)*e}n??=Tm(e,t),o?n.footprints.set(o):n.footprints.fill(0),n.mesh.visible=!0,n.mesh.geometry.instanceCount=a>1?Sm:9216,n.focus.set((l-50)*d,u*d)}}function Om(e){let t=new Su(0xc9deff,0xb3a48a,1),n=new Vu(0xffefd9,2.32),r=new Vu(0xc8e2ff,1.36),i=new Vu(0xffdaa1,1.05);r.position.set(19,21,-38),e.add(t,n,n.target,r,i,i.target),e.fog=new $a(2373461,.00465),n.castShadow=!0,n.shadow.mapSize.set(1536,1536),n.shadow.bias=-12e-5;let a=new q(-19,36,32),o=new q(a.z,0,-a.x).normalize(),s=new q().crossVectors(a,o).normalize(),c=new q;return(e,l,u,d,f,p,m=!1)=>{let h=m?64:f?p?3.5:10:29,g=n.shadow.camera;if(g.right!==h&&(Object.assign(g,{left:-h,right:h,bottom:-h,top:h,near:.25,far:128}),g.updateProjectionMatrix(),n.shadow.normalBias=f?.004:.018,n.shadow.radius=f?2.4:1.35),t.intensity=f?.97:1.1,n.intensity=f?2.48:2.36,r.intensity=f?1.12:1.29,p)n.position.set(d.x+5.2,6.3,d.z-4.8),n.target.position.copy(d);else{let t=h*2/n.shadow.mapSize.x,r=n.target.position.set(e,0,l);for(let e of[o,s]){let n=r.dot(e);r.addScaledVector(e,Math.round(n/t)*t-n)}n.position.copy(r).addScaledVector(a,m?1.5:1)}i.visible=!!f,f&&(c.copy(d).sub(u).normalize(),i.target.position.copy(d),i.position.copy(d).addScaledVector(c,9),i.position.y=d.y+4.6)}}var km=(...e)=>new q(...e);function Am(e,t,n){let r=new ma(2,2,{depthBuffer:!0,stencilBuffer:!1});r.depthTexture=new Bc(2,2,Gn);let i=new eo,a=new zu(-1,1,1,-1,0,1),o={rgb:{value:r.texture},depth:{value:r.depthTexture},pixel:{value:new K},near:{value:t.near},far:{value:t.far},focus:{value:5},aperture:{value:5},ratio:{value:1}},s=new Ml({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 coords;
 void main(){coords=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 coords;
 uniform sampler2D rgb,depth;
 uniform vec2 pixel;
 uniform float near,far,focus,aperture,ratio;
 float dist(vec2 uv){return near*far/(far-texture2D(depth,uv).x*(far-near));}
 float radius(float z){return clamp((1.-focus/z)*aperture,-aperture,aperture);}
 void main(){
   vec2 uv=coords;
   float z=dist(uv),r=radius(z),s=abs(r);
   vec3 raw=texture2D(rgb,uv).rgb;
   vec3 outc=raw;
   if(s>.64){
     // Break up repeated rings around rows of lamps with a screen-locked
     // rotation. An identical replay frame always resolves the same pixels.
     float a=6.2831853*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
     vec2 v=vec2(cos(a),sin(a));
     float weight=1.;
     vec3 light=raw;
     for(int i=0;i<18;i++){
       v=mat2(-.7373689,.6754903,-.6754903,-.7373689)*v;
       vec2 at=uv+v*sqrt((float(i)+.5)/18.)*s*pixel*vec2(1.06,1.);
       float tap=dist(at);
       vec3 col=texture2D(rgb,at).rgb;
       float l=dot(col,vec3(.2126,.7152,.0722));
       float k=(1.+l*1.7)*(r>0.?smoothstep(-.12,.3,radius(tap)):1.);
       weight+=k;light+=col*k;
     }
     outc=mix(raw,light/weight,smoothstep(.6,1.65,s));
   }else{
     vec3 a=texture2D(rgb,uv+pixel*vec2(.6,0.)).rgb+texture2D(rgb,uv-pixel*vec2(.6,0.)).rgb;
     vec3 b=texture2D(rgb,uv+pixel*vec2(0.,.6)).rgb+texture2D(rgb,uv-pixel*vec2(0.,.6)).rgb;
     outc=.73*raw+.0675*(a+b);
   }
   float l=dot(outc,vec3(.2126,.7152,.0722));
   outc=mix(vec3(l),outc,1.058);
   outc*=mix(vec3(.87,.95,1.14),vec3(1.10,1.01,.90),smoothstep(.01,.7,l));
   outc=outc*1.082/(.978+.115*max(outc,vec3(0.)));
   vec2 d=uv-.5;
   outc*=1.-.40*smoothstep(.12,.60,dot(d,d));
   gl_FragColor=vec4(max(vec3(0.),outc),1.);
   #include <colorspace_fragment>
 }`}),c=new Rs(new bl(2,2),s);return c.frustumCulled=!1,i.add(c),(s,c)=>{let l=e.domElement.width,u=e.domElement.height;r.setSize(l,u),o.pixel.value.set(1/l,1/u),o.focus.value=s,o.aperture.value=c*m(u/820,.65,1.55),e.setRenderTarget(r),e.render(n,t),e.setRenderTarget(null),e.render(i,a)}}function jm(e,t,n,r,i){let a=n<1,o=e.showcase,s=!!e.air&&e.carrier<0,c=e.returnFocus||(e.air?.playBall===`pick`&&!e.air.beaten?e.air.meet:null),l=c||e.air||e.reception,u=c?e.air.t-c.duration:l?Se(e,l):0,f=!o&&l&&l.style&&(l.style!==`chest`||!!c||!!e.returning)&&u>=-.53&&(!e.air||l.duration-e.air.t<=.53),p=e.p[o?e.controlled:f?l.id:Math.max(0,e.carrier)],g=e.time+e.after,_=!o&&Be[e.off]?.run,v=_&&e.carrier===5&&e.handoffAt?h((g-e.handoffAt)/.26):1,y=p.x+(1-v)*(e.p[0].x-p.x),b=p.z+(1-v)*(e.p[0].z-p.z),x=(y-50)*d,S=b*d;if(o){let t=r.angle,i=r.range;if(e.showBall){let e=Math.max(a?.98:.405,i*(a?.29:.129)),n=km(7.2,.087,5.3);return{eye:n.clone().add(km(Math.cos(t)*e,(r.height-.21)*.114,Math.sin(t)*e)),look:n,zoom:22.5,blur:9.5,shot:`leather`}}let o=i*(a||n>2?1.13:1),s=.91+.576*h((6.7-i)/3.43);return{eye:km(x+Math.cos(t)*o,r.height,S+Math.sin(t)*o),look:km(x,s,S),zoom:22.5,blur:8.2,shot:`profile`}}let C=i??(S<-.3?-1:1);if(s&&!f){let n=e.ball,r=km((n.x-50)*d,n.y*d,n.z*d),i=t===4,o=e.air,s=o.x-o.start.x,c=o.z-o.start.z,l=Math.hypot(s,c)||1,u=i?km(-s*5.5/l,1.3,-c*5.5/l):km(-6,2.3,10.3*C),f=h(o.t/o.duration),p=r.clone().add(km(.62*s/l,-f*.23,.62*c/l));return{eye:r.clone().add(u),look:p,zoom:(a?37:22)+f*7,blur:i?7.5:5.4,shot:`spiral`}}let w=e.contact,T=w?h((w.time-.095)/.44):0,E=(c||e.returning?-.2:.2)*h((n-.5)/.35),D=f&&l.style===`jump`?h((u+.45)/.32)*(1-h((u-.04)/.36)):0,O=f&&l.style===`dive`?h((u+.34)/.45)*(l.touched?1:1-h((u-ve)/(ye-ve))):0,k=km(x+E,.99-.59*T+.33*D-.53*O,S);if(O&&(k.x+=O*(.23*Math.cos(l.run)-E),k.z+=O*.23*Math.sin(l.run)),w){let e=m(w.time/.42,0,1),t=e*e*e*(10+e*(6*e-15));k.x+=t*((w.cx-p.x)*d*.71-E),k.z+=t*(w.cz-p.z)*d*.71}let A=t===4?2.46-.13*Math.sin(g*.53):(e.carrier===0&&!_?1.2:.93)+.21*Math.sin(.79*g),j=(t===4?25:22)+(a?15:0)+3.4*D,M=a?1.28/(Math.tan(j*Math.PI/360)*Math.max(.36,n)):0,N=Math.max(t===4?6.3:7.4,M)+.84*T,P=km(Math.cos(A),0,C*Math.sin(A)),F=h((14-Math.abs(y-e.spot))/10)*h((12-Math.abs(b-e.hash))/8),I=t===3?F*(e.carrier===0&&!_?2.6:5.9):0;return{eye:km(x+N*P.x,1.24+.19*Math.sin(.48*g)+.36*T+I-.26*O,S+N*P.z),look:k,zoom:j+T*1.7,blur:6.5,shot:e.carrier===0?`pocket`:`run`}}function Mm(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function Nm(e){let t=new Map,n=new Map,r=e.clone();return Pm(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function Pm(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Pm(e.children[r],t.children[r],n)}var Fm=class extends mu{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Hm(e)}),this.register(function(e){return new Um(e)}),this.register(function(e){return new Wm(e)}),this.register(function(e){return new $m(e)}),this.register(function(e){return new eh(e)}),this.register(function(e){return new th(e)}),this.register(function(e){return new Km(e)}),this.register(function(e){return new qm(e)}),this.register(function(e){return new Jm(e)}),this.register(function(e){return new Ym(e)}),this.register(function(e){return new Vm(e)}),this.register(function(e){return new Xm(e)}),this.register(function(e){return new Gm(e)}),this.register(function(e){return new Qm(e)}),this.register(function(e){return new Zm(e)}),this.register(function(e){return new zm(e)}),this.register(function(e){return new nh(e,Rm.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new nh(e,Rm.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new rh(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Hu.extractUrlBase(e);a=Hu.resolveURL(t,this.path)}else a=Hu.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new _u(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===ih){try{a[Rm.KHR_BINARY_GLTF]=new sh(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Rm.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Nh(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Rm.KHR_MATERIALS_UNLIT:a[t]=new Bm;break;case Rm.KHR_DRACO_MESH_COMPRESSION:a[t]=new ch(i,this.dracoLoader);break;case Rm.KHR_TEXTURE_TRANSFORM:a[t]=new lh;break;case Rm.KHR_MESH_QUANTIZATION:a[t]=new uh;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Im(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Lm(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Rm={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},zm=class{constructor(e){this.parser=e,this.name=Rm.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new J(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],ti);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new Vu(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Ru(s),o.distance=c;break;case`spot`:o=new Iu(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),Th(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Bm=class{constructor(){this.name=Rm.KHR_MATERIALS_UNLIT}getMaterialType(){return Es}extendParams(e,t,n){let r=[];e.color=new J(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],ti),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ei))}return Promise.all(r)}},Vm=class{constructor(e){this.parser=e,this.name=Rm.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Lm(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Hm=class{constructor(e){this.parser=e,this.name=Rm.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Lm(this.parser,e,this.name)===null?null:Fl}extendMaterialParams(e,t){let n=Lm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new K(e,e)}return Promise.all(r)}},Um=class{constructor(e){this.parser=e,this.name=Rm.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Lm(this.parser,e,this.name)===null?null:Fl}extendMaterialParams(e,t){let n=Lm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Wm=class{constructor(e){this.parser=e,this.name=Rm.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Lm(this.parser,e,this.name)===null?null:Fl}extendMaterialParams(e,t){let n=Lm(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Gm=class{constructor(e){this.parser=e,this.name=Rm.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Lm(this.parser,e,this.name)===null?null:Fl}extendMaterialParams(e,t){let n=Lm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Km=class{constructor(e){this.parser=e,this.name=Rm.KHR_MATERIALS_SHEEN}getMaterialType(e){return Lm(this.parser,e,this.name)===null?null:Fl}extendMaterialParams(e,t){let n=Lm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new J(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],ti)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ei)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},qm=class{constructor(e){this.parser=e,this.name=Rm.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Lm(this.parser,e,this.name)===null?null:Fl}extendMaterialParams(e,t){let n=Lm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Jm=class{constructor(e){this.parser=e,this.name=Rm.KHR_MATERIALS_VOLUME}getMaterialType(e){return Lm(this.parser,e,this.name)===null?null:Fl}extendMaterialParams(e,t){let n=Lm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new J().setRGB(i[0],i[1],i[2],ti),Promise.all(r)}},Ym=class{constructor(e){this.parser=e,this.name=Rm.KHR_MATERIALS_IOR}getMaterialType(e){return Lm(this.parser,e,this.name)===null?null:Fl}extendMaterialParams(e,t){let n=Lm(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Xm=class{constructor(e){this.parser=e,this.name=Rm.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Lm(this.parser,e,this.name)===null?null:Fl}extendMaterialParams(e,t){let n=Lm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new J().setRGB(i[0],i[1],i[2],ti),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ei)),Promise.all(r)}},Zm=class{constructor(e){this.parser=e,this.name=Rm.EXT_MATERIALS_BUMP}getMaterialType(e){return Lm(this.parser,e,this.name)===null?null:Fl}extendMaterialParams(e,t){let n=Lm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},Qm=class{constructor(e){this.parser=e,this.name=Rm.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Lm(this.parser,e,this.name)===null?null:Fl}extendMaterialParams(e,t){let n=Lm(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},$m=class{constructor(e){this.parser=e,this.name=Rm.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},eh=class{constructor(e){this.parser=e,this.name=Rm.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},th=class{constructor(e){this.parser=e,this.name=Rm.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},nh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},rh=class{constructor(e){this.name=Rm.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==mh.TRIANGLES&&e.mode!==mh.TRIANGLE_STRIP&&e.mode!==mh.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new _a,n=new q,a=new qi,s=new q(1,1,1),c=new uc(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new nc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Jo,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new nc(t.array,t.itemSize,t.normalized))}Wa.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},ih=`glTF`,ah=12,oh={JSON:0x4e4f534a,BIN:5130562},sh=class{constructor(e){this.name=Rm.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ah),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ih)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-ah,i=new DataView(e,ah),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===oh.JSON){let r=new Uint8Array(e,ah+a,t);this.content=n.decode(r)}else if(r===oh.BIN){let n=ah+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},ch=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Rm.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=yh[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=yh[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=hh[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,ti,n)})})}},lh=class{constructor(){this.name=Rm.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},uh=class{constructor(){this.name=Rm.KHR_MESH_QUANTIZATION}},dh=class extends Wl{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},fh=new qi,ph=class extends dh{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return fh.fromArray(i).normalize().toArray(i),i}},mh={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},hh={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gh={9728:Pn,9729:Ln,9984:Fn,9985:Rn,9986:In,9987:zn},_h={33071:Mn,33648:Nn,10497:jn},vh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yh={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},bh={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},xh={CUBICSPLINE:void 0,LINEAR:Kr,STEP:Gr},Sh={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Ch(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Pl({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function wh(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Th(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Eh(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Dh(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Oh(e){let t,n=e.extensions&&e.extensions[Rm.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+kh(n.attributes):e.indices+`:`+kh(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+kh(e.targets[n]);return t}function kh(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Ah(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function jh(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var Mh=new _a,Nh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Im,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new bu(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Gu(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _u(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return wh(i,a,r),Th(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Rm.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Hu.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=vh[r.type],t=hh[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Po(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=vh[r.type],o=hh[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Yo(f,u/s),t.cache.add(n,c)),p=new Qo(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Po(f,a,d);if(r.sparse!==void 0){let t=vh.SCALAR,n=hh[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Po(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=gh[n.magFilter]||1006,t.minFilter=gh[n.minFilter]||1008,t.wrapS=_h[n.wrapS]||1e3,t.wrapT=_h[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new da(e);t.needsUpdate=!0,n(t)}),t.load(Hu.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),Th(e,a),e.userData.mimeType=a.mimeType||jh(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Rm.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Rm.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Rm.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new jc,is.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new _c,is.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Pl}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Rm.KHR_MATERIALS_UNLIT]){let e=r[Rm.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new J(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],ti),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ei)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||Sh.OPAQUE;if(l===Sh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===Sh.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==Es&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new K(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==Es&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==Es){let e=i.emissiveFactor;o.emissive=new J().setRGB(e[0],e[1],e[2],ti)}return i.emissiveTexture!==void 0&&a!==Es&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ei)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Th(n,i),t.associations.set(n,{materials:e}),i.extensions&&wh(r,n,i),n})}createUniqueName(e){let t=sd.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Rm.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Fh(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Oh(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Rm.KHR_DRACO_MESH_COMPRESSION]?i(o):Fh(new Jo,o,t),o.mode===mh.TRIANGLE_STRIP?e=e.then(e=>Mm(e,1)):o.mode===mh.TRIANGLE_FAN&&(e=e.then(e=>Mm(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Ch(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===mh.TRIANGLES||u.mode===mh.TRIANGLE_STRIP||u.mode===mh.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Xs(l,f):new Rs(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===mh.LINES)d=new kc(l,f);else if(u.mode===mh.LINE_STRIP)d=new Tc(l,f);else if(u.mode===mh.LINE_LOOP)d=new Ac(l,f);else if(u.mode===mh.POINTS)d=new Ic(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&Dh(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),Th(d,i),u.extensions&&wh(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&wh(r,c[0],i),c[0];let l=new Ga;i.extensions&&wh(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new Pu(Ki.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new zu(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Th(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new _a;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new tc(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new cu(i,void 0,l);return Th(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,Mh)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new q().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Zs:t.length>1?new Ga:t.length===1?t[0]:new Wa,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Th(o,i),i.extensions&&wh(n,o,i),i.matrix!==void 0){let e=new _a;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Ga;n.name&&(i.name=r.createUniqueName(n.name)),Th(i,n),n.extensions&&wh(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(Nm(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof is||e instanceof da)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}bh[i.path]===bh.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(bh[i.path]){case bh.weights:l=ru;break;case bh.rotation:l=au;break;case bh.translation:case bh.scale:l=su;break;default:l=n.itemSize===1?ru:su}let u=r.interpolation===void 0?Kr:xh[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+bh[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Ah(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof au?ph:dh)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ph(e,t,n){let r=t.attributes,i=new go;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new q(t[0],t[1],t[2]),new q(a[0],a[1],a[2])),e.normalized){let t=Ah(hh[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new q,t=new q;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Ah(hh[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Bo;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Fh(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=yh[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return ta.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ta.workingColorSpace}" not supported.`),Th(e,t),Ph(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Eh(e,t.targets,n)})}var Ih=2*Math.PI,Lh=(...e)=>new q(...e),Rh=`#f2f2eb`;function zh(e,t,n){let r=new Jo;return r.setAttribute(`position`,new Y(e,3)),r.setAttribute(`uv`,new Y(t,2)),r.setIndex(n),r.computeVertexNormals(),r}function Bh(e,t=18,n){let r=[],i=[],a=[],o=e[0][0],s=e.at(-1)[0];for(let[c,[l,u,d,f=0,p=0]]of e.entries())for(let e=0;e<=t;e++){let m=(e/t-.25)*Ih,h=[p+u*Math.sin(m),l,f+d*Math.cos(m)];n?.(h,m,c),r.push(...h),i.push(e/t,(l-o)/(s-o));let g=c*(t+1)+e;g+t+1,c&&e<t&&a.push(g-t-1,g-t,g,g-t,g+1,g)}let c=zh(r,i,a),l=c.attributes.normal;for(let e=0;e<l.count;e+=t+1){let n=Lh().fromBufferAttribute(l,e).add(Lh().fromBufferAttribute(l,e+t)).normalize();l.setXYZ(e,n.x,n.y,n.z),l.setXYZ(e+t,n.x,n.y,n.z)}return c}function Vh(e,t,n=10){return new Cl(new tl(e.map(e=>Lh(...e)),!1,`catmullrom`,.35),n,t,6,!1)}function Hh(e,t,n,r,i,a,o=10){return new Sl(.5,o,Math.max(5,Math.round(o*.65))).scale(r,i,a).translate(e,t,n)}function Uh(e){let t=[],n=[],r=[],i=[],a=[];for(let[o,s]of e){let e=t.length/3,c=new J(s);t.push(...o.attributes.position.array),n.push(...o.attributes.normal.array),r.push(...o.attributes.uv.array);for(let e=0;e<o.attributes.position.count;e++)a.push(c.r,c.g,c.b);for(let t of o.index.array)i.push(t+e)}let o=new Jo;for(let[e,i,s]of[[`position`,t,3],[`normal`,n,3],[`uv`,r,2],[`color`,a,3]])o.setAttribute(e,new Y(i,s));return o.setIndex(i),o}function Wh(e,t,n,r=!0){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=new zc(i);return a.anisotropy=4,r&&(a.colorSpace=ei),a}function Gh(){let e=Wh(128,128,(e,t,n)=>{e.fillStyle=`#949494`,e.fillRect(0,0,t,n);for(let r=0;r<n;r+=4)for(let n=r%8?0:2;n<t;n+=4)e.fillStyle=`#474747`,e.fillRect(n,r,2,3),e.fillStyle=`#c0c0c0`,e.fillRect(n+1,r+1,2,1)},!1);return e.wrapS=e.wrapT=jn,e.repeat.set(9,5),e}var Kh=[`M9 0H47L56 9V91L47 100H9L0 91V9ZM17 17V83H39V17Z`,`M9 12L24 0H40V84H52V100H7V84H22V21L9 29Z`,`M0 9L9 0H47L56 9V44L17 72V83H39V74H56V100H0V64L39 36V17H17V29H0Z`,`M0 10L10 0H46L56 10V41L48 49L56 57V90L46 100H10L0 90V72H17V83H39V58H20V42H39V17H17V28H0Z`,`M1 53L28 0H49V57H56V73H49V100H32V73H1ZM17 57H32V24Z`,`M0 0H56V17H17V38H46L56 48V90L46 100H10L0 90V72H17V83H39V55H0Z`,`M9 0H47L56 9V26H39V17H17V39H47L56 48V91L47 100H9L0 91V9ZM17 55V83H39V55Z`,`M0 0H56V16L28 100H10L38 17H17V30H0Z`,`M9 0H47L56 9V41L48 50L56 59V91L47 100H9L0 91V59L8 50L0 41V9ZM17 17V42H39V17ZM17 58V83H39V58Z`,`M9 0H47L56 9V91L47 100H9L0 91V74H17V83H39V60H9L0 51V9ZM17 17V44H39V17Z`];function qh(e,t,n){let r=e.createLinearGradient(0,t,0,t+n);return r.addColorStop(0,`#fff1cb`),r.addColorStop(.26,`#ebd3a7`),r.addColorStop(.6,`#d8bf91`),r.addColorStop(.91,`#ecd6ad`),r.addColorStop(1,`#b6a891`),r}function Jh(e,t,n,r,i,a){let o=String(qe[t]);e.save(),e.translate(n-(o.length*66-10)*i*.5,r),e.scale(i,i);for(let t of o){let n=new Path2D(Kh[+t]);if(e.lineJoin=`round`,e.strokeStyle=`#0007`,e.lineWidth=6,e.stroke(n),e.strokeStyle=a?`#fff1cb`:`#c3d7eb`,e.lineWidth=3.8,e.stroke(n),e.fillStyle=a?qh(e,0,100):`#101e39`,e.fill(n,`evenodd`),a&&i>1){e.save(),e.clip(n,`evenodd`),e.strokeStyle=`#fff4d72b`,e.lineWidth=.45,e.beginPath();for(let t=-38;t<100;t+=1.6)e.moveTo(0,t),e.lineTo(56,t+38);e.stroke(),e.restore()}e.setLineDash([.8,.65]),e.lineWidth=.6,e.strokeStyle=a?`#817766`:`#475c77`,e.stroke(n),e.setLineDash([]),e.translate(66,0)}e.restore()}function Yh(e,t){return Wh(1024,512,(n,r,i)=>{n.fillStyle=t?`#191b22`:`#eceef0`,n.fillRect(0,0,r,i);function a(e,t,r){n.beginPath();for(let[t,r]of e)n.lineTo(t,r);n.strokeStyle=r,n.lineWidth=t,n.stroke()}for(let i of[256,768]){let o=i>500;n.fillStyle=t?`#21232a`:`#fcfcfb`,n.fillRect(i-184,0,368,91),a([[i-200,147],[i-152,91],[i+152,91],[i+200,147]],3,`#0004`);for(let e of[-1,1]){let t=i+167*e;a([[t+e*23,494],[t,228],[t+33*e,150]],4,`#0004`),a([[t+e*23,494],[t,228],[t+33*e,150]],1,`#fff3`)}if(o)n.fillStyle=t?`#171a20`:`#f1f2f5`,n.fillRect(i-122,60,244,58),n.strokeStyle=`#0003`,n.strokeRect(i-122,60,244,58),n.fillStyle=t?qh(n,65,41):`#14213a`,n.textAlign=`center`,n.font=`900 51px Barlow,sans-serif`,n.fillText(Je[e],i,104,211);else{let e=[[i-78,20],[i,103],[i+78,20]];a(e,19,t?`#0c0d11`:`#192542`),a(e,12,t?`#302e2c`:`#fdfdfa`),a(e,1.5,`#ffffff40`)}Jh(n,e,i,o?133:120,o?2.13:2.04,t),a([[0,492],[r,492]],4,`#0004`)}for(let e=0;e<512;e+=4)for(let t=e%8?1:3;t<r;t+=4)n.fillStyle=`#06091132`,n.fillRect(t,e,1.7,2),n.fillStyle=`#ffffff17`,n.fillRect(t+1,e+2,1.4,1)})}function Xh(){return Bh([[.016,.146,.102],[.023,.167,.112],[.037,.17,.114],[.052,.158,.111],[.069,.162,.112],[.079,.166,.114],[.095,.156,.11],[.119,.155,.112],[.131,.161,.116],[.145,.155,.113],[.162,.16,.117],[.179,.154,.117],[.205,.16,.118],[.232,.162,.12],[.265,.169,.123],[.313,.183,.13,.005],[.357,.194,.137,.007],[.405,.207,.144,.009],[.449,.222,.149,.008],[.497,.242,.143,.002],[.534,.25,.135],[.557,.236,.12],[.576,.209,.105],[.594,.131,.089],[.608,.093,.075],[.604,.072,.064]],40,(e,t,n)=>{let r=n<13?.0075:.002;e[1]+=Math.sin(t*3+n*.19)*r+Math.cos(t+.12*n)*r*.62,e[2]+=Math.abs(Math.sin(t*2))**2*Math.cos(t)*.014,n>19&&(e[1]-=.061*Math.max(0,Math.cos(t))**9*(n-19)/6),e[2]+=r*.27*Math.sin(t*7+n*.94)})}function Zh(e){let t=e.attributes.position,n=e.attributes.normal;for(let e=0;e<t.count;e++){let r=t.getX(e),i=(t.getZ(e)-.033)/.061,a=.149*Math.exp(-i*i);t.setX(e,r*(1-a));let o=n.getX(e)/(1-a),s=Lh(o,n.getY(e),n.getZ(e)-r*o*2*i*a/.061).normalize();n.setXYZ(e,s.x,s.y,s.z)}return e}function Qh(e,t){let n=e.attributes.position,r=[0,n.getY(0),.057],i=[.5,.5],a=[];for(let e=0;e<t;e++)r.push(n.getX(e),n.getY(e),n.getZ(e)),i.push(.5+n.getX(e)/.1,.5+(n.getZ(e)-.057)/.3),a.push(0,1+(e+1)%t,1+e);return zh(r,i,a)}var $h;function eg(){if($h)return $h;let e=[];function t(t,n,r,i,a){let o=t.attributes.uv;for(let e=0;e<o.count;e++)o.setXY(e,(n+o.getX(e)*i)/512,1-(r+(1-o.getY(e))*a)/512);e.push([t.scale(.001,.001,.001),`#23252d`])}t(Bh([[-18,33,2,2],[-12,42,11,1],[-5,44,16,1],[8,45,21,1],[23,44,25,1],[35,42,28,0],[47,38,26,0],[51,37,25,0],[53,38,26,0],[64,36,25,0],[78,30,21,0],[91,.1,.1,0]],16,(e,t,n)=>{if(n<3){let r=Math.round((t/Ih+.25)*16),i=Math.min(r,16-r),a=[1,.9,.46][n];e[0]+=((i-4)*10.7-.45-e[0])*a;let o=[8,16,11,17,11,15,9,13,6][i];e[1]=[-o,-o*.5,1][n];let s=i%2?[5,12,16]:[5,10.8,14.6],c=i===0||i===8?1:(r<8?1:-1)*s[n];e[2]+=(c-e[2])*a}else n<7&&(e[2]+=Math.cos(t)*Math.cos(.3*(e[0]+11))*.68)}),4,4,504,276);function n(e,n=!1){let r=e.reverse(),i=[0],a=r.map((e,t)=>{t&&i.push(i[t-1]+Lh(...e).distanceTo(Lh(...r[t-1])));let n=Lh(...r[t+1]??e).sub(Lh(...r[t-1]??e)).normalize(),a=Lh(1,0,0).cross(n).normalize();return[Lh().crossVectors(n,a),a]}),o=Bh(i.map(e=>[e,1,1]),n?10:8,(e,t,n)=>{let[i,o,s,c]=r[n],[l,u]=a[n];Lh(i,o,s).addScaledVector(l,c*Math.sin(t)).addScaledVector(u,c*.98*Math.cos(t)).toArray(e)});n?t(o,244,288,264,220):t(o,4,288,232,220)}for(let e=0;e<4;e++){let t=e*21-32,r=-67+7*Math.abs(e-1),i=[0,-.66,.8,2.26][e],a=[10.25,10.5,10.1,9.4][e],o=r*.42-13,s=[[t*.84,20,0,12],[t,0,0,11.2],[t,-15,0,10.65],[t,-20,1,10.1],[t,o+4,8,10.45],[t,o,12,10.1],[t+i*.5,o-4,16,9.55],[t+i*.85,r+6,26,a*.95],[t+i,r,33,a],[t+i,r-5.3,38,a*.7],[t+i,r-6.9,39.65,a*.36],[t+i,r-7.3,40.1,.15]],c=[.2,.074,0,0][e];if(c)for(let e of[5,3]){let t=e===5?c*.8:c,n=Math.sin(t),r=Math.cos(t),[,i,a]=s[e];for(let t=e+1;t<s.length;t++){let e=s[t][1]-i,o=s[t][2]-a;s[t][1]=i+r*e+n*o,s[t][2]=a-n*e+r*o}}n(s)}n([[-22,56,0,17],[-36,40,7,18],[-46,28,13,17.8],[-49,20,19,16.2],[-50,13,25,14.1],[-49,7,30,14.6],[-48,2,33,13.15],[-45,-10,40,14.6],[-42,-18,45,10.3],[-41,-21.1,47.4,5.4],[-41,-21.6,48,.15]],!0);let r=Uh(e),i=r.clone().scale(-1,1,1),a=i.index.array;for(let e=0;e<a.length;e+=3){let t=a[e];a[e]=a[e+1],a[e+1]=t}return $h={glove:r,otherGlove:i}}function tg(){return Wh(512,512,(e,t,n)=>{e.fillStyle=`#784f00`,e.fillRect(0,0,t,n),e.lineJoin=e.lineCap=`round`;function r(t,n,r,i=!1){e.strokeStyle=r,e.lineWidth=n,i&&e.setLineDash([3.1,2.5]),e.stroke(new Path2D(t)),i&&e.setLineDash([])}function i(e){r(e,5,`#362300`),r(e,2.7,`#967100`),r(e,1.2,`#eacd31`,!0)}function a(t,n,r,i,a){e.fillStyle=a?`#e2a900`:`#ad7800`;let o=a?5:4;for(let s=0;s<i;s+=o){let i=s%(o*2)?o*.5:0;for(let c=0;c<r;c+=o)e.fillRect(t+c+i,n+s,a?2.5:1.6,a?2.25:1.1)}}function o(t){e.fillStyle=`#926700`,e.fill(new Path2D(t)),r(t,3.3,`#422d00`),r(t,1.1,`#ecc811`,!0)}o(`M304 149Q367 132 413 144L368 153L304 165Z`),o(`M301 202Q366 178 446 202L434 219Q364 203 305 223Z`),a(0,0,512,512,!1),a(19,92,216,178,!0);for(let e of[`M21 76Q92 138 62 212L34 246`,`M211 98Q127 126 112 158T62 213`,`M32 246Q139 212 217 186`,`M230 98L226 203Q222 231 209 245`,`M273 234Q298 172 290 113`,`M334 236Q343 190 337 185`,`M395 240L398 185`,`M458 233Q440 184 461 120`,`M465 132Q398 154 361 162T286 180`,`M294 197Q375 161 458 197`])i(e);r(`M462 133Q397 154 361 162`,4.5,`#e9edbf`),r(`M419 147L396 163L376 161`,3.3,`#d2c09f`),r(`M0 130Q128 133 256 130T512 130`,10,`#593100`),r(`M0 130Q128 133 256 130T512 130`,4.1,`#dee1a1`),i(`M0 117Q128 120 256 117T512 117`);for(let[t,n]of[[4,232],[244,264]]){e.save(),e.translate(t,288),e.scale(n/232,1),o(`M144 49L146 21Q176 14 202 19L201 50L174 59Z`),o(`M143 108L145 81Q174 89 202 81L201 108Q165 117 143 108Z`),o(`M143 181Q174 188 202 181L194 204L154 204Z`),a(7,3,99,185,!0),i(`M8 4L8 171Q9 195 35 209`),i(`M108 4L108 173Q108 199 82 209`),i(`M133 4L138 120L128 166Q124 195 148 205`),i(`M211 4L207 119L219 165Q225 192 199 205`);for(let e of[71,119,167]){let t=`M129 `+e+`q44 12 91 0`;r(t,9,`#452c00`),r(t,2,`#976500`)}r(`M210 39L207 107L213 139`,4,`#ebdf75`),r(`M140 148L143 137M150 149L152 139`,3,`#d9c33e`),e.restore()}},!1)}function ng(e=Gh()){return{geometry:Bh([[-19,.1,.1],[-18.6,22,23],[-16,28,31],[-12.2,31.2,35.7],[6,30.7,37.7],[11.7,31.6,38.1],[13.3,31.3,37.8],[14.6,32.3,39.2],[29.4,32.5,39.6],[31,33.2,40.2],[49,34.7,41.5],[66,36.6,43.2],[68.8,36.5,43.4],[70,35.2,42.2],[70.3,30,35]],18,(e,t,n)=>{if(!n)return;let r=.82*Math.sin(t*2+.2)+.46*Math.sin(t*3);e[1]+=r+(n>=6?1.55*Math.sin(t+.062*e[1]):.77*Math.cos(t));let i=.4*Math.sin(3*t+.14*e[1])+.19*Math.cos(5*t-.7);e[0]+=Math.sin(t)*i,e[2]+=Math.cos(t)*(i+1.18*Math.sin(2*t-10+.036*e[1]))}).scale(.001,.001,.001),material:new Pl({map:Wh(512,224,(e,t,n)=>{e.fillStyle=`#e9e7df`,e.fillRect(0,0,t,n);let r=(t,n,r)=>{e.strokeStyle=n,e.lineWidth=r,e.stroke(t)};for(let[n,i]of[[6,1],[29,-9],[53,7],[72,13],[99,-8],[124,6],[139,-1]]){let a=new Path2D;for(let e=0;e<=t;e+=4){let r=e*Ih/t;a.lineTo(e,n+i*Math.sin(r+.035*n)+1.3*Math.sin(r*3+n)+.4*Math.sin(r*11))}r(a,`#4328070f`,5),r(a,`#43280733`,1.8),e.save(),e.translate(0,-1.65),r(a,`#ffffffc8`,1.35),e.restore()}e.fillStyle=`#15171e`,e.fillRect(0,142,t,n-142);let i=new Path2D(`M276 147L437 150Q450 151 449 162L449 184Q449 193 437 193L276 188Z`);r(i,`#08090e`,5),e.fillStyle=`#242730`,e.fill(i),e.setLineDash([2.5,2]),r(i,`#65646a`,1.3);for(let n of[151,189,201])e.strokeStyle=`#87828072`,e.beginPath(),e.moveTo(0,n),n<201&&(e.lineTo(273,n),e.moveTo(452,n)),e.lineTo(t,n),e.stroke();e.setLineDash([]),e.fillStyle=`#0a0b10`,e.fillRect(0,204,t,20);for(let r=0;r<t;r+=3)e.fillStyle=`#392e200e`,e.fillRect(r,0,1,142),e.fillStyle=`#ffffff0e`,e.fillRect(r,142,1,n-142);let a=267,o=()=>(a=a*1664525+0x3c6ef35f>>>0)/4294967296;for(let n=0;n<3300;n++)e.fillStyle=n%3?`#fff9e559`:`#32201029`,e.fillRect(t*o(),141*o(),.6+4*o(),.75);for(let n=0;n<19;n++){let n=o()*t,r=o()*130;for(let t=0;t<6;t++)e.fillStyle=t?`#5739232a`:`#68483360`,e.fillRect(n+o()*7,r+o()*5,.4+1.3*o(),.4+o())}}),bumpMap:e,bumpScale:.14,roughness:.86})}}function rg(){let e=Bh([[-.123,.106,.118],[-.107,.117,.125],[-.075,.122,.136],[-.04,.123,.144],[0,.123,.15],[.046,.122,.151],[.067,.122,.15],[.087,.117,.144],[.106,.108,.135],[.125,.095,.12],[.142,.077,.1],[.154,.051,.074],[.163,.027,.048],[.166,1e-4,1e-4]],40,(e,t,n)=>{let r=Math.min(1,Math.max(0,(Math.cos(t)-.37)*6.1));n<6&&(e[1]+=(.047-e[1])*r),n<5&&(e[1]+=.057*Math.max(0,-Math.cos(t))**1.4*(1-n/5)),e[2]-=.011}),t=[],n=[],r=[],i=[[.141,.051],[.14,.071],[.132,.092],[.12,.11],[.101,.13],[.087,.142],[.062,.155],[.037,.164],[-.011,.167],[-.059,.164],[-.085,.155],[-.111,.142],[-.131,.125],[-.146,.107],[-.156,.087],[-.162,.063],[-.162,.046],[-.161,.005],[-.156,-.035],[-.15,-.056]];i.forEach(([e,a],o)=>{for(let n of[-.015,.015])t.push(n,a+.0015,e+(e>.03?.002:e<-.03?-.002:0)),r.push(+(n>0),o/(i.length-1));let s=o*2;o&&n.push(s-2,s-1,s,s,s-1,s+1)});let a=[],o=[],s=`#171921`,c=(e,t,n,r,i)=>e.push([Vh(t,n,i),r]);for(let e of[-1,1]){let t=(...t)=>t.map(([t,n,r])=>[e*t,n,r]);c(a,t([.118,.014,.062],[.119,.028,.107],[.11,.039,.137],[.063,.045,.159],[0,.046,.166]),.005,s),c(a,t([.12,.018,.063],[.114,-.014,.105],[.093,-.042,.159],[.09,-.106,.171],[.085,-.133,.156]),.0045,s),c(a,t([.121,-.078,.061],[.117,-.073,.114],[.086,-.067,.167],[0,-.06,.207]),.005,s),c(a,t([.122,-.086,.055],[.112,-.116,.105],[.089,-.137,.152],[0,-.143,.188]),.005,s),c(a,t([.041,-.063,.196],[.041,-.101,.185],[.038,-.141,.181]),.0038,s,5),c(a,t([.119,-.068,.056],[.118,-.012,.043],[.119,.008,.056]),.005,`#41444b`),c(o,t([.12,.021,.033],[.12,-.05,.065],[.084,-.121,.087],[.045,-.139,.1]),.007,Rh),c(o,t([.115,-.055,-.02],[.11,-.09,.033],[.067,-.133,.079],[.032,-.145,.107]),.007,Rh);for(let[t,n]of[[-.071,.072],[.014,.05],[-.058,-.032]])o.push([Hh(.121*e,t,n,.012,.021,.024),`#a8a49e`]);o.push([Hh(.123*e,-.025,.004,.006,.033,.039,12),`#08090d`]);for(let[t,n]of[[.128,.073],[.137,-.075],[.14,.009]])o.push([Hh(.058*e,t-.004,n,.021,.011,.041).rotateZ(0),`#030407`])}o.push([Hh(0,-.139,.105,.111,.058,.068,14),Rh],[Hh(0,-.065,-.135,.156,.032,.045),Rh],[Hh(0,.054,.141,.067,.026,.015),Rh]);let l=Bh([[-.032,.049,.056],[0,.075,.082],[.12,.082,.086],[.31,.089,.101],[.48,.094,.103],[.65,.088,.099],[.79,.079,.091],[.88,.066,.075],[.94,.045,.051],[.998,.002,.005]],18),u=Zh(Bh([[-.078,.049,.137,.054],[-.062,.057,.153,.059],[-.049,.061,.15,.058],[-.032,.061,.143,.052],[-.024,.058,.123,.04],[-.007,.056,.095,.019],[.019,.055,.079,.005],[.035,.054,.071,-.005],[.039,.045,.056,-.006],[.034,.001,.001]],24)),d=Bh([[-.086,.045,.142,.057],[-.076,.058,.154,.057],[-.066,.059,.153,.057]],24),f=[[d,`#b4beca`],[Qh(d,24),`#535c68`]];for(let e=0;e<5;e++){let t=.036-e*.013,n=.066+.017*e;c(f,[[-.029,t-.007,n-.008],[0,t+.004,n],[.029,t-.011,n]],.0032,`#b9bec5`,5),c(f,[[.029,t-.007,n-.008],[0,t+.003,n+.004],[-.029,t-.012,n]],.0023,Rh,5)}for(let e of[-1,1])c(f,[[.054*e,.002,-.034],[.058*e,-.028,.047],[.057*e,-.039,.113],[.035*e,-.029,.154],[0,-.027,.178]],.0019,`#949ba0`,8),c(f,[[.05*e,.016,-.04],[.055*e,.014,-.005],[.047*e,.019,.045]],.0035,`#b4b7c0`,6);for(let[e]of f)Zh(e);for(let e of[-1,1])for(let t of[-.05,.041,.109,.162])f.push([new Wc(.011,.0065,.0195,8).translate(e*.031,-.09075,t),`#d7e0e3`]);return{lid:e,stripe:zh(t,r,n),cage:Uh(a),trim:Uh(o),sleeve:l,boot:u,tread:Uh(f),...eg(),shirt:Xh()}}function ig(){let e=new Pl({roughness:.24,metalness:.2,side:2});return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
   // Intersect the reflected ray with the floodlight ring in world space.
   vec3 eye = normalize(vViewPosition);
   vec3 d = (vec4(reflect(-eye,normal),0.) * viewMatrix).xyz;
   vec3 positionWS = cameraPosition - (vec4(vViewPosition,0.) * viewMatrix).xyz;
   vec2 ring = (positionWS.xz + d.xz * ((29.8-positionWS.y)/max(.08,d.y))) / vec2(66.,43.);
   float radial = length(ring);
   float az = atan(ring.y,ring.x);
   float width = clamp(fwidth(radial),.013,.28);
   float band = 1. - smoothstep(.009,.029+width,abs(radial-1.));
   float bulbs = .5+.5*cos(42.*az);
   float banks = mix(.17+.83*smoothstep(.28,.62,bulbs),.55,smoothstep(.04,.14,width));
   float edge = pow(1.-abs(dot(normal,eye)),3.);
   float shell = smoothstep(.02,.45,d.y) * (1.-smoothstep(.85,1.45,d.y));
   float gallery = 1.-smoothstep(.01,.09+width*.5,abs(d.y-.20));
   outgoingLight += vec3(.14,.20,.33)*pow(max(0.,d.y),5.) +
      vec3(.79,.91,1.)*band*banks*min(1.9,.14/width)*smoothstep(.02,.19,d.y) +
      vec3(.10,.062,.024)*gallery*(.5+.5*cos(17.*az)) +
      edge*mix(vec3(.18,.116,.06),vec3(.29,.4,.6),shell);
   #include <opaque_fragment>`)},e}function ag(){let e=Array.from({length:34},(e,t)=>{let n=t*.211/33-.137,r=Math.min(1,Math.sqrt((n+.138)/.059));return[n,.087*r,.098*r,.012+.059*(1-r)]}),t=(e,t,n,r)=>Math.exp(-(e*e/(n*n)+t*t/(r*r))),n=Bh(e,40,(e,n)=>{let r=e[0],i=e[1];e[2]+=Math.max(0,Math.cos(n))*(.029*t(r,i+.05,.017,.021)+.012*t(r,i+.016,.012,.035)-.006*t(Math.abs(r)-.032,i+.009,.019,.011)+.005*t(Math.abs(r)-.032,i-.011,.033,.012)+.007*t(r,i+.084,.027,.012)+.006*t(Math.abs(r)-.044,i+.035,.033,.015))}),r=[];for(let e=0;e<n.attributes.position.count;e++){let i=n.attributes.position,a=i.getX(e),o=i.getY(e),s=i.getZ(e),c=.503+a*4.68,l=.58+o*4.18;n.attributes.uv.setXY(e,c,Math.min(1,Math.max(0,l)));let u=s<.021?.07:Math.max(.19,Math.min(.95,.85-.53*t(a,o-.049,.11,.046)));r.push(u,u,u)}return n.setAttribute(`color`,new Y(r,3)),n}function og(e,t,n){return Wh(384,192,(r,i,a)=>{r.fillStyle=t?`#181a21`:`#edeef0`,r.fillRect(0,0,i,a);for(let[e,a]of[[145,10],[164,9]])r.fillStyle=t?qh(r,e,a):n,r.fillRect(0,e,i,a),t&&(r.fillStyle=`#fff1cb`,r.fillRect(0,e,i,1));for(let n of[0,i/2,i])Jh(r,e,n,75,.56,t);r.strokeStyle=`#0004`,r.lineWidth=2,r.beginPath(),r.moveTo(0,179),r.lineTo(i,179),r.stroke();for(let e=0;e<192;e+=3)r.fillStyle=`#ffffff0e`,r.fillRect(0,e,i,1)})}function sg(){return Wh(256,384,(e,t,n)=>{e.fillStyle=`#fff`,e.fillRect(0,0,t,n),e.fillStyle=`#343951`,e.fillRect(t/2-9,0,18,n-3),e.strokeStyle=`#0002`,e.lineWidth=1.4;for(let n of[326,333,369,375])e.beginPath(),e.moveTo(0,n),e.lineTo(t,n),e.stroke();e.setLineDash([1.45,1]),e.beginPath(),e.roundRect(46,104,58,131,21),e.stroke(),e.beginPath(),e.roundRect(35,299,53,66,18),e.stroke(),e.setLineDash([]);for(let t of[50,62,71,81,239,247,258,270,312,342,353,362]){let n=t*43%29;for(let r of[n,146+n]){let n=r>120?67:48,i=t%3==2?-7:6;for(let[a,o]of[[0,`#29130719`],[1.8,`#29130710`]])e.lineWidth=1.5,e.strokeStyle=o,e.beginPath(),e.moveTo(r,t+a),e.bezierCurveTo(r+14,t+i+a,r+22,t+a,r+n,t-i*.5+a),e.stroke()}}for(let r=0;r<n;r+=3)e.fillStyle=`#0000000a`,e.fillRect(0,r,t,1)})}function cg(e,t=`thread`){let n=t===`satin`,r=t===`foil`,i=t===`glove`;return i&&(e.bumpMap=tg(),e.bumpScale=.4,e.metalness=.025),e.customProgramCacheKey=()=>`fer99-`+t,e.onBeforeCompile=e=>{n&&(e.vertexShader=`attribute float forgePanel; varying float panel;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 panel = forgePanel;`),e.fragmentShader=`varying float panel;
`+e.fragmentShader);let t=n?`smoothstep(.12,.88,panel)`:i?`grip.b`:`smoothstep(.016,.11,diffuseColor.r - diffuseColor.b) * smoothstep(.19,.38,diffuseColor.g) * smoothstep(.065,.15,diffuseColor.b)`;e.fragmentShader=e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`
    #include <metalnessmap_fragment>
    ${i?`vec3 grip=texture2D(bumpMap,vBumpMapUv).rgb; diffuseColor.rgb*=.22+1.84*grip.g; roughnessFactor=.81-.46*grip.r;`:``}
    float finish = ${t};
    float trim = ${n?`finish * (1. - smoothstep(.06,.29,diffuseColor.r))`:`0.`};
    ${i?`diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.774,.642,.391),finish);`:``}
    ${n?`diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.0085,.0095,.013),trim);`:``}
    roughnessFactor=mix(roughnessFactor,${r?`.29`:n?`.434`:`.425`},finish);
    metalnessFactor=mix(metalnessFactor,${r?`.39`:n?`.108`:`.19`},finish);
   `).replace(`#include <opaque_fragment>`,`
    vec3 eye=normalize(vViewPosition);
    vec3 reflected=(vec4(reflect(-eye,normal),0.) * viewMatrix).xyz;
    float facing=clamp(dot(normal,eye),0.,1.);
    float grazing=pow(1.-facing,2.8);
    float bands=pow(max(0.,1.-abs(reflected.y-.56)*${r?`8.`:`2.95`}),2.);
    float fibre=pow(max(0.,1.-abs(facing-.69)*3.),2.);
    vec3 sheenTint=mix(${r?`vec3(1.,.79,.46)`:`vec3(1.,.892,.695)`},vec3(.161,.169,.188),trim);
    float light=clamp(dot(totalDiffuse,vec3(.48,.74,.25))+.35,.32,1.);
    outgoingLight+=finish*light*sheenTint*(${r?`.117`:`.046`}+.125*fibre+.19*grazing+bands*${r?`.69`:`.19`});
    #include <opaque_fragment>
   `)},e}function lg(e){let t=e.geometry.attributes.position,n=new Po(new Float32Array(t.count*3).fill(1),3);e.geometry.setAttribute(`color`,n),e.material.vertexColors=!0;let r=new q,i=new q,a=new q,o=new q,s=!1;function c(e,t,n,o){a.copy(t).sub(e),i.copy(r).sub(e);let s=m(i.dot(a)/a.lengthSq(),0,1);return i.addScaledVector(a,-s).length()-n-o*s}return e=>{if(!e?.ballQ||!e.arms[0].hand){s&&(s=!1,n.array.fill(1),n.needsUpdate=!0);return}let i=e.arms[0],a=e.ballQ.clone().invert(),l=t=>t.clone().sub(e.ball).applyQuaternion(a),u=l(i.elbow);if(s&&o.distanceToSquared(u)<1e-16)return;s=!0,o.copy(u);let d=l(i.shoulder),f=l(i.wrist),p=l(i.hand),m=l(new q(0,-.061,.03).applyQuaternion(i.handQ).add(i.hand)),g=l(new q(-.044,-.011,.04).applyQuaternion(i.handQ).add(i.hand));for(let e=0;e<t.count;e++){r.fromBufferAttribute(t,e);let i=.38+.62*h((Math.min(c(u,f,.054,-.013),c(u,d,.052,.032),c(f,p,.041,-.009),c(p,m,.031,-.017),c(p,g,.025,-.01))+.004)/.058);n.setXYZ(e,i,i,i)}n.needsUpdate=!0}}function ug(){let e=document.createElement(`canvas`);e.width=560,e.height=1056;let t=e.getContext(`2d`),n=t.createImageData(e.width,e.height),r=9299;for(let t=0;t<e.height;t++){let i=Math.min(t%264,264-t%264);for(let a=0;a<e.width;a++){let o=(a+e.width*t)*4,s=((r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296-.5)*15,c=1-.61*Math.exp(-i*i/10)-.12*Math.exp(-i*i/88)+.025*Math.sin(t*.19+a*.09);n.data[o]=(142+s)*c,n.data[o+1]=(59+.84*s)*c,n.data[o+2]=(34+.68*s)*c,n.data[o+3]=255}}t.putImageData(n,0,0),t.save(),t.translate(280,528);for(let e of[16.5,49.5,82.5,114.5])for(let n of[-1,1])for(let r of[-1,1]){let i=e*n,a=r*26,o=t.createRadialGradient(i,a,2,i,a,11);o.addColorStop(0,`#100701`),o.addColorStop(.42,`#260b03ee`),o.addColorStop(1,`#230a0100`),t.fillStyle=o,t.fillRect(i-15,a-15,30,30)}t.restore();let i=new DOMParser().parseFromString(l(),`image/svg+xml`).querySelectorAll(`path`),a=new Path2D(i[0].getAttribute(`d`)),o=new Path2D(i[i.length-1].getAttribute(`d`)),s=t.createLinearGradient(0,0,12,64);s.addColorStop(0,`#ba9861`),s.addColorStop(.19,`#fff1cb`),s.addColorStop(.31,`#e5c388`),s.addColorStop(.48,`#fff0cd`),s.addColorStop(1,`#c6aa7a`);for(let[e,n]of[[645,`#48180e`],[646.3,s]])t.save(),t.translate(239,e),t.transform(.48,0,-.1,.48,0,0),t.fillStyle=n,t.fill(a,`evenodd`),t.translate(80,0),t.scale(1.3,1.3),t.fill(o,`evenodd`),t.translate(39,0),t.fill(o,`evenodd`),t.restore();let c=new zc(e);return c.flipY=!1,c.colorSpace=ei,c.anisotropy=4,c}async function dg(){let{scene:e}=await new Fm().loadAsync(yn(`venue/ball.glb`));return e.castShadow=!0,e.traverse(t=>{t.isMesh&&(t.castShadow=t.receiveShadow=!0,t.material.name===`Pebbled hide`&&(e.userData.contactShade=lg(t),t.material.color.set(0xffffff),t.material.map=ug(),cg(t.material,`foil`)))}),e}var fg=[[-1,26,34],[-.88,29,36],[-.74,34,39,0,.94],[-.56,43,45,2],[-.42,49,49,3],[-.29,53,53,3],[-.2,54,54,2],[-.14,51,52,1],[-.085,49,48,0,.94],[-.04,47,46,-1,.92],[0,46,45,-2,.92],[.045,47,46,-2,.96],[.096,48,49,0],[.17,52,56,2],[.25,56,63,3],[.35,59,67,3],[.43,60,68,2,.88],[.52,60,66,0,.71],[.63,57,62,0,.66],[.79,49,56]],pg=[[-1,38,43,-2,.46],[-.904,39,43,-2,.83],[-.87,40,45,-2],[-.76,41,49,-3,.96],[-.66,44,55,-7],[-.54,51,64,-16],[-.43,60,72,-19],[-.32,62,74,-17],[-.274,60,69,-12,.92],[-.266,61,70,-11],[-.232,60,68,-8,.88],[-.226,58,66,-6,.75],[-.19,57,63,-5,.92],[-.139,56,60,-3,.84],[-.127,57,61,-2,.68],[-.123,61,65,-3,.86],[-.103,64,69,-1],[-.078,65,71,0,.93],[-.045,66,74,0],[-.008,67,76,0],[.047,69,80,0],[.092,71,82,1],[.131,71,79,0,.93],[.151,74,82,0],[.17,71,80,-1,.88],[.196,75,84,-1],[.235,76,89,-1],[.282,78,94,-2],[.385,85,102,-2],[.5,91,110,-3],[.63,95,113,-5],[.74,96,113,-6],[.79,95,111,-7,.96],[.828,97,112,-6],[.858,94,110,-6,.91],[.904,96,110,-4],[.96,91,102,-3],[1.008,83,97,0],[1.056,70,83],[1.12,43,61]],mg=new q(1,0,0),hg=new q(0,0,1),gg=20,_g=44;function vg(e,t,n,r){let i=t?pg:fg,a=_g*i.length*gg,o=new Jo,s=new Po(new Float32Array(a*3),3).setUsage(oi),c=new Po(new Float32Array(a*3),3).setUsage(oi),l=new Po(new Float32Array(a*2),2),u=new Po(new Float32Array(a*3),3).setUsage(oi),d=[];for(let e=0;e<_g;e++)for(let n=0;n<i.length;n++){let[r]=i[n],a=(e*i.length+n)*gg;for(let i=0;i<gg;i++){let o=e%2?i/gg:(1.5-i/gg)%1;t&&r<-.23?l.setXY(a+i,Math.abs(2*o-1),(r+.23)/.77):l.setXY(a+i,o,t?m((r+.124)/1.23,0,1):(r+1)*.55);let s=a+(i+1)%gg;n>0&&d.push(a+i-gg,s-gg,a+i,s-gg,s,a+i)}}o.setAttribute(`position`,s),o.setAttribute(`color`,c),o.setAttribute(`normal`,u),o.setAttribute(`uv`,l),o.setIndex(d);let f=new Pl({vertexColors:!0,map:t?r:null,roughness:t?.86:.58,bumpMap:t?n:null,bumpScale:34e-5}),p=t?new Po(new Float32Array(a),1).setUsage(oi):null;p&&(o.setAttribute(`forgePanel`,p),cg(f,`satin`));let g=new Rs(o,f);g.frustumCulled=!1,g.castShadow=g.receiveShadow=!0,e.add(g);let _=new q,v=mg.clone(),y=hg.clone(),b=_.clone(),x=_.clone(),S=_.clone(),C=new qi,w=C.clone(),T=new J,E=T.clone(),D=T.clone(),O=i.map(([e,n,r,i=0,a=1])=>{let o=t?.255:.33,s=m(.5+.5*e/o,0,1),c=e<-o?e:-o*(1-s)**2,l=e>o?e:o*s*s,u=[];for(let o=0;o<gg;o++){let s=(o/gg-.25)*2*Math.PI,c=Math.cos(s),l=Math.sin(s),d=1-Math.abs(l),f=n*l,p=r*c+i,m=a;if(t&&e>-.124){let t=Math.exp(-((e-.028)**2)/.014),n=Math.exp(-((e-.56)**4)/.0046);p+=(5*t+9*n)*Math.max(0,c)**4,f+=l*n*4*Math.max(0,c),p+=1.4*Math.sin(e*71+l*2)*Math.min(1,t+Math.max(e-.65,0)*4),m*=1-.052*(Math.cos(68*e+l*2)*.5+.5)*t}else t||(p+=c*2.1*Math.sin(10*e+s*2),m*=.94+.05*d+.023*Math.sin(s*5+e*5));u.push([.001*f,.001*p,m,l,c])}return{t:e,lower:c,upper:l,f:s,shape:u}}),k=0,A=_.clone(),j=new qi,M=new q;function N(e,n,r,a,o,l,u=l,d=l,f,g,N=!1){let P=k++*i.length*gg;S.copy(r).sub(n),x.copy(n).sub(e);let F=x.length(),I=S.length();x.normalize(),S.normalize(),w.setFromUnitVectors(S,x).multiply(a);let L=1-S.dot(x),R=!t&&f?.ballQ;R&&M.copy(mg).applyQuaternion(f.ballQ),T.set(l),E.set(u),D.set(d);for(let{t:e,lower:r,upper:i,f:l,shape:u}of O){b.copy(n).addScaledVector(x,F*r).addScaledVector(S,I*i),C.copy(w).slerp(a,l),v.copy(mg).applyQuaternion(C),y.copy(hg).applyQuaternion(C);let d=!t||e>-.124?T:e>-.23?E:D,O=1+L*(t?.064:.118)*4*l*(1-l),k=1+(o-1)*m(1.85*(e+1),.4,1),ee=t?h((e-.53)/.47):0;ee&&j.copy(f.pelvis).slerp(f.torso,h((e-.96)/.155));for(let[t,n,r,i,a]of u){if(_.copy(b).addScaledVector(v,k*t*O).addScaledVector(y,k*n),ee){let t=m((g*i+.8)/1.8,0,1)**.68,n=Math.sqrt(1-t*t)*m(a*2.2,-1,1),r=h((e-.925)/.19),o=(.182-.032*r)*f.profile.w,s=(.116-.018*r)*f.profile.build;A.set(g*t*o,(e-1)*I,n*s),A.applyQuaternion(j).add(f.center);let c=1-h(t*2.2);_.lerp(A,ee+c*(h((e-.69)/.185)-ee))}s.setXYZ(P,_.x,_.y,_.z),p&&p.setX(P,N&&e>-.124?1:0);let o=r;if(R){A.copy(_).sub(f.ball);let e=A.lengthSq()-.64*A.dot(M)**2;o*=.49+.51*h((e-.0062)/.012)}f?.down>0&&_.y<.18&&(o*=.57+.43*h(_.y/.18)),c.setXYZ(P,d.r*o,d.g*o,d.b*o),P++}}return w}function P(){o.setDrawRange(0,k*(i.length-1)*gg*6),s.needsUpdate=c.needsUpdate=!0,p&&(p.needsUpdate=!0),o.computeVertexNormals(),k=0}return{wrap:N,finish:P}}var yg=new q(0,1,0);function bg({carrier:e,shoulder:t,wrist:n,elbowPole:r,side:i,c:a,wrap:o,collapse:s,h:c,build:l,center:u}){if(!o)return;let d=yg.clone().applyQuaternion(e.torso),f=u.clone().sub(e.center).projectOnPlane(d).normalize(),p=f.clone().cross(d).multiplyScalar(i),g=t.clone().sub(e.center).dot(d),_=i===a.side?h((s-.37)/.62):0,v=h((.36-g)/.14)*(1-_),y=1.34-.98*_+.53*v,b=f.clone().multiplyScalar(Math.cos(y)).addScaledVector(p,Math.sin(y)),x=m(.12+.4*(g-.34),.08,.27),S=e.center.clone().addScaledVector(d,x),C=new q(1,0,0).applyQuaternion(e.torso),w=(t,n)=>{let r=Math.max(0,n/e.h-.235),i=(.16+.32*r)*e.w,a=(.122+.12*r)*e.w;return a+(i-a)*t.dot(C)**2},T=S.clone().addScaledVector(b,w(b,x)+.049*l);T.sub(t).clampLength(0,.567*c).add(t);let E=T.clone().sub(e.center).projectOnPlane(d),D=T.clone().sub(e.center).dot(d),O=E.length();E.normalize();let k=w(E,D)+.049*l;T.addScaledVector(E,Math.max(0,k-O)),n.lerp(T,o);let A=n.clone().sub(e.center),j=4*o*(1-o)*h((.29-Math.abs(A.dot(p)))/.2);n.addScaledVector(f,Math.max(0,.247-A.dot(f))*j),n.y=Math.max(.097,n.y);let M=p.clone().multiplyScalar(1-.85*_).addScaledVector(d,-.55).addScaledVector(f,.23+.78*_);r.lerp(M,o**5);let N=E.clone().cross(d).multiplyScalar(i),P=E.clone().addScaledVector(N,.32).normalize(),F=m((k-w(P,D)-.03*l+.01)/.063,.13,.7),I=m((g-D-.26)*3.7,-.52,.84),L=N.multiplyScalar(-1).addScaledVector(d,I).normalize().addScaledVector(E,F).normalize(),R=P.cross(L).normalize(),ee=R.clone().cross(L);return{q:new qi().setFromRotationMatrix(new _a().makeBasis(R,L,ee)),weight:o}}var xg=(...e)=>new q(...e),Sg=xg(1,0,0),Cg=xg(0,1,0),wg=xg(0,-.88,.475).normalize(),Tg=.65,Eg=Sg.clone().multiplyScalar(-Math.cos(Tg)).addScaledVector(wg,Math.sin(Tg)),Dg=Sg.clone().cross(wg),Og=Dg.clone().cross(Eg),kg=new qi().setFromRotationMatrix(new _a().makeBasis(Dg,Eg,Og)).multiply(new qi().setFromAxisAngle(Cg,-.105));function Ag(e,t,n,r){let{w:i,h:a,build:o}=n,s=t.clone().multiply(new qi().setFromEuler(new Da(-.062+.179*r,-.955-.084*r,-.101+.159*r,`YZX`))),c=xg((-.151+.025*r)*(1+i)/2,(.347+.036*r)*a,(.21+.022*r+.018*r*(1-r))*(1+o)/2).applyQuaternion(t).add(e),l=s.clone().multiply(kg),u=xg(.122,-.002,0).addScaledVector(wg,.067).addScaledVector(Og,(1-o)*.031).applyQuaternion(s).add(c),d=xg(0,.063,0).applyQuaternion(l).add(u),f=Math.max(0,.137-c.y,.097-d.y,.091-u.y);return c.y+=f,d.y+=f,u.y+=f,{ball:c,ballQ:s,hand:u,handQ:l,wrist:d,pole:xg(-.56+.675*r,-1,.19+.27*r).applyQuaternion(t)}}function jg(e,t,n,r,i,a){let o=Math.cos(i),s=Math.sin(i),c=(e,t,n)=>h(((o*e+s*t)/Math.max(n,1e-6)-.66)/.28),l=r?r.initialRange:Math.hypot(n.x-t.x,n.z-t.z),u=r?c(r.dx,r.dz,1):c(n.x-t.x,n.z-t.z,l);if(a<1)for(let n=t.id>=11?0:11,r=n+11;n<r;n++){let r=e.p[n].x-t.x,i=e.p[n].z-t.z,o=Math.hypot(r,i);o<l+.55&&(u=Math.max(u,(1-a)*h(1-(o-l)/.55)*c(r,i,o)))}return u}function Mg({g:e,p:t,other:n,c:r,heading:i,wrap:a,collapse:o,center:s,torso:c,profile:l,under:u,open:d}){let{w:f,h:p,build:m}=l,g=jg(e,t,n,r,i,a)*(1-h(o/.8)),_=.105*g*(1-g)*(1-h(d*6)),v=.036+.052*u+.023*u*(1-u)+.355*d+_+.068*g,y=.356+.254*d-.156*g,b=.249+.062*d+.32*d*(1-d)-.082*g;return xg(v*f,y*p,b*m).applyQuaternion(c).add(s)}function Ng(e,t,n,r){let i=t.shoulder.clone().sub(t.elbow).normalize(),a=t.elbow.clone().sub(t.wrist).normalize();return new qi().setFromUnitVectors(i,a).multiply(new qi().setFromUnitVectors(Cg.clone().applyQuaternion(e),i)).multiply(e).multiply(new qi().setFromAxisAngle(Cg,-.92-.7*n-1.95*r))}var Pg=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e));function Fg({c:e,heading:t,tackler:n,fallAxis:r,roll:i,collapse:a,pelvis:o,torso:s,headQ:c}){if(!a)return;let l=n?t:t+Pg(t,e.startP+.39*Pg(e.startP,e.axis)),u=Math.cos((l-r+i)*.5)<0?-1:1,d=(e,t,n)=>{let i=new qi().setFromEuler(new Da(t,Math.PI/2-r,0,`YXZ`)).multiply(new qi().setFromEuler(new Da(0,n,0,`YXZ`)));if(u*e.dot(i)>=0||a===1)return e.slerp(i,a);let o=new qi(e.x+u*i.x,e.y+u*i.y,e.z+u*i.z,e.w+u*i.w).normalize();a<.5?e.slerp(o,2*a):e.copy(o).slerp(i,2*a-1)};d(o,1.54,i*.88),d(s,n?1.4:1.32,i),d(c,n?1.39:1.3,i-.23*e.side)}function Ig(e,t){let n=t.meet;if(!n||t.beaten)return t.id;let r=Math.ceil(n.duration/U-1e-7)*U-t.t;if(r>.164)return t.id;let i=e=>({...e,x:e.x+e.vx*r,z:e.z+e.vz*r}),a=me(t,i(e.p[n.id]),i(e.p[t.id]),e.level);return a===`pick`?n.id:a===`swat`?-1:t.id}function Lg(e,t){let n=e.returning?.target===t.id&&e.returning.pass;if(e.showcase||e.contact&&(!n||t.id===e.tackle))return;let r=n||e.air||e.reception;if(!r)return;let i=t.id===r.challenger&&t.id!==r.id;if(i?r.playBall===`tackle`:t.id!==r.id)return;let a=i&&r.meet?r.meet:r,o=r.batted?-1:e.air?Ig(e,r):e.carrier,s=i&&(r.playBall!==`pick`||!r.meet),c=(e.air?0:e.time-e.reception.caughtAt)+e.after,l=r.t-a.duration+c,u=i&&(r.beaten||!e.air),d=!!n||u||!!e.air&&e.phase===`dead`,f=u?Math.max(0,l):c,p=d?1-h(f/.185):1,g=i?h((r.t+c-r.swatAt)/m(a.duration-r.swatAt,.045,.152)):1;return{f:a,pass:r,age:l,swat:s,tap:s&&o===-1,missed:d,since:f,read:g,fade:p*g,tip:i&&!s&&r.batted,seek:e.air&&!d&&!s&&(o===t.id||i&&o<0)}}function Rg(e,t,n,r,i,a,o){let{f:s,age:c}=t,l=new q(s.swatSide*.216*o.w,.498*o.h,0).applyQuaternion(i).add(r),u=new q(0,0,1).applyQuaternion(i),f=new q((s.x-50)*d,s.height*d,s.z*d),p=m(c,-.21,.1)*d;f.x+=p*n.vx,f.z+=p*n.vz;let g=f.clone().sub(l),_=1-h((g.length()-.32)/.22);g.addScaledVector(u,_*Math.max(0,.282-g.dot(u))),g.clampLength(.325,.79*o.h);let v=g.add(l);if(a.distanceTo(v)<.299&&v.sub(a).setLength(.299).add(a),t.touch=v,!t.tap)return;let y=h(1-Math.abs(c)/.13);if(y)return new q((e.ball.x-50)*d,e.ball.y*d,e.ball.z*d).addScaledVector(v.clone().sub(f),y)}function zg(e,t,n,r,i){if(!e.returning||t.id!==e.carrier||e.contact||!e.reception)return;let a=e.reception,o=e.time+e.after-a.caughtAt,s=h((o-.045)/.158)*(1-h((o-.32-a.hang)/.42));if(!s)return;let c=Math.atan2(t.vz+(t.recoilZ||0),Math.min(-3.2,t.vx+(t.recoilX||0))),l=Math.atan2(Math.sin(c-n),Math.cos(c-n)),u=h((Math.abs(l)-2.06)/.97),d=m(l,-1,1)*(1-u)+u*a.catchSide,f=(e,t)=>e.premultiply(new qi().setFromEuler(new Da(0,-s*d*t,0)));f(i,.71),f(r,.29*h((o-a.secureTime*.8)/.18))}function Bg(e,t,n,r,i){let{f:a,age:o,lunge:s,facing:c}=e,l=Math.atan2(a.z-a.start.z,a.x-a.start.x),u=new q(-Math.sin(l),0,Math.cos(l)).multiplyScalar(t),d=e.touch.clone(),f=m(o,-.115,.155);d.addScaledVector(u,1.9*f),d.y-=1.32*f+4.8*f*f;let p=d.sub(n),h=p.length(),g=p.clone().normalize(),_=m(h-.207,.113,.601*e.h);r.lerp(p.setLength(_).add(n),s);let v=new q(Math.sin(c),0,-Math.cos(c)),y=s*(1-s);r.addScaledVector(v,.42*t*y),r.addScaledVector(new q(Math.cos(c),0,Math.sin(c)),.83*y),i.lerp(v.multiplyScalar(t*.94).setY(-.79),s);let b=g.negate(),x=u.setY(-.74),S=b.clone().cross(x);return S.lengthSq()<1e-6&&S.crossVectors(b,v),S.normalize(),x.crossVectors(S,b),{q:new qi().setFromRotationMatrix(new _a().makeBasis(S,b,x)),weight:s}}var Vg=(...e)=>new q(...e),Hg=(e,t,n=0)=>new qi().setFromEuler(new Da(e,t,n,`YXZ`)),Ug=(e,t,n)=>e+(t-e)*n;function Wg(e,t,n){let r=Math.PI/2-t;return e.style===`jump`?Hg(-.065,r+.84*n,.087*e.shield):e.style===`low`?Hg(.74,r+.73*n,.094*e.shield):e.style===`dive`?Hg(1.33,Math.PI/2-e.run,.015*e.catchSide):Hg(.095,r+n,-.09*n)}function Gg(e,t,n,r,i,a,o){let s=o?.f||e.reception;if(!s||e.showcase||e.contact&&!o)return;if(e.reception&&s.style===`dive`&&t.id>=11&&!t.stun){let n=s.tagged===t.id?s:Te(e,t);if(!n)return;let o=n.touched?e.time+e.after-s.tagAt:0,c=n.touched?1-h((o-.22)/.38):(1-h((e.time-s.caughtAt-.62)/.21))*(1-h(e.after/.19)),l=Ug(n.tagLoad,1,h(o/.156))*c;if(!l)return;let u=e.p[s.id],f=h((-n.tagAlong-.12)/.39),p=n.tagAlong-.17*f,m=n.nearSide*.141*f,g=Vg((u.x-50+p*Math.cos(s.run)+m*Math.sin(s.run))*d,.409-.146*f,(u.z+p*Math.sin(s.run)-m*Math.cos(s.run))*d),_=Math.atan2(g.x-(t.x-50)*d,g.z-t.z*d);return r.slerp(Hg(1.087+.15*f,_,-.057*n.tagSide),l),i.slerp(Hg(.33,_),l),a.slerp(Hg(.82,_),l),{style:`touch`,f:n,lean:l,angle:_,target:g}}if(!o)return;let c=o.swat;if(!c&&(!s.style||s.style===`chest`))return;let l=o.age,u=o.missed?s.duration-o.pass.t:0,f=Math.PI/2-n,p=c?s.swatHang:s.hang,g=c?`jump`:s.style,_=g===`dive`?ge:p,y=u>_?1-h(o.since/.13):1;if(!c&&t.id>=11&&(y*=o.read),!y)return;if(u>_&&(l=-u),g===`low`){let e=h((l+.305)/.296)*(1-h((l-.011)/(s.secureTime+.055)))*y;return e?(i.slerp(Hg(.31,f,.052*s.shield),e),{style:g,sink:e,f:s,age:l}):void 0}if(g===`dive`){if(e.phase===`dead`&&e.time-(s.caughtAt??e.time)<.645){let t=Math.max(.43,e.time-(s.caughtAt??e.time));l=Math.min(t,l),l=Ug(l,.43,h((e.after-.022)/.19)*h((l-.43)/.05))}let n=h((l+.31)/.31)*y,c=h((l-ve)/(ye-ve)),u=n*(1-c),f=h((l+.365)/.14)*(1-h((l+ge)/.075))*y;if(!u&&!f)return;let p=h((l+.008)/.193),m=1.12*p*(1-h((l-ve)/.29)),_=Math.PI/2-s.run,v=1.33+.089*p-.51*h((l-ve)/.39),b=Hg(v,_,.015*s.catchSide).multiply(Hg(0,-m));return r.slerp(b,u),i.slerp(Hg(v-.1,_).multiply(Hg(0,-.9*m)),u),a.slerp(Hg(.88+.29*p,_+.13*s.catchSide).multiply(Hg(0,-.8*m)),u),{style:g,age:l,f:s,dir:_,launch:u,ground:p,set:f,recovery:c,weight:y,missed:o.missed&&h(o.since/.138),speed:Math.hypot(t.vx,t.vz)*d}}if(l>p+.17||l<-p-.29)return;let b=0;if(c){y*=o.read;let e=y*h((l+.3)/.23)*(1-h((l-.015)/(.14+p*.49))),i=m((1.5-s.height*d)*.7,-.16,.61),u=Math.atan2(s.start.z-s.z,s.start.x-s.x),_=.86*Math.sin(n-u);if(a.slerp(Hg(i-.12,f+_),e),r.slerp(Hg(i,f+.57*_,-.16*s.swatSide),e),!p)return{style:g,cover:c,f:s,age:l,lunge:e,facing:n,h:v(t.id).h,tap:o.tap};b=e}let x=l+p,S=h((x+.166)/.102)*(1-h((x+.064)/.083)),C=h((l-p)/.06)*(1-h((l-p-.06)/.11)),w=4.905*Math.max(0,p*p-l*l)*y,T=h(x/.143)*(1-h((l-p+.166)/.166))*y,E=h((x+.09)/.09)*(1-h((l-p)/.13))*y;return i.slerp(Hg(.06,f+.14*(c?s.swatSide:s.catchSide),.06*s.catchSide),T),{style:g,f:s,age:l,hang:p,cover:c,tap:o.tap,facing:n,h:v(t.id).h,lunge:b,lift:w,fold:T,rise:E,plant:h((.123-Math.abs(Math.abs(l)-p))/.106)*y,vx:t.vx,vz:t.vz,bend:(.117*S+.138*C)*y}}function Kg(e,t,n,r){if(e.style===`touch`)t.y=Ug(t.y,.61*n,e.lean);else if(e.style===`low`)t.y=Ug(t.y,(.742+.062*(e.f.cross||0))*n,e.sink);else if(e.style===`jump`){if(!e.hang){t.y-=.267*e.lunge*h((1.3-e.f.height*d)/.65);return}t.y=Ug(t.y,.961*n,e.rise)+e.lift-e.bend;for(let t of r)e.lift>0&&(t.locked=!1),t.ankle.y+=e.lift}else{let i=m(e.age+ge,0,ge+_e),a=.846*n+.09*i-4.905*i*i,o=.232+.031*(1-h((e.age-_e)/.085)),s=Math.max(a,o)+.31*h((e.age-ve)/.34),c=h((e.age+.305)/.085)*(1-e.recovery)*e.weight;if(t.y=Ug(t.y-.092*e.set,s,c),e.launch>.01)for(let e of r)e.locked=!1}}function qg(e,t,n,r,i,a,o,s){if(e.style===`jump`&&e.hang){let i=t===(e.cover?-e.f.swatSide:e.f.catchSide);if(e.plant){let s=e.age<0?e.age+e.hang:e.age-e.hang,c=i===e.age>0,l=m(-s,-.032,.032)*d,u=Vg(.125*t,0,c?0:i?.18:-.22).applyQuaternion(o).add(n);u.y=.098+e.lift+(c?0:.153),c&&(u.x+=e.vx*l,u.z+=e.vz*l),r.lerp(u,e.plant),a.slerp(o.clone().multiply(Hg(c?0:.51,.065*t)),e.plant)}let c=Vg(.155*t,(i?-.537:-.767)*s,i?.062:-.329).applyQuaternion(o).add(n);r.lerp(c,e.fold),a.slerp(o.clone().multiply(Hg(i?.74:1.03,.08*t)),e.fold)}else if(e.style===`dive`){let{age:o,dir:c,launch:l,ground:u}=e,f=h((o-ve)/.35),p=(t<0?.837:.79)-f*(t<0?.65:.22),m=Vg((.162+.058*f)*t,0,-p*s).applyQuaternion(Hg(0,c)).add(n);if(m.y=Ug(n.y+.028+t*.089,.145+(t<0?.061:0),u),r.lerp(m,l),i.lerp(Vg(.42*t,-1,.19+1.77*f).applyQuaternion(Hg(0,c)),l),a.slerp(Hg((1.46-.74*u)*(1-f),c+.28*t,-.38*u*t),l),t<0&&o>.49){let t=h((o-ve-.064)/.167),s=t*(1-h((o-.835)/.164)),l=Vg(-.173,0,.038+Math.min(.242,e.speed**2/(26.2*d))).applyQuaternion(Hg(0,c)).add(n);l.y=.098+.082*Math.sin(Math.PI*t),r.lerp(l,s),a.slerp(Hg(0,c-.076),s),i.lerp(Vg(-.28,0,1).applyQuaternion(Hg(0,c)),s)}}}function Jg(e,t,n,r,i,a,o){if(e.style===`touch`&&t===e.f.tagSide)i.lerp(e.target,e.lean),a.lerp(Vg(.8*t,.2,-1).applyQuaternion(Hg(0,e.angle)),e.lean);else if(e.cover&&t===e.f.swatSide)return Bg(e,t,r,i,a);else if(e.style===`dive`&&!o){let r=1-h((e.age-.6)/.245),o=Math.max(e.launch,r*e.ground)*Math.max(e.missed||0,h((e.age-.018)/.205)),s=Vg(t*.284,0,.729-.363*h((e.age-ve)/.32)).applyQuaternion(Hg(0,e.dir)).add(n);s.y=.112-.021*h((e.age-.285)/.145),i.lerp(s,o),a.lerp(Vg(.8*t,.21,-1).applyQuaternion(Hg(0,e.dir)),o)}}var Yg=(...e)=>new q(...e),Xg=(e,t,n)=>new qi().setFromEuler(new Da(e,t,n,`YXZ`)),Zg=(e,t,...n)=>Yg(...n).applyQuaternion(t).add(e),Qg=({x:e,y:t,z:n})=>Yg((e-50)*d,t*d,n*d),$g=(e,t)=>{let n=Math.atan2(e.z-e.start.z,e.x-e.start.x);if(e.id>=11)return .77*Math.sin(t-n-Math.PI);let r=e.catchSide??(n<0?-1:1),i=Math.acos(Math.max(-1,Math.min(1,-Math.cos(t-n))));return r*Math.min(1.13,.54*i)};function e_(e,t,n,r,i,a){let{f:o,pass:s,fade:c,seek:l,missed:u}=a,d=!e.air&&e.carrier===t.id,f=d?Math.max(0,e.time+e.after-o.caughtAt):Math.min(0,a.age),p=o.secureTime??.14;if(f>=p||!c)return null;let m=Math.max(0,f)/p,g=.25*m+.75*h(m),_=$g(o,n),v=h((f+.56)/.35),y=h(s.t/.23)*(1-h((f+.033)/(p+.033)))*c,b=h(s.t/.29)*(.51+.49*v)*(1-g)*c,x=o.style===`jump`?.4:o.style===`dive`?.355:.31,S=h((f+x)/(x-.065))*c,C=h((f+.094)/.094)*(u?c:1),w=-.24+(o.style===`jump`?-.145:o.style===`low`?.88:.49)*h((f+.22)/.22),T=(1.21+.52*v)*_*(o.style===`dive`?1-S:1);return i.slerp(Xg(w,Math.PI/2-n+T,-.075*_),y),o.style!==`dive`&&r.slerp(Wg(o,n,_),b),{f:o,age:f,turn:_,secure:g,rise:S,close:C,fade:c,torso:r,heading:n,gatherTime:p,seek:l,caught:d,time:s.t,tip:a.tip}}function t_(e,t){let n=e.x-e.start.x,r=e.z-e.start.z,i=Math.atan2((e.vy-2*e.drop*t)*e.duration,Math.hypot(n,r));return new qi().setFromEuler(new Da(0,-Math.atan2(r,n),i,`YZX`)).multiply(new qi().setFromAxisAngle(Yg(1,0,0),t*52))}function n_(e,t,n,r,i,a){let{f:o,age:s,turn:c,secure:l,torso:u}=e,f=i.h,p=o.id>=11?m(o.height*d+.046-r.y,.292*f,.783*f):.542*f;if(e.window=o.style===`jump`?Zg(r,u,.062*o.shield,.962*f,.325):o.style===`low`?Zg(r,u,.052*o.shield,.225*f,.528):o.style===`dive`?Zg(r,u,.153*o.catchSide,.975*f,.265):Zg(r,u,.098*c,p,.479),e.build=i.build,e.carry=a?.handQ,e.axis=Yg(1,0,0).applyQuaternion(t_(o,o.duration)),e.caught){let t=o.heading??e.heading,n=Wg(o,t,$g(o,t)).invert().multiply(t_(o,o.duration)),r=u.clone().invert().multiply(a.ballQ);e.ballQ=u.clone().multiply(n.slerp(r,l)),e.axis.set(1,0,0).applyQuaternion(e.ballQ),e.ball=e.window.clone().lerp(a.ball,l);let i=o.style===`jump`,c=o.style===`dive`;e.cradle=Yg(i?-.057:c?-.14:0,-.029,i?.091:c?.113:-.048).applyQuaternion(u).multiplyScalar(Math.sin(Math.PI*s/e.gatherTime)),e.ball.add(e.cradle)}else{if(!e.seek&&!e.tip)return;let r=Math.max(0,-s),i=h(1-r/.163)*e.fade;if(i<=0)return;let a=Yg((o.x-50)*d,(o.start.y+o.vy*o.duration-o.drop*o.duration*o.duration)*d,o.z*d);if(e.tip){e.ball=Qg(t.ball).addScaledVector(e.window.clone().sub(a),e.fade);return}let c=Yg(n.vx*r*d,0,n.vz*r*d),l=1-h((Math.hypot(o.x-n.x-n.vx*r,o.z-n.z-n.vz*r)-(o.style===`dive`?1.52:1.15))/.56);e.ball=Qg(t.ball).addScaledVector(e.window.clone().add(c).sub(a),i*l),e.ball.lerp(e.window,.62*i*Math.max(0,1-r/.163)**4*l),e.ballQ=t_(o,Math.min(e.time,o.duration))}}function r_(e,t){let n=e.dot(t);return 1/Math.sqrt((n/.142)**2+Math.max(0,1-n*n)/.085**2)}var i_=(()=>{let e=[[0,85.2],[18.6,84],[36.6,81],[53.5,76.5],[70,69.5],[87,59.6],[104,48.2],[118,36.7],[128,26.6],[134,20.1],[138,13],[140,0]],t=1;return Float32Array.from({length:257},(n,r)=>{let i=r/256,a=Math.sqrt(1-i*i);for(;t<e.length-1&&i*e[t][1]>a*e[t][0];)t++;let[o,s]=e[t-1],[c,l]=e[t];return .001*(s*c-o*l)/(i*(s-l)+a*(c-o))})})();function a_(e,t,n,r){let i=e.age<0?e.close:1-h((e.age-(e.gatherTime-.04))/.04);if(i<=0)return;let a=t>0?1-h(e.age/.025):1,o=t>0?1-h((e.age-.031)/.044):1;s_(t,n,r,e.caught?e.ball:e.window,e.axis,e.build,i*o,a)}function o_(e,t,n,r,i){if(!n||!e.tap||Math.abs(e.age)>.05)return;let a=Yg(1,0,0).applyQuaternion(t_(e.f,e.f.duration)),o=h(1-Math.abs(e.age)/.05)*t.weight,s=e.age<0?e.touch:n;s_(e.f.swatSide,r,t.q,s,a,i.build,o,1-h(e.age/.019))}function s_(e,t,n,r,i,a,o,s){let c=n.clone().invert(),l=i.clone().applyQuaternion(c),u=t.clone().sub(r).applyQuaternion(c);u.y-=.063;let d=u.length();if(d<.05||d>.232)return;let f=u.clone().multiplyScalar(1/d),{glove:p,otherGlove:m}=eg(),h=(e<0?p:m).attributes.position.array,g=0;for(let e=0;e<3;e++){let e=.06;for(let t=0;t<h.length;t+=3){let n=u.x+a*h[t],r=u.y+a*h[t+1],i=u.z+a*h[t+2],o=n*n+r*r+i*i;if(o>(.141+e)**2)continue;let s=Math.sqrt(o),c=Math.min(256,256*Math.abs(n*l.x+r*l.y+i*l.z)/Math.max(1e-4,s)),d=Math.min(255,Math.floor(c)),f=i_[d]+(i_[d+1]-i_[d])*(c-d);e=Math.min(e,s-f)}let t=35e-5-e;if(g+=t,Math.abs(t)<25e-5)break;u.addScaledVector(f,t)}let _=Math.min(.056,Math.max(-.035,g));t.addScaledVector(f.applyQuaternion(n),_*o*(_<0?s:1))}function c_(e,t,n,r){let{rise:i,secure:a,close:o,torso:s,window:c}=e,l=t>0&&e.f.style===`dive`&&e.age>0,u=l?h((e.age-.067)/.115):a,d=i*(1-u);if(!d)return null;let f=e.f.style===`low`,p=(f?Yg(-t,.36,-.041):Yg(-t,.13,.19)).normalize(),m=f?Yg(.3*t,.54,-1):Yg(.3*t,-1,-.43),g=m.clone().cross(p).normalize();m.crossVectors(p,g);let _=s.clone().multiply(new qi().setFromRotationMatrix(new _a().makeBasis(g,m,p))),v=r_(e.axis,p.clone().applyQuaternion(s))+.03,y=Yg().addScaledVector(p,-v-.064*(1-o)).addScaledVector(m,.063);if(t>0&&a&&!l){let t=Math.sin(Math.PI*h(e.age/.125));y.x+=.074*t,y.y+=.065*t}y.z-=.049*(1-o),e.f.style===`dive`&&e.age<0&&t===e.f.catchSide&&(y.z+=.147*Math.sin(Math.PI*h((e.age+.047)/.047))),n.lerp(y.applyQuaternion(s).add(l?e.ball:c),d);let b=e.f.style===`jump`||e.f.style===`dive`;if(b&&e.cradle&&t<0&&n.add(e.cradle),a>0&&t<0){let t=n.clone().sub(e.ball),r=t.length();t.normalize();let i=Math.max(0,r_(e.axis,t)+.037-r);n.addScaledVector(t,i*(1-h((a-.65)/.35)))}if(e.close&&(t<0||e.age<.075)&&a_(e,t,n,t<0&&e.carry?e.carry.clone().slerp(_,d):_),b){let e=Math.sin(Math.PI*d);a||n.add(Yg(.174*t,.047,.233).applyQuaternion(s).multiplyScalar(e)),r.lerp(Yg((.88+.59*e)*t,-.84,-.39).applyQuaternion(s),Math.min(1,d*2.4))}else r.lerp(Yg(.68*t,-1,-.32).applyQuaternion(s),d);if(l){let t=Xg(0,Math.PI/2-e.f.run,0),i=Math.sin(Math.PI*u);n.add(Yg(.048,-.128,.254).applyQuaternion(t).multiplyScalar(i)),n.y=Math.max(n.y,.108);let a=h((e.age-.095)/.094);r.lerp(Yg(1,.14,.48-1.41*a).applyQuaternion(t),h(e.age/.082)*(1-h((e.age-.18)/.067)))}return{q:_,weight:d}}function l_(e,t){t&&(e.handQ?(e.handQ=e.handQ.clone().slerp(t.q,t.weight),e.hand&&=Zg(e.wrist,e.handQ,0,-.063,0)):e.wrapGrip=t)}var u_=(...e)=>new q(...e),d_=(e,t,n)=>new qi().setFromEuler(new Da(e,t,n,`YXZ`)),f_=e=>u_((e.x-50)*d,e.y*d,e.z*d),p_=(e,t,...n)=>u_(...n).applyQuaternion(t).add(e),m_=[[1,4],[5,5],[2,3],[4,1],[5,5],[3,4],[3,5],[2,4],[5,5],[5,5],[1,4],[5,3]];function h_(e,t,n,r,i){if(e.phase===`ready`){let n=.36*Math.tanh(1.65*Math.sin(t*1.3+e.off));return i.multiply(d_(-.035+.04*Math.cos(t*1.6),n,0)),r.multiply(d_(0,.16*n,0)),0}if(e.air&&e.throwAt){let t=e.time-e.throwAt,n=Math.atan2(e.air.z-e.p[0].z,e.air.x-e.p[0].x);return i.slerp(d_(-.1*Math.sin(Math.PI*e.air.t/e.air.duration),Math.PI/2-n,0),h(t/.26)),0}if(e.carrier!==0||e.crossed||e.thrown||e.phase!==`live`)return 0;let a=Be[e.off],o=h((e.time-.14)/.29);if(a.run){let t=h((e.time-.1)/.23);return i.multiply(d_(.18*t,-.26*t*Math.sign(e.p[5].z-e.hash),0)),0}let[s,c]=m_[e.off],l=t=>{let r=e.p[t],i=e.p[0];return Ue(Math.atan2(r.z-i.z,Math.max(1.4,r.x-i.x))-n,-.95,.95)},u=a.read,d=l(u?.primary??s),f=l(u?.outlet??c),p=e=>{let t=h((e-.8)/.35),n=h((e-1.64)/.31),r=d+(f-d)*t;return r+(l(5)-r)*n},m=a.fake?h((e.time-.16)/.22)*(1-h((e.time-.42)/.25)):0,g=h(e.time/.135)*(1-h((e.time-.18)/.145));return i.multiply(d_(.19*g+.17*m-.1*o,-.76*p(e.time)*o*(1-m),0)),r.multiply(d_(.11*m,-.18*p(e.time-.1)*o-.25*m,0)),m}function g_(e,t,n,r,i,a){let o=e.throwAt?e.time+e.after-e.throwAt:0;if(!e.lead||o>=.44||!e.throwAt&&(!e.gather||e.time<.13))return null;let{angle:s,yaw:c,pitch:l}=e.lead,u=e.throwAt?1:Math.min(e.gather,(e.time-.13)/.17),d=h(u/.6),f=h((u-.57)/.43),p=Math.max(0,(u-.56)/.44)**2.25,m=h((u-.45)/.47),g=h(o/.23),_=1-h((o-.17)/.27),v=Math.PI/2-s,y=d_(0,v,0),b=-.58+.89*f+.28*g;return t.slerp(d_(.07,v-.31+.55*m,.06*a),.55*d*_),n.slerp(d_(-.09+.24*f+.19*g+.14*i,v+b,.07*a+.1*f),h(u/.53)*_),r.slerp(d_(-.065+.095*g,v,.02*a),h(u/.38)*_),{frame:y,torso:n,wind:d,drive:f,sweep:p,follow:g,finish:_,origin:f_(_t(e.p[0],s)),ballQ:n.clone().multiply(d_(0,1.31-Math.PI,.18)).slerp(d_(0,-s,.85),d).slerp(d_(0,c,l),f),elapsed:o,progress:u}}function __(e,t,n){let{frame:r,torso:i,wind:a,sweep:o,origin:s}=e,c=4*o*(1-o);n.lerp(p_(t,i,-.346,.807,.128),a).add(u_(-.035,0,.115).applyQuaternion(i).multiplyScalar(4*a*(1-a))).lerp(p_(t,r,-.368,.79,-.17),h((e.progress-.46)/.15)).lerp(s,o).add(u_(-.047*c,.045*c,0).applyQuaternion(r))}function v_(e,t,n,r,i,a){let{frame:o,torso:s,wind:c,drive:l,follow:u,finish:d,origin:f,elapsed:p}=e,m=c*d;if(n>0){let e=p_(t,s,.16,.47,.34).lerp(p_(t,s,.086,.314,.23),l);return i.lerp(e,m),a.lerp(u_(.74,-.62,-.4).applyQuaternion(s),h(c/.46)*d),null}let g=u_(1,.14+.44*l,.23+.34*l).normalize(),_=u_(.04,-1+.42*l,-.12-.66*l),v=_.clone().cross(g).normalize();_.crossVectors(g,v);let y=o.clone().multiply(new qi().setFromRotationMatrix(new _a().makeBasis(v,_,g))),b=u_().addScaledVector(g,-.107).addScaledVector(_,.063).applyQuaternion(o).add(r||f);return b.lerp(p_(t,o,.092,.247,.37),u).add(u_(0,0,5.3*p*Math.exp(-p*24)*d).applyQuaternion(o)),i.lerp(b,m),a.lerp(u_(-.94,-.54-.42*u,-.56+.65*l).applyQuaternion(s),h(c/.46)*d),{q:y,weight:c*(1-h(p/.155))}}var y_=Math.PI*2,b_=(...e)=>new q(...e),x_=(e,t,n)=>new qi().setFromEuler(new Da(e,t,n,`YXZ`)),S_=b_(0,1,0),C_=.098,w_=(e,t,n,r,i)=>b_(n,r,i).applyQuaternion(t).add(e),T_=(e,t=1)=>b_(t*Math.cos(e),0,t*Math.sin(e)),E_=(e,t,n)=>e+(t-e)*n,D_=(e,t,n)=>e+n*Math.atan2(Math.sin(t-e),Math.cos(t-e));function O_(e,t){let n=2.02*(e.x*e.y+e.w*e.z),r=1-2*(e.x*e.x+e.z*e.z),i=t*2*(e.y*e.z-e.w*e.x),a=Math.hypot(n,i),o=Math.max(.05*i,-.162*i)+.031*Math.abs(n)+Math.max(.1005*r+.0065*a,.081*r+.011*a),s=.086*r-.057*i+Math.hypot(.045*n,.142*i),c=.076*r-.057*i+Math.hypot(.058*n,.154*i);return Math.max(o,s,c)-.0025}function k_(e,t){if(e.phase===`ready`||e.after>=.2||e.contact?.time>=.2||e.showcase)return null;let n=e.p[e.carrier>=0?e.carrier:e.air?.id];if(!n)return null;let r=n.id>=11?0:11;if(t.id>=r&&t.id<r+11)return n;if(t!==n)return null;let i=null,a=2.15**2;for(let n=r;n<r+11;n++){let r=e.p[n],o=(t.x-r.x)**2+(t.z-r.z)**2;o<a&&(i=r,a=o)}return i}function A_(e,t,n,r,i,a=0){let o=t.clone().sub(e),s=o.length();s<1e-6?o.copy(S_).multiplyScalar(-1):o.multiplyScalar(1/s);let c=m(s,Math.abs(r-i)+1e-4,r+i-2e-4);t.copy(e).addScaledVector(o,c);let l=(c*c+r*r-i*i)/(2*c),u=Math.sqrt(Math.max(0,r*r-l*l)),d=n.clone().addScaledVector(o,-n.dot(o));d.lengthSq()<1e-9&&d.crossVectors(o,Math.abs(o.y)<.8?S_:b_(1,0,0)),d.normalize();let f=e.clone().addScaledVector(o,l);if(a&&f.y+u*d.y<a){let e=S_.clone().addScaledVector(o,-o.y);if(e.lengthSq()>1e-8){e.normalize();let t=o.clone().cross(e),n=m((a-f.y)/(e.y*u),-1,1),r=d.dot(t)<0?-1:1;d.copy(e).multiplyScalar(n).addScaledVector(t,r*Math.sqrt(1-n*n))}}return f.addScaledVector(d,u)}function j_(e,t){let n=e=>[-1,1].map(t=>w_(e.center,e.torso,t*.216*e.w,.498*e.h,0)),r=[e.head,...n(e)],i=[t.head,...n(t)],a=e.center.clone().sub(t.center).normalize(),o=(e,t,n,r,i)=>{let a=new qi().setFromUnitVectors(n,n.clone().addScaledVector(r,i).normalize());e.torso.copy(a.clone().multiply(e.torso)),e.headQ.copy(a.clone().multiply(e.headQ));for(let n of t)n.sub(e.center).applyQuaternion(a).add(e.center)};for(let n=0;n<14;n++){let n=4e-4,s,c;for(let e=0;e<3;e++)for(let t=0;t<3;t++){if(e===0!=(t===0))continue;let a=(e?.19:.337)-r[e].distanceTo(i[t]);a>n&&(n=a,s=r[e],c=i[t])}if(!s)break;let l=s.clone().sub(c);l.addScaledVector(a,n).normalize();let u=s.clone().sub(e.center),d=c.clone().sub(t.center),f=u.length(),p=d.length();u.normalize(),d.normalize();let m=l.clone().addScaledVector(u,-l.dot(u)),h=l.clone().addScaledVector(d,-l.dot(d)),g=Math.min(.18,n/Math.max(.02,f*m.lengthSq()+p*h.lengthSq()));o(e,r,u,m,g),o(t,i,d,h,-g)}}function M_(e,t,n,r=!1){let i=t.id,a=v(i),{h:o,w:s,build:c,legScale:l}=a,u=o*l,p=e.showcase,g=e.phase===`ready`,_=i>=6&&i<=14,b=e.contact&&(e.carrier===i||i===e.tackle)?e.contact:null,x=Lg(e,t),C=!!b&&e.tackle===i,w=b?e.p[C?e.carrier:e.tackle]:k_(e,t),T=h((e.contact?.time??e.after??0)/.2),E=e.returning?h((e.time+e.after-e.reception.caughtAt)/.172):e.air?h(1-(e.air.duration-e.air.t)/.16)*(e.air.playBall===`pick`&&!e.air.beaten?1-h((e.air.t-e.air.swatAt)/.12):1):1,D=b?1:w?E*(1-T)*h((2.15-Math.hypot(t.x-w.x,t.z-w.z))/1.36):0,O=e.returning?i<11:i>=11,k=b?C?b.dvx:b.pvx:t.vx+(t.recoilX||0),A=b?C?b.dvz:b.pvz:t.vz+(t.recoilZ||0),j=Math.hypot(k,A),{pace:M,length:N,stance:R,reach:ee}=y(j),te=h((j-.18)/2.6),ne=i===0&&!p&&!b&&!e.crossed?(1-D)*h((e.time-.23)/.34)*(1-h(j/1.4))*(e.throwAt?1-h((e.time-e.throwAt)/.43):1):0,re=e.lead?0:ne*(e.gather||0),ie=p?0:g?1:1-h(e.time/.27),ae=x&&i>=11?x.fade:0,oe=_&&!p?(1-ae)*(1-D)*(e.returning?1-E:1)*h(4.5-Math.abs(t.x-e.spot)):0,se=b?h(b.time/b.wrap):0,ce=b?m((b.time-b.wrap*.4)/b.drop,0,1):0,le=ce*ce*(1.48-.48*ce),ue=ce>0?h(ce):0,de=t.launch>0?Math.sin(Math.PI*m(1-t.launch/.38,0,1)):0,fe=t.heading??t.a,pe=b?D_(fe,t.a,se):fe,me=Math.PI/2-pe,he=m(t.bank*(j/5+.13),-.95,.95)*(1-se),ge=m(t.drive,-1,1),_e=Math.max(Math.abs(he),de,.7*se),ve=E_(ie*(i===0?.25:.65),.76+.22*ie,oe),ye=(Math.sin(t.stride-.55)**2-.5)*(.025+.053*M)*te,z=.0032*Math.sin(n*2.7+i*1.871),be=p?C_+.905*u:(.985-.281*ve-.038*M-.106*_e-.025*Math.max(0,-ge)+ye)*o+.91*o*(l-1),xe=P(e,t),Se=be-(O?.091:.018)*D-(C?.085:.01)*se-.056*ne-.115*xe,B=b_((t.x-50)*d,E_(Se,(C?.165:.178)*c,le),t.z*d),Ce=x_(0,me,0),V=.365*he,we=Math.sin(t.stride+.47)*.2*te,Te=i===e.carrier&&!g&&e.time>.235,Ee=i===0&&e.throwAt>0&&!e.lead?m(1-(e.time-e.throwAt)/.38,0,1):0,De=Ee?.49*Ee:we*(Te?.5:1),Oe=E_(p?.015:g?i===0?.13:.41:.065+.3*M+.19*Math.max(0,ge)+.15*_e+(C?.43*se:0)+de*.45,.68+.34*ie,oe),ke=x_(.035+Oe*.13,me-.48*we-.22*ne,V*.28),Ae=p?Math.sin(n*1.01)*.036:0,je=Math.atan2(e.ball.z-t.z,e.ball.x-t.x)-pe,Me=p?.068*Math.sin(n*.71-.2):i===e.carrier?he*.17:-.61*Math.sin(je)*(1-se)*(1-.62*te)*h(Math.hypot(e.ball.z-t.z,e.ball.x-t.x)/.6),H=x_(Oe+z+.085*ne,me+De+Ae-.43*ne-.11*re,V+z),Ne=x_(.04+Oe*.235,me+.18*De+Me,V*.56),Pe=i===0&&!p&&!b?h_(e,n,pe,H,Ne):0,Fe=i===0&&!p&&!b?g_(e,ke,H,Ne,Oe,he):null,Ie=b_(0,0,1).applyQuaternion(Ce),Le=b_(1,0,0).applyQuaternion(Ce),Re=[],ze=[],Be=b?b.axis+b.side*(C?.075:-.035):0,Ve=T_(Be),U=b_(Ve.z,0,-Ve.x),He=b?-b.side*(C?1.53+.98*b.longitudinal:1.96):0;if(D){let e=b_(w.x-t.x,0,w.z-t.z).normalize(),n=b?h(b.time/.158):0,r=S_.clone().addScaledVector(e,O?.205+.145*n:-.08*n);C&&r.addScaledVector(b_(e.z,0,-e.x),.34*b.side*n);let i=new qi().setFromUnitVectors(S_,r.normalize()).multiply(Ce);H.slerp(i,.72*D+.28*n),Ne.slerp(Ce,.48*D+.52*n)}xe&&F(t,H,Ne,xe);let Ue=x&&!x.swat?e_(e,t,fe,H,Ne,x):null,We=Gg(e,t,fe,H,ke,Ne,x);zg(e,t,fe,H,Ne),b&&Fg({c:b,heading:fe,tackler:C,fallAxis:Be,roll:He,collapse:ue,pelvis:ke,torso:H,headQ:Ne});let Ge=fe,Ke=Math.PI/2-Ge,qe=b?x_(0,Ke,0):Ce,Je=b?h(b.time/b.unload):0,Ye=[];for(let e of[-1,1]){let r=(t.stride/y_+(e>0?.5:0))%1,i=m((r-R)/(1-R),0,1),a=r<R||!!(e<0?t.left:t.right),o=a?0:Math.sin(Math.PI*i),c=a?ee-2*N*r:-ee*Math.cos(Math.PI*i)-.225*M*Math.sin(y_*i),l=o*(.046+.083*h(j/2.4)+(.244-.048*_e)*M+.17*M*Math.cos(Math.PI*i)),_=e<0?t.left:t.right,v=w_(B,qe,e*(p?.154:(.113+.119*ve+.096*ne)*s),0,p?.01:-.095*oe+e*(.044+.124*ie+.137*ne));v.y=C_;let y=S(k,A,j,Ge,c,e,he,b?null:t,n),x=b_(B.x+y.x,C_+l,B.z+y.z),C=!!_&&!b;v.lerp(x,h((j-.06)/.54)*(1-.75*se)),_&&Je<1&&v.lerp(b_((_.x-50)*d,C_,_.z*d),1-Je);let w=e<0?t.leftOff:t.rightOff,T=!_&&w&&n>=w.at?1-h((n-w.at)/f):0;T&&(v.x=E_(v.x,B.x+w.x*d,T),v.z=E_(v.z,B.z+w.z*d,T));let E=b_(e*.086*s,0,0).applyQuaternion(ke),D=_?.yaw??w?.plant.yaw??y.yaw,O=_?1-Je:T,P=y.yaw+O*m(D-y.yaw,-.48,.48);if(Ye.push({s:e,tip:o,step:i,ankle:v,hip:E,locked:C,footYaw:P}),Je<1&&!g&&!p){let e=(E.x+B.x-v.x)**2+(E.z+B.z-v.z)**2,t=Math.sqrt(Math.max((.56*u)**2,(.903*u)**2-e));B.y=E_(Math.min(B.y,v.y+t-E.y),B.y,Je)}}if(We&&Kg(We,B,o,Ye),b&&ue>.4){let e=Math.min(...[-1,1].map(e=>w_(B,H,e*.216*s,.498*o,0).y)),t=.111*c-e;B.y+=.5*(t+Math.hypot(t,.008))}let Xe=w_(B,H,0,.737*o+z,.024+.053*Oe);if(r)return{center:B,head:Xe,torso:H,headQ:Ne,h:o,w:s};let Ze=b?M_(e,e.p[C?e.carrier:e.tackle],n,!0):null;Ze&&j_({center:B,head:Xe,torso:H,headQ:Ne,h:o,w:s},Ze),Xe.y=Math.max(.175,Xe.y);let Qe=i===0&&e.carrier===0&&!g&&e.time<=.235,$e=(Te||Qe)&&(!e.air||e.phase===`dead`),et=He>0?ue:0,tt=$e&&i!==0?Ag(B,H,a,et):null;Ue&&n_(Ue,e,t,B,a,tt);let nt=(We?.cover?Rg(e,We,t,B,H,Xe,a):null)??Ue?.ball??tt?.ball??($e?w_(B,H,.017*ne-.072-.137*re,.338+.053*ne+.239*re,.239-.058*re):null),rt=nt,it;if(nt&&Pe&&nt.lerp(w_(B,H,-.205,.174,.328),Pe),nt&&Fe&&__(Fe,B,nt),Qe){let t=w_(B,H,-.012,.347,.39);nt.lerp(t,1-h((e.time-(Fe?.16:.19))/(Fe?.075:.045))),rt=nt.clone();let n=m(e.time/.235,0,1),r=1.15*n-.15*n**(1.15/.15);nt.lerp(b_((e.spot-50)*d,.21*d,e.hash*d),1-r),nt.y+=.066*Math.sin(r*Math.PI);let i=Fe?Fe.ballQ:H.clone().multiply(x_(0,1.31-Math.PI,.18));it=new qi().slerp(i,h((e.time-.163)/.072))}nt&&!tt&&(nt.y=Math.max(.14,nt.y));for(let{s:r,tip:l,step:d,ankle:f,hip:_,locked:v,footYaw:y}of Ye){_.add(B);let x=Ie.clone().addScaledVector(Le,r*(.14+ve*.37)),S=x_(.87*l*te*(1.12-d),y+.065*r,0);if(We&&(qg(We,r,B,f,x,S,Ce,u),f.y=Math.max(f.y,O_(S,o))),b){let e=r*He<0,t=b.side*(C?1:-1),n=(e?.51:.828)*u,i=B.clone().addScaledVector(Ve,-n).addScaledVector(U,t*(e?.174:.069));i.y=e?.077:.149,f.lerp(i,ue);let a=h((b.time-.045)/(.78*b.drop)),s=D_(Ge-Math.atan(r*.14),Be-t*Math.PI/2,a);x.copy(T_(s)),x.y=a*((e?.16:.81)+(C&&b.longitudinal>.25?e?1.21:.06:0)),S.slerp(x_(0,Math.PI/2-Be+t*1.92,1.3*t),ue),f.y=Math.max(f.y,O_(S,o))}xe&&L(t,_,f,x,v,xe,l,b?null:e,n,M_);let T=A_(_,f,x,.464*u,.447*u,.09*c);Re.push({hip:_,knee:T,ankle:f,footQ:S,planted:v,side:r});let E=w_(B,H,r*.216*s,.498*o,0),O=m(-r*Math.cos(t.stride-.24)*te,-1,1),k=w_(B,Ce,r*(.3*s+.067*ie+.088*Math.abs(he)),.005+.265*te+.182*O,.109+.129*te+.305*O);if(p&&k.copy(w_(B,Ce,r*(.315*s+z),-.079*o+z,.041+(z-Ae*.22)*r)),oe&&(k.lerp(w_(B,Ce,r*.242*s,g?-.048:.265,g?.706:.72),oe),i===8&&g&&k.copy(w_(B,Ce,r*.11,-.49,.34))),!p&&i===0&&(g||e.time<.24)&&k.copy(w_(B,H,r*.119,.351,.322)),$e&&i===0){let t=Fe&&r>0?w_(B,H,.014+.017*ne,.305+.053*ne,.269):w_(rt,H,r*.086,-.033,.03);k.lerp(t,Qe?h((e.time-.145)/.062):1)}if(Ee&&r<0){let e=w_(B,H,-.205-.036*Ee,.255+.452*Ee,.401-.12*Ee);k.lerp(e,h(Ee*1.6))}let A=r>0&&tt?D:0,j=A&&He<0?h((ue-.12)/.82):0;if(A){let n=Mg({g:e,p:t,other:w,c:b,heading:fe,wrap:se,collapse:ue,center:B,torso:H,profile:a,under:et,open:j});k.lerp(n,A)}else if(b&&!C&&r===1){let e=B.clone().addScaledVector(Ve,.65).addScaledVector(U,-b.side*.435).setY(.103);He>0&&nt&&e.copy(nt).addScaledVector(S_,.136),k.lerp(e,ue)}let M=Le.clone().multiplyScalar(r*.3).addScaledVector(Ie,-1).addScaledVector(S_,-.52);if(b&&(k.y=Math.max(.097,k.y)-.033*j,M.lerp(U.clone().multiplyScalar((C?1:-1)*b.side).addScaledVector(S_,r*He<0?-.9:.35),ue)),A&&M.lerp(b_(.24,-1,.18).applyQuaternion(H),A*(1-j)),C){let e=k.clone().sub(E).cross(S_).normalize().multiplyScalar(b.side),t=h((ue-.4)/.45);M.addScaledVector(e,t*Math.max(0,.1-M.dot(e)))}xe&&I(t,r,B,H,k,M,xe,b?null:e,n,M_);let N=Fe?v_(Fe,B,r,rt,k,M):C?bg({carrier:Ze,shoulder:E,wrist:k,elbowPole:M,side:r,c:b,wrap:se,collapse:ue,h:o,build:c,center:B}):null,P=tt&&r===-1,F=We&&Jg(We,r,B,E,k,M,P);F&&o_(We,F,nt,k,a),P&&(k.copy(tt.wrist),M.copy(tt.pole));let R=Ue?c_(Ue,r,k,M):null,ee={shoulder:E,elbow:A_(E,k,M,.329*o,.281*o,.075*c),wrist:k,side:r,wrapGrip:F||N};A&&(ee.handQ=Ng(H,ee,A,j)),P&&(ee.hand=tt.hand,ee.handQ=tt.handQ),R&&l_(ee,R),ze.push(ee)}return{center:B,torso:H,pelvis:ke,head:Xe,headQ:Ne,side:Le,forward:Ie,legs:Re,arms:ze,profile:a,ball:nt,ballQ:it??Ue?.ballQ??tt?.ballQ??(nt&&Fe?Fe.ballQ:void 0),down:We?.style===`dive`?We.ground*We.launch:le}}var N_=(...e)=>new q(...e),P_=N_(0,1,0),F_=new qi,I_=[`#db9f76`,`#e0ad89`,`#be8156`,`#c58e65`,`#ca9169`,`#a76745`,`#d5a075`,`#f2be93`,`#bf8764`,`#cc936a`,`#d09d7e`,`#eab78e`,`#d69c73`,`#ad754a`,`#ca9474`,`#945d42`,`#cd916b`,`#edbc92`,`#d6a282`,`#bd8663`,`#c88c60`,`#f2bd98`],L_=`#f1f1ec`;function R_(){let e=sg(),{width:t,height:n}=e.image,r=document.createElement(`canvas`);r.width=t,r.height=n*2;let i=r.getContext(`2d`);i.drawImage(e.image,0,0),i.translate(0,n),i.fillStyle=`#fafafa`,i.fillRect(0,0,t,n);for(let e=0;e<t;e+=6)i.fillStyle=`#04070c1a`,i.fillRect(e,4,1.65,n),i.fillStyle=`#04070c0c`,i.fillRect(e+2,4,1,n);i.fillStyle=`#10121a1f`;for(let e of[4,15,17,224])i.fillRect(0,e,t,1.7);for(let[e,n,r]of[[233,3,-2],[261,-8,4],[280,11,8],[296,-9,-1],[316,4,5],[330,-3,6]])for(let[a,o,s]of[[0,`#13172022`,1.4],[2,`#1418210e`,3],[-2,`#ffffffbb`,1.5]]){let c=i.createLinearGradient(0,0,t,0);c.addColorStop(n>0?0:1,o),c.addColorStop(n>0?.57:.43,o),c.addColorStop(+(n>0),`transparent`),i.strokeStyle=c,i.lineWidth=s,i.beginPath(),i.moveTo(0,e+a),i.bezierCurveTo(82,e+a+r,156,e+a+n,t,e+a+n),i.stroke()}return e.image=r,e.repeat.y=e.offset.y=.5,e}function z_(e){let t=e.attributes.position,n=new Po(new Float32Array(t.count*3),3);for(let e=0;e<t.count;e++){let r=t.getY(e),i=t.getZ(e),a=Math.max(0,Math.min(1,(r-.019)/.016)),o=Math.max(0,-i/.075),s=Math.max(0,i/.06);t.setY(e,r+a*(-.012+.026*o**2+.022*s**2)),t.setZ(e,i-a*.01*s**2);let c=r>.033&&Math.abs(t.getX(e))<.003&&Math.abs(i)<.002?.19:r>.038?.78:r<-.061?.72:1;n.setXYZ(e,c,c,c)}return e.setAttribute(`color`,n),e.computeVertexNormals(),e}async function B_(t){let r=new Ga;t.add(r);let i=[],a=new Wa,o=new J,s=rg(),c=Gh(),l=new Pl({roughness:.72}),u=new Pl({roughness:.91,bumpMap:c,bumpScale:33e-5}),f=new Pl({vertexColors:!0,roughness:.48,metalness:.12}),p=document.createElement(`canvas`);p.width=p.height=64;let m=p.getContext(`2d`),h=m.createRadialGradient(32,32,0,32,32,32);h.addColorStop(0,`#000000ed`),h.addColorStop(.51,`#00000085`),h.addColorStop(1,`#00000000`),m.fillStyle=h,m.fillRect(0,0,64,64);function g(e,t,n=l,a=!0){let o=new uc(e,n,t);return o.count=0,o.frustumCulled=!1,o.castShadow=a,o.receiveShadow=a,o.instanceMatrix.setUsage(oi),r.add(o),i.push(o),o}let _={};for(let e of[`tread`,`trim`,`cage`])_[e]=g(s[e],44,f);let v=cg(f.clone(),`glove`);_.glove=g(s.glove,22,v),_.otherGlove=g(s.otherGlove,22,v);let y=ng(c);_.wrap=g(y.geometry,44,y.material,!1),_.boot=g(z_(s.boot),44,new Pl({vertexColors:!0,roughness:.72}));let[b,x]=await Promise.all([new bu().loadAsync(yn(`art/face-map.png`)),dg()]);b.colorSpace=ei,_.face=g(ag(),22,new Pl({roughness:.66,map:b,vertexColors:!0}));let S=vg(r,!1),C=vg(r,!0,c,R_()),w=Array.from({length:22},()=>g(s.sleeve,2,cg(new Pl({roughness:.85,bumpMap:c,bumpScale:31e-5}))));_.lid=g(s.lid,22,ig()),_.stripe=g(s.stripe,22,cg(new Pl({roughness:.29,metalness:.3,side:2}),`foil`),!1);let T=g(new Wc(.5,.5,1,14),22,u,!1),E=g(new bl(1,1).rotateX(-Math.PI/2),82,new Es({transparent:!0,depthWrite:!1,opacity:.78,map:new zc(p)}),!1),D=Array.from({length:22},()=>{let e=new Rs(s.shirt,cg(new Pl({roughness:.93,bumpMap:c,bumpScale:33e-5})));return r.add(e),e.castShadow=!0,e.receiveShadow=!0,e}),O=new Map,k=new Rs(new xl(.53,.585,64).rotateX(-Math.PI/2),new Es({color:e})),A=new Rs(new xl(.51,.605,64).rotateX(-Math.PI/2),new Es({color:`#171518`}));r.add(x,k,A);function j(e,t,n,r,i=1,s=i,c=i){a.position.copy(t),a.quaternion.copy(n),a.scale.set(i,s,c),a.updateMatrix(),e.setMatrixAt(e.count,a.matrix),r!=null&&e.setColorAt(e.count,o.set(r)),e.count++}function M(e,t,n,r,i,a){j(e,t,r,i,a,t.distanceTo(n),a)}let N=(e,t)=>new qi().setFromUnitVectors(P_,t.clone().sub(e).normalize());function P(e,t,n,r){let i=t.clone().sub(e).normalize(),a=new q(0,1,0).applyQuaternion(r);return new qi().setFromUnitVectors(a,i).multiply(r)}let F=(e,t,n,r,i)=>N_(n,r,i).applyQuaternion(t).add(e);function I(e,t,n,r,i){j(e,t.clone().lerp(n,.5),N(t,n),i,r,t.distanceTo(n),r)}let L=new Float32Array(64),R=0;function ee(e,t,n,r){let i=Math.min(1,1-(e.y-n)/r);i<=0||(L[R++]=e.x,L[R++]=e.z,L[R++]=1/(t*t),L[R++]=i)}function te({legs:e,arms:t,head:n,center:r,down:i,profile:a}){for(let{ankle:t,footQ:n,knee:r}of e)ee(F(t,n,0,-.085,.057),.172,.016,.04),i&&ee(r,.16,.091*a.build,.056);if(i){for(let{elbow:e}of t)ee(e,.113,.06*a.build,.043);ee(n,.216,.16,.068),ee(r,.3,.165*a.build,.092)}}function ne(t,r,i,a){let o=n[a?0:t.away],{center:s,torso:c,pelvis:l,head:u,headQ:d,arms:f,legs:p,profile:{h:m,w:h,build:g},down:v}=i,y=D[r],b=a?r:r+22,x=a?`#dfc58e`:o.ink,k=a?e:o.color,A=I_[(r+(a?0:5))%I_.length];O.has(b)||O.set(b,Yh(r,a)),y.material.map!==O.get(b)&&(y.material.map=O.get(b),y.material.needsUpdate=!0);let N=100+b+(a?0:t.away*50);if(O.has(N)||O.set(N,og(r,a,k)),w[r].material.map!==O.get(N)&&(w[r].material.map=O.get(N),w[r].material.needsUpdate=!0),y.visible=!0,y.position.copy(s),y.quaternion.copy(c),y.scale.set(h,m,g),j(E,N_(s.x,.027,s.z),F_,null,1.42-.31*v,1,1.04-.1*v),v>.03){let e=F(s,c,0,.44*m,0);j(E,N_(e.x,.028,e.z),F_,null,1.17*v,1,1.02*v);for(let{knee:e}of p){let t=Math.max(.01,1.1-e.y*2.4)*v;j(E,N_(e.x,.026,e.z),F_,null,.71*t,1,.66*t)}let t=Math.max(0,1.49-3.15*u.y)*v;t>0&&j(E,N_(u.x,.027,u.z),F_,null,.58*t,1,.58*t);for(let{elbow:e,wrist:t}of f){let n=Math.max(0,1.27-e.y*3.8)*v;n>0&&j(E,N_(e.x,.026,e.z),F_,null,.38*n,1,.38*n);let r=Math.max(0,1.35-t.y*4.2)*v;r>0&&j(E,N_(t.x,.026,t.z),F_,null,.31*r,1,.31*r)}}for(let{hip:e,knee:t,ankle:n,footQ:o,side:s}of p){let c=P(t,e,i.side,l);C.wrap(n,t,e,c,g*(r===12?1.057:1),x,A,a?`#242731`:`#e3e5e4`,i,s,a),j(_.boot,n,o,L_,1.01,1,m),j(_.tread,n,o,null,1.01,1,m);let u=Math.max(.03,1-(n.y-.095)*3.5);j(E,N_(n.x,.026,n.z+.002),ie(o),null,.335*u,1,.548*u)}for(let e of f){let{shoulder:n,elbow:a,wrist:o,side:s,wrapGrip:l}=e,u=P(a,n,i.side,c),d=S.wrap(o,a,n,u,g,A,A,A,i,s),f=F(n,u,0,.098*m,0),p=n.clone().lerp(a,.44);M(w[r],p,f,u,null,g),j(_.wrap,o,d,null,g,1,g);let h=e.handQ||d.clone().multiply(new qi().setFromAxisAngle(P_,-s*(t.showcase?1.16:.92)));l&&h.slerp(l.q,l.weight);let v=e.hand||F(o,h,0,-.063,0);e.hand||(v.y=Math.max(.063,v.y)),j(s<0?_.glove:_.otherGlove,v,h,null,g)}let L=F(s,c,0,.54*m,0);I(T,L,u,.152*g,A);let R=re(m);j(_.face,u,d,a?r===12?`#fff6eb`:`#f2e1da`:`#e3c2ac`,R),j(_.lid,u,d,a?`#11141a`:`#b3bfca`,R),j(_.stripe,u,d,a?`#efdbb0`:o.ink,R),j(_.cage,u,d,null,R),j(_.trim,u,d,null,R)}function re(e){return 1+(e-1)*.36}function ie(e){let t=N_(0,0,1).applyQuaternion(e);return new qi().setFromAxisAngle(P_,Math.atan2(t.x,t.z))}return(e,t,n=!1,a,o=!0)=>{if(R=0,n&&L.fill(0),r.visible=!!e,!e)return;for(let e of i)e.count=0;let s=e.phase===`ready`?t:e.time+e.after,c;for(let t of e.p){let r=t.id;if(e.showcase&&(r!==e.controlled||e.showBall)){D[r].visible=!1;continue}let i=M_(e,t,s);n&&(e.showcase||r===(e.carrier>=0?e.carrier:e.air?.id)||r===e.air?.challenger||e.contact&&r===e.tackle)&&te(i),a&&(a[r]=i),ne(e,r,i,e.entrance||(r<11?!e.pos:!!e.pos)),(r===e.carrier||e.air&&i.ball)&&(c=i)}x.userData.contactShade?.(n?c:null),e.showBall&&(j(E,N_(7.2,.004,5.3),F_,null,.5,1,.31),j(E,N_(7.2,.005,5.3),F_,null,.25,1,.13)),S.finish(),C.finish();for(let e of i){if(e.count>e.instanceMatrix.count)throw Error(`Athlete instance capacity exceeded`);e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}let l=e.p[e.controlled];if(k.visible=A.visible=o&&!n&&!e.showcase,k.position.set((l.x-50)*d,.048,l.z*d),A.position.copy(k.position),A.position.y=.042,x.visible=!e.entrance&&(!e.showcase||!!e.showBall),e.showBall){x.position.set(7.2,.084,5.3),x.rotation.set(.47,0,0);return}let u=e.ball;if(x.position.set((u.x-50)*d,Math.max(.086,u.y*d),u.z*d),c?.ball&&x.position.copy(c.ball),c?.ball&&(!e.air||c.ballQ))c.ballQ?x.quaternion.copy(c.ballQ):(x.quaternion.copy(c.torso),x.rotateY(1.31-Math.PI),x.rotateZ(.18));else{let t=e.air;if(x.rotation.set(0,t?-Math.atan2(t.z-t.start.z,t.x-t.start.x):0,t?Math.atan2((t.vy-10.728*t.t)*t.duration,Math.hypot(t.z-t.start.z,t.x-t.start.x)):0,`YZX`),t&&(x.rotateX(Math.min(t.t,t.duration)*52),t.batted)){let n=(1-Math.exp(-3.2*e.after))/3.2;x.rotateX(22*n),x.rotateZ(14*t.swatSide*n)}}return n?L:null}}var V_=Math.PI*2,H_=(e,t,n)=>new q(e,t,n),U_=(e,t,n,r=0)=>H_(e*Math.sin(n)+r*Math.cos(n),t,e*Math.cos(n)-r*Math.sin(n)),W_=e=>new J(e);function G_(e){e.updateMatrixWorld(!0);let t=H_(),n=W_(`#4d5d73`),r=W_(`#efb25f`),i=W_(`#c4baa7`),a=W_(),o=new Es({vertexColors:!0,side:2,fog:!1});o.onBeforeCompile=e=>{e.vertexShader=`varying vec3 canopy;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 canopy = (modelMatrix * vec4(position,1.)).xyz;`),e.fragmentShader=`varying vec3 canopy;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 span = canopy.xz / vec2(66.,43.);
      float a = atan(span.x, span.y);
      float distanceToBank = abs(length(span)-1.);
      float seam = 1.-smoothstep(.016,.046,abs(fract(a * 38.197)-.5));
      float pleat = .042*cos(48.*a);
      float spill = exp(-3.4*distanceToBank)*(.52+.48*cos(24.*a));
      diffuseColor.rgb *= .88 + pleat - seam*.24;
      diffuseColor.rgb += vec3(.22,.132,.05)*spill + vec3(.042,.068,.125)*exp(-14.*distanceToBank);
      `)};let s={"Material.007":`#17202c`,"Material.013":`#514235`,"Material.001":`#292931`,"Material.003":`#62677b`,"Material.014":`#3d444e`,"Material.015":`#c1b8a1`,"Material.047":`#473928`,"CC-07.008":`#363a43`};e.traverse(e=>{if(!e.isMesh)return;let c=e.material,l=c.name;if(/kich-thuoc|Material\.(058|057|044|056|055|054|053)|SAN\.002|CC-08/.test(l)){e.visible=!1;return}if(c.map&&=null,l!==`Material.043`){c.color.set(s[l]||`#303844`),(l===`Material.001`||l===`Material.013`)&&(c.metalness=.42,c.roughness=.39);return}let u=e.geometry.attributes.position,d=new Po(new Float32Array(u.count*3),3);for(let o=0;o<u.count;o++){t.fromBufferAttribute(u,o).applyMatrix4(e.matrixWorld);let s=t.x/122,c=t.z/106,l=Math.hypot(s,c),f=Math.atan2(s,c),p=(.5+.5*Math.cos(f*24))**2,m=Ki.smoothstep(l,.46,.98)*Ki.smoothstep(t.y,21,31),h=.68+.27*Math.sin(f*8)+.05*Math.sin(f*3);a.copy(n).lerp(i,.27*Ki.smoothstep(t.y,48,58)).lerp(r,m*(.16+.72*p)*h),t.y<25&&a.multiplyScalar(.21),d.setXYZ(o,a.r,a.g,a.b)}e.geometry.setAttribute(`color`,d),e.material=o})}function K_(e){let t=[],n=[],r=[];function i(e,i,a,o,s){let c=t.length/3;for(let r of[e,i,a,o])t.push(r.x,r.y,r.z),n.push(s.r,s.g,s.b);r.push(c,c+1,c+2,c,c+2,c+3)}function a(e,t,n,r){let a=t.clone().sub(e).normalize(),o=a.clone().cross(Math.abs(a.y)>.94?H_(1,0,0):H_(0,1,0)).setLength(n),s=a.clone().cross(o).setLength(n),c=e=>[e.clone().add(o),e.clone().add(s),e.clone().sub(o),e.clone().sub(s)],l=c(e),u=c(t);for(let e=0;e<4;e++){let t=(e+1)%4;i(l[e],l[t],u[t],u[e],r.clone().multiplyScalar([1,.6,.33,.84][e]))}}function o(){let i=new Jo;i.setAttribute(`position`,new Y(t,3)),i.setAttribute(`color`,new Y(n,3)),i.setIndex(r);let a=new Rs(i,new Es({vertexColors:!0,side:2}));a.name=`Foundry trusses and aisles`,e.add(a)}return{beam:a,quad:i,finish:o}}function q_(e,t,n,r){let i=n(512,96,e=>{e.fillStyle=`#121c26`,e.fillRect(0,0,512,96);for(let t=0;t<16;t++)for(let n=0;n<3;n++){let r=16+t*32,i=16+n*32,a=e.createRadialGradient(r,i,5,r,i,16);a.addColorStop(0,`#ffffff`),a.addColorStop(.73,`#f7fbff`),a.addColorStop(.82,`#a8bed2`),a.addColorStop(1,`#314152`),e.fillStyle=a,e.fillRect(r-15,i-15,30,30)}}),a=n(384,128,e=>{function t(t,n,r,i){e.save(),e.translate(t,64),e.scale(n,r);let a=e.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,`#fff`),a.addColorStop(.14,`#d6e8ffc0`),a.addColorStop(.44,`#b1d5ff44`),a.addColorStop(1,`#669cff00`),e.globalAlpha=i,e.fillStyle=a,e.fillRect(-1,-1,2,2),e.restore()}e.globalCompositeOperation=`lighter`,t(192,187,61,.55),t(192,185,7,.47),t(145,38,37,.85),t(232,45,42,.9)}),o=new Wa,s=(e,t)=>new uc(new bl(1,1),new Es({map:e,fog:!1,side:2,transparent:t,depthWrite:!t,blending:t?2:1,forceSinglePass:!0}),42),c=s(i,!1),l=s(a,!0),u=[],d=W_(`#191b21`),f=W_(`#9b9c9a`),p=W_(`#c29f69`),m=(e,t,n)=>H_((66+t)*Math.cos(e),29.8+Math.cos(e*2)*.85+n,(43+t)*Math.sin(e)),h=0;for(let e=0;e<42;e++){let n=e*V_/42,i=Math.PI/42,a=m(n-i,.8,.77),s=m(n+i,.8,.77),g=m(n,.8,1.63);t.beam(a,s,.17,d),t.beam(a,g,.068,f),t.beam(s,g,.068,f),t.beam(g,m(n+2*i,.8,1.63),.115,p);let _=(Math.abs(Math.cos(n))**3.7+Math.abs(Math.sin(n))**3.7)**(-1/3.7),v=H_(70.2*Math.cos(n)*_,39.65,47.55*Math.sin(n)*_);if(t.beam(g,v,.075,d),t.beam(a,v,.05,f),Math.abs(Math.sin(n-1.025))<.22)continue;let y=m(n,0,0);e%3==1&&u.push(y),o.position.copy(y),o.lookAt(0,0,0),o.scale.set(5.78,.99,1),o.updateMatrix(),c.setMatrixAt(h,o.matrix),o.position.multiplyScalar(.995),o.scale.set(17.8,7.1,1),o.updateMatrix(),l.setMatrixAt(h,o.matrix),l.setColorAt(h,W_(e%5==1?`#ffecd1`:`#cfeaff`).multiplyScalar(.25+.43*r()));let b=m(n,.28,.78);t.beam(b,y,.13,d),h++}c.count=l.count=h,e.add(c,l),J_(e,u)}function J_(e,t){let n=new Uu;n.setAttribute(`position`,new Y([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),n.setIndex([0,1,2,1,3,2]),n.setAttribute(`bulb`,new nc(new Float32Array(t.flatMap(e=>e.toArray())),3)),n.instanceCount=t.length;let r=new Rs(n,new Ml({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,blending:2,vertexShader:`
      attribute vec3 bulb;
      varying vec2 local;
      varying float response;
      void main(){
        vec3 axis = normalize(vec3(-bulb.x*.47,-bulb.y,-bulb.z*.62));
        vec3 sight = cameraPosition - bulb;
        vec3 across = normalize(cross(axis,normalize(sight)));
        float reach = position.y;
        vec3 p = bulb + axis*(21.*reach) + across*position.x*(4.9+reach*8.6);
        local = position.xy;
        response = smoothstep(.06,.94,dot(normalize(sight),axis))*smoothstep(12.,38.,length(sight));
        gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
      }
    `,fragmentShader:`
      varying vec2 local;
      varying float response;
      void main(){
        float mask = (1.-smoothstep(.0,1.,abs(local.x))) * smoothstep(0.,.055,local.y);
        float dust = mask * pow(max(0.,1.-local.y),2.25)*response;
        gl_FragColor = vec4(.57,.72,1.,.122*dust);
        #include <colorspace_fragment>
      }
    `}));r.frustumCulled=!1,e.add(r);let i=new Sl(286,48,21,0,V_,0,Math.PI/2),a=i.attributes.position,o=[],s=W_(`#081229`),c=W_(`#5f7593`),l=W_(`#b78886`);for(let e=0;e<a.count;e++){let t=Math.max(0,a.getY(e)/286),n=c.clone().lerp(s,1-(1-t)**3.8);n.lerp(l,Math.max(0,a.getX(e)/286)**4*(1-t)**4),o.push(n.r,n.g,n.b)}i.setAttribute(`color`,new Y(o,3));let u=new Rs(i,new Es({vertexColors:!0,side:1,fog:!1,depthWrite:!1}));u.renderOrder=10,e.add(u)}function Y_(e,t,n){let r=t(1024,112,e=>{e.fillStyle=`#0f141d`,e.fillRect(0,0,1024,112);for(let t=0;t<4;t++){let r=t*256;e.save(),e.translate(r,0),e.globalAlpha=[1,.56,.79,.39][t];let i=e.createLinearGradient(0,0,0,112);for(let[e,t]of[[0,`#141a20`],[.2,`#ac6840`],[.5,`#ffe1a0`],[.72,`#9e7c57`],[1,`#1b2631`]])i.addColorStop(e,t);e.fillStyle=i,e.fillRect(5,17,246,82),e.fillStyle=`#fff5d6`,e.fillRect(22,26,206,3);for(let t=0;t<14;t++){let t=9+n()*233,r=58+n()*22;e.fillStyle=n()<.6?`#211d21`:`#4f4033`,e.beginPath(),e.arc(t,r,5,0,V_),e.fill(),e.fillRect(t-8,r+6,16,99-r)}e.fillStyle=`#211f25`;for(let t=35;t<253;t+=31)e.fillRect(t,16,4,84);e.fillRect(4,78,248,4),e.restore()}e.fillStyle=`#ffe1a3`,e.fillRect(0,5,1024,4),e.fillStyle=`#adb4b9`,e.fillRect(0,97,1024,3)});r.wrapS=jn;let i=[],a=[],o=[],s=[61.7,62.1,63.6,66,69.4,73.9,78.5,82.6,85.5,87.4,88.3,88.5,88.6],c=0,l;for(let e=0;e<=192;e++){let t=e*V_/192,n=24*Math.acos(Math.min(1,Math.abs(Math.cos(t))))/Math.PI,r=Math.min(11,Math.floor(n)),u=U_(Ki.lerp(s[r],s[r+1],n-r)+.11,0,t);if(l&&(c+=u.distanceTo(l)),l=u,i.push(u.x,13.64,u.z,u.x,15.96,u.z),a.push(-c,0,-c,1),e){let t=e*2;o.push(t-2,t-1,t,t-1,t+1,t)}}for(let e=0;e<a.length;e+=2)a[e]*=24/c;let u=new Jo;u.setAttribute(`position`,new Y(i,3)),u.setAttribute(`uv`,new Y(a,2)),u.setIndex(o),e.add(new Rs(u,new Es({map:r,side:2,fog:!1})))}function X_(e,t,n,r,i,a,o){let s=W_(`#121921`),c=W_(`#04070e`),l=W_(`#755f47`),u=(e,a,o=0)=>U_(t+o,r+a,n,e*i),d=(t,n,r,i=0)=>e.quad(u(-1,t,i),u(1,t,i),u(1,n,i),u(-1,n,i),r);d(0,a,c,o),d(a-.43,a+.08,s),d(a-.39,a-.29,W_(`#efd39d`),-.04);for(let t of[-1,1])e.quad(u(t,0),u(t,a),u(t,a,o),u(t,0,o),s),e.beam(u(t,0),u(t,a),.08,l),e.beam(u(t,.8),u(t,.8,o),.045,l),e.beam(u(t,a-.48),u(t,a-.48,o),.051,W_(`#fff1bd`));let f=(t,n,r,i,a,o)=>e.quad(u(t,r,a),u(n,r,a),u(n,i,a),u(t,i,a),W_(o));if(i<4){let t=o-.08;f(-.84,.84,.1,a-.45,t,`#354354`),f(-.82,.82,a-.89,a-.77,t-.04,`#ecc995`),f(-.17,.17,a-.79,a-.55,t-.05,`#fff1cf`);for(let n of[-1,1])f(n*.11,n*.72,.03,a-.91,t-.04,`#171d26`),f(n*.28,n*.55,a-1.48,a-1,t-.07,`#ad8560`),e.beam(u(n*.85,1.04),u(n*.85,1.04,t),.052,l);e.beam(u(-.82,.91),u(.82,.91),.05,l)}else{f(-.86,.86,.08,4.62,o-.03,`#191e28`);for(let e=-2;e<=2;e++)f(e*.29-.13,e*.29+.13,.05,3.96,o-.08,`#080d15`),f(e*.29-.1,e*.29+.1,3.76,3.85,o-.1,`#cd9362`);for(let t=0;t<4;t++){let n=o*(t+1)/5,r=a-1-t*.43,i=W_(`#ffdda1`).multiplyScalar(1.24-.23*t);for(let a of[-1,1]){let o=a*(.91-t*.069);e.beam(u(o,0,n),u(o,r,n),.13,l),e.beam(u(o,r-.65,n),u(o,r,n),.14,i)}e.beam(u(-.94,r,n),u(.94,r,n),.13,l),e.beam(u(-.59,r-.14,n),u(.59,r-.14,n),.061,i)}}}function Z_(e,t){return e%20==0&&Math.abs(e)!==120&&t>=6.24&&t<=8.32||e%20!=0&&t>=18.72&&t<=20.8}function Q_(e,t,n,r){let i=r(3174),a=K_(e);q_(e,a,n,i),Y_(e,n,i),X_(a,47.7,Math.PI,.1,7.24,7.6,8.55);let o=new Map,s=[],c=[],l=[],u=W_(`#ffdb98`),d=W_(`#d3edff`);for(let e of t){let[t,n,r]=e,f=Math.round(240*Math.atan2(t,r)/V_),p=Math.round(f/10)*10;if(Math.abs(f-p)<=1&&Z_(p,n))f===p&&(n===6.24||n===18.72)&&X_(a,Math.hypot(t,r)-1.48,f*V_/240,n-.15,e[4]*1.33,2.77,.91);else if(f%10==0)o.has(f)||o.set(f,[]),o.get(f).push(e);else if(s.push(e),i()<.104){let e=1-1.07/Math.hypot(t,r);c.push(t*e,n+.4+i()*.46,r*e);let a=(i()<.5?u:d).clone().multiplyScalar(.39+.73*i());l.push(a.r,a.g,a.b)}}let f=W_(`#414956`),p=W_(`#93857a`);for(let[e,t]of o){let n=e*V_/240;t.sort((e,t)=>e[1]-t[1]);let r;for(let[e,i,o,,s]of t){let t=Math.hypot(e,o)-.85,u=(e,r)=>U_(t,i+r,n,e*s);a.quad(u(-.45,-.19),u(.45,-.19),u(.45,.26),u(-.45,.26),f),a.quad(u(-.45,.18),u(.45,.18),u(.45,.25),u(-.45,.25),p),r&&i-r.y<.6&&Math.abs(r.r-t)<3.4&&a.beam(r.rail,u(.35,.79),.034,p),Math.round(i/.52)%3==0&&(a.beam(u(.35,.2),u(.35,.79),.035,p),c.push(...u(-.33,.3).toArray()),l.push(1,.72,.36)),r={r:t,y:i,rail:u(.35,.79)}}}let m=new Jo;return m.setAttribute(`position`,new Y(c,3)),m.setAttribute(`color`,new Y(l,3)),e.add(new Ic(m,new jc({vertexColors:!0,size:.235,transparent:!0,opacity:.86,depthWrite:!1,fog:!1}))),a.finish(),s}function $_(e,t){let n=1024,r=document.createElement(`canvas`);r.width=n,r.height=576;let i=r.getContext(`2d`),a=i.createImageData(n,576),o=a.data,s=Float32Array.from({length:65536},()=>t()-.5);function c(e,t){let n=Math.floor(e),r=Math.floor(t),i=n&255,a=n+1&255,o=(r&255)*256,c=(r+1&255)*256,l=e-n,u=t-r,d=l*l*(3-2*l),f=u*u*(3-2*u);return((1-d)*s[o+i]+d*s[o+a])*(1-f)+((1-d)*s[c+i]+d*s[c+a])*f}for(let e=0,r=0;e<576;e++){let i=(e-288)/8,a=Math.min(1,Math.max(0,(Math.abs(i)-12)/19)),s=Math.floor(i/6.66)&1,l=.26+.74*Math.exp(-i*i/46);for(let e=0;e<n;e++,r+=4){let u=(e-n/2)/8,d=c(.27*u,.27*i),f=c(u*1.11,i*1.11),p=c(u*3.45+1.2*d,i*3.45),m=Math.floor((u+d*.09)/5)&1,h=c(u*1.5,i*.12),g=(1-.46*a*a-(u/66)**6*.27)*(.967+.078*Math.cos((u+.15*i)*.214)+.081*Math.cos(.146*i-.05*u))*(.914+.138*m+.048*s+h*.048),_=l*Math.max(0,-.11+d*.66+f*.47+p*.55),v=d*14+f*10+p*12+(t()-.5)*10,y=h*4-d*12+p*5,b=Math.tanh(i/12);o[r]=(55+v*.86+y+_*48+5*b)*g,o[r+1]=(109+v-_*16)*g,o[r+2]=(55+v*.68-y*.48-_*9-4*b)*g+10*a,o[r+3]=255}}i.putImageData(a,0,0),e.drawImage(r,0,0,e.canvas.width,e.canvas.height)}function e1(e){let t=new Uint8ClampedArray(1048576);for(let n=0;n<t.length;n+=4)t[n]=80+e()*96,t[n+1]=95+e()*66,t[n+2]=0,t[n+3]=255;for(let n=0;n<66e3;n++){let n=e()*512,r=e()*512,i=e()*Math.PI*2,a=2+Math.floor(e()*5),o=Math.sin(i)*.77+.18,s=Math.cos(i)*.84-.14,c=85+e()*83;for(let e=0;e<a;e++){let i=4*((Math.floor(r+s*e)&511)*512+(Math.floor(n+o*e)&511));t[i]=c+96*(e/(a-1)-.5),t[i+1]=128+90*o,t[i+2]=e===a-1&&c>140?255:0}}let n=new Qs(new Uint8Array(t.buffer),512,512);return n.wrapS=n.wrapT=jn,n.magFilter=Ln,n.minFilter=zn,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n}function t1(e,t){let n=new Il({map:e}),r=e1(t);return n.onBeforeCompile=e=>{e.uniforms.fibreMap={value:r},e.fragmentShader=`uniform sampler2D fibreMap;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      vec2 turfPos = (vMapUv - .5) * vec2(117.0432, -65.8368);
      vec3 thread = texture2D(fibreMap, turfPos / 2.62).rgb;
      vec2 crossGrain = texture2D(fibreMap, mat2(.79, .61, -.61, .79) * turfPos / 9.4).rg;
      vec2 nap = vec2(thread.g, crossGrain.g)-.50;
      vec2 printed = vMapUv + nap * vec2(.00015, .00026);
      diffuseColor *= texture2D(map, printed);
      float chalk = smoothstep(.28, .64, diffuseColor.r);
      float fleck = (thread.r-.50)*1.24 + (crossGrain.r-.50)*1.05;
      diffuseColor.rgb *= 1. + fleck * (1.-.56*chalk);
      diffuseColor.rgb *= 1.-chalk*(.08+.18*thread.b);
      `).replace(`#include <opaque_fragment>`,`
      // Grazing highlights follow the compressed nap and the two opposing banks.
      vec3 sight = normalize(cameraPosition - vec3(turfPos.x,0.,turfPos.y));
      vec3 fibreNormal = normalize(vec3(nap.x*.34,1.,nap.y*.39));
      vec3 reflection = reflect(-sight,fibreNormal);
      vec3 lamps = normalize(vec3(-19.,36.,32.));
      vec3 opposite = normalize(vec3(19.,21.,-38.));
      float keyGlint = pow(max(0.,dot(reflection,lamps)),22.);
      float coolGlint = pow(max(0.,dot(reflection,opposite)),23.);
      float facing = 1. - clamp(sight.y,0.,1.);
      float grain = .40+thread.b*1.35+abs(fleck);
      vec3 lustre = (vec3(1.,.95,.74)*keyGlint+vec3(.66,.84,1.)*coolGlint)*.068;
      float brightness = clamp(outgoingLight.g*7.,.08,1.);
      outgoingLight += (lustre+vec3(.011,.016,.011)*facing*facing)*grain*brightness;
      #include <opaque_fragment>`)},n}function n1(e,t,n){let r=n(76);return t1(t(4096,2304,t=>{$_(t,r),t.translate(2048,1152),t.scale(32,32);let n=(e,n,r,i,a=`#f6f5e8`)=>{t.fillStyle=a,t.fillRect(e-r/2,n-i/2,r,i)};t.globalAlpha=.9;for(let e of[-1,1]){n(e*55,0,10,He*2,`#161b21`),t.save(),t.translate(e*55,0),t.rotate(e*Math.PI/2),t.scale(1.56,1),t.font=`900 8.7px Barlow, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#e7cc97`,t.fillText(`F O R G E`,0,-.36,28),t.restore(),n(e*61,0,2,He*2+4),n(0,e*(He+1),120,2);for(let t=-60;t<60;t+=2)n(t+.9,e*(He+4),1.12,.12,`#efca44`);for(let t=-25;t<25;t+=2)n(t+.9,e*(He+7.5),1.12,.13,`white`)}for(let e=-50;e<=50;e++){if(e%5==0)n(e,0,.13,He*2);else for(let t of[-1,1])n(e,t*2.75,.105,.666),n(e,t*(He-.49),.105,.66);if(e%10==0&&Math.abs(e)<50)for(let n of[-1,1]){t.save(),t.translate(e,n*(He-10)),n<0&&t.rotate(Math.PI),t.font=`800 2.72px Barlow`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#f4f5eb`;let r=String(50-Math.abs(e));t.fillText(r[0],-.87,-.12),t.fillText(r[1],.87,-.12),e&&(t.scale(Math.sign(e)*n,1),t.beginPath(),t.moveTo(1.75,-.5),t.lineTo(2.42,-.33),t.lineTo(1.75,-.15),t.fill()),t.restore()}}t.drawImage(e,-6.4,-6.4,12.8,12.8);for(let e=0;e<2200;e++){let e=r()*98-49,t=(r()+r()-1)*26,i=r()-.5,a=r()-.5;for(let o=0;o<15;o++){let o=r()*.35;n(e+i*o+r()*.09,t+a*o+r()*.08,.035,.038,r()>.36?`#182c1840`:`#e1c3904d`)}}}),r)}var r1=2*Math.PI,i1=.9144,a1=(e,t)=>new Es({color:e,...t});function o1(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}function s1(e,t,n,r=0,i=0,a=0){let o=new Rs(t,n);return e.add(o),o.position.set(r,i,a),o}function c1(e,t,n,r,i,a,o,s){return s1(e,new Uc(a,o,s),a1(t),n,r,i)}function l1(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);n?.(i);let a=new zc(r);return a.colorSpace=ei,a.anisotropy=8,a}function u1(e){let t=new Image;return t.src=`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(e.replace(`<svg`,`<svg width="512" height="512"`)),t.decode().then(()=>t)}function d1(e,t,n){let r=o1(8843),i=[],a=[],o=[],s=[],c=[],l=[];function u(e,t,n,u,d,f){if(r()<.009)return;let p=r()<.62?0:r()<.84?1:2,m=1.26*(.94+r()*.1),h=Math.min(.98,d/(m*8.78)),g=.01+r()*(.98-h),_=g+h;r()>.5&&([g,_]=[_,g]);let v=d*.506,y=Math.cos(u),b=Math.sin(u),x=i.length/3,S=.93+.15*Math.cos(.48*e+.37*n+.16*t)+.095*Math.cos(1.5*e+.46*n),C=Math.atan2(e,n),w=.68+.27*Math.cos(C*12+t*.19)+.09*Math.cos(C*24-t*.54),T=Math.exp(-((t-15.9)**2)/5.4)+.81*Math.exp(-((t-2.6)**2)/6),E=Math.exp(-((t-21.5)**2)/8)*(.55+.45*Math.cos(C*12)),D=(.59-.35*f+.62*T+.46*E)*(.47+r()*1.18)*S*w,O=r()*6.28;for(let r of[0,1])for(let s of[-1,1]){i.push(e+s*v*y,t+r*m,n-s*v*b),l.push(e,n,s*v),a.push(s===1?_:g,1-(p+(r?.012:.974))/3);let u=D*(r?1:.38);o.push(u*(.82+.39*T),u,u*(1.18-.36*T)),c.push(O,r)}s.push(x,x+1,x+3,x,x+3,x+2)}for(let[e,n,r,i,a]of t){let t=1/Math.hypot(e,r);u(e-.42*e*t,n-.19,r-.42*r*t,i,a*1.065,n/33)}let d=new Jo;for(let[e,t,n]of[[`position`,i,3],[`uv`,a,2],[`color`,o,3],[`wave`,c,2],[`seat`,l,3]])d.setAttribute(e,new Y(t,n));d.setIndex(s);let f={value:0},p={value:0};n.colorSpace=ei;let m=a1(0xffffff,{map:n,vertexColors:!0,alphaTest:.34,side:2});return m.onBeforeCompile=e=>{e.uniforms.uClock=f,e.uniforms.uCheer=p,e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
      vec3 kit=diffuseColor.rgb;
      float blue=smoothstep(.025,.13,kit.b-kit.r);
      float gold=smoothstep(.14,.32,kit.g-kit.b)*smoothstep(.2,.55,kit.r);
      kit=mix(kit,vec3(.019,.038,.069)+.14*kit,blue);
      float neutral=dot(kit,vec3(.2126,.7152,.0722));
      kit=mix(kit,vec3(.82,.89,1.)*neutral,.54);
      diffuseColor.rgb=mix(kit,vec3(1.6,1.16,.54),gold);`),e.vertexShader=`attribute vec3 seat;attribute vec2 wave;uniform float uClock,uCheer;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      vec2 eye = cameraPosition.xz-seat.xy;
      vec2 side = vec2(eye.y,-eye.x)/max(0.01,length(eye));
      transformed.xz = seat.xy + side*seat.z;
      transformed.y += wave.y*(0.019*sin(wave.x+uClock*3.) + uCheer*(0.24 + 0.12*sin(uClock*9.0+wave.x)));`)},s1(e,d,m),(e,t,n)=>{f.value=e,p.value=t}}function f1(e,t){let n=[],r=[],i=[],a=[61.7,63.6,70.2,79.5,86,88.3,88.6],o=Array.from({length:145},(e,t)=>{let n=t*r1/144,r=Math.acos(Math.min(1,Math.abs(Math.cos(n))))*12/Math.PI,i=Math.min(5,Math.floor(r)),o=a[i]+(a[i+1]-a[i])*(r-i)-1.15;return[Math.sin(n)*o,Math.cos(n)*o]}),s=[0];o.slice(1).forEach(([e,t],n)=>s.push(s[n]+Math.hypot(o[n][0]-e,o[n][1]-t))),o.forEach(([e,t],a)=>{n.push(e,12.95,t,e,14.030000000000001,t);let o=s[a]/s.at(-1)*-16;if(r.push(o,0,o,1),a){let e=a*2;i.push(e-2,e-1,e,e-1,e+1,e)}});let c=new Jo;return c.setAttribute(`position`,new Y(n,3)),c.setAttribute(`uv`,new Y(r,2)),c.setIndex(i),s1(e,c,a1(0xffffff,{map:t,side:2,toneMapped:!1,fog:!1})),e=>{t.offset.x=e*.036}}function p1(e,t){let n=n1(t,l1,o1),r=s1(e,new bl(128*i1,72*i1),n);r.name=`turf`,r.rotation.x=-Math.PI/2,r.receiveShadow=!0,c1(e,`#20362b`,0,-.107,0,140,.15,91)}function m1(e){for(let t of[-1,1]){let n=(n,r,i,a,o,s)=>s1(e,new Wc(o,o,i,18),new Pl({color:s}),t*n,a,r),r=60*i1,i=`#ffcc1b`;n(56.464,0,2.65,1.325,.112,i),n(56.464,0,1.84,.92,.23,`#122030`),s1(e,new Cl(new tl([new q(t*56.464,2.55,0),new q(t*56.184,2.98,0),new q(t*r,3.048,0)]),14,.11,10),new Pl({color:i})),n(r,0,5.639,3.048,.078,i).rotation.x=Math.PI/2;for(let a of[-1,1]){let o=a*2.8194;n(r,o,10.67,8.38,.071,i),c1(e,`#ff7b24`,t*r+.18,13.7,o,.44,.066,.013);for(let n of[50,60])c1(e,`#ff600e`,t*i1*n,.228,a*(He*i1+.06),.123,.456,.123)}}}function h1(e){let t=l1(1536,192,e=>{let t=e.createLinearGradient(0,0,0,96);t.addColorStop(0,`#382e22`),t.addColorStop(.4,`#17191e`),t.addColorStop(1,`#090c11`),e.fillStyle=t,e.fillRect(0,0,1536,96),e.transform(1,0,-.27,1,0,0);let n=e.createLinearGradient(8,0,465,0);n.addColorStop(0,`#d4b174`),n.addColorStop(.48,`#fff2c9`),n.addColorStop(1,`#d7b576`),e.fillStyle=n,e.fillRect(36,0,422,96);for(let t=0;t<6;t++)e.fillStyle=`rgba(235,208,158,`+(.82-t*.13)+`)`,e.fillRect(464+t*17,0,9,96),e.fillRect(1518-t*17,0,9,96);e.setTransform(1,0,0,1,0,0),e.font=`italic 900 74px Barlow`,e.textAlign=`center`,e.fillStyle=`#0e1419`,e.fillText(`FERRUM 99`,235,73),e.fillStyle=`#fff9ea`,e.fillText(`FERRUM  FORGE`,782,73,428),e.fillStyle=`#f7d596`,e.font=`800 62px Barlow`,e.fillText(`THE  FOUNDRY`,1229,69,362),e.fillStyle=`#ffe4a7`,e.fillRect(0,0,1536,6),e.fillRect(0,90,1536,6),e.fillStyle=`#0001`,e.fillStyle=`#10131a`,e.fillRect(0,96,1536,96),e.fillStyle=`#d9c6a03d`,e.fillRect(0,98,1536,3),e.fillStyle=`#fff3dd`,e.font=`italic 900 78px Barlow`,e.fillText(`F E R R U M   F O R G E`,422,171),e.fillStyle=`#ead4a7`,e.font=`800 69px Barlow`,e.fillText(`T H E    F O U N D R Y`,1165,170),e.transform(1,0,-.29,1,0,0);for(let t=-3;t<=3;t++)for(let n of[56,813,1580])e.fillStyle=`rgba(239,213,160,`+(.83-.2*Math.abs(t))+`)`,e.fillRect(n+t*26,97,16,95);e.setTransform(1,0,0,1,0,0),e.fillStyle=`#0001`;for(let t=0;t<192;t+=4)e.fillRect(0,t,1536,1)});t.wrapS=jn,t.repeat.y=.5;let n=new uc(new bl(1,1),a1(`#ffffff`,{map:t,side:2}),12),r=new Wa,i=0;for(let e of[-1,1]){r.rotation.y=-e*Math.PI/2,r.scale.set(31.06,1,1);for(let t=-1;t<1;t++)r.position.set(e*59.6,.53,(t+.5)*31.1),r.updateMatrix(),n.setMatrixAt(i++,r.matrix);r.rotation.y=e===1?Math.PI:0,r.scale.set(28.96,.95,1);for(let t=-2;t<2;t++)r.position.set((t+.5)*29,.51,e*36.5),r.updateMatrix(),n.setMatrixAt(i++,r.matrix)}e.add(n);let a=t.clone();return a.offset.y=.5,f1(e,a)}function g1(e){let t=o1(4411),n=(...e)=>new q(...e),r=n(0,1,0),i=new Wa,a=new J,o=new Il,s=[];function c(e,t,n,r=o){let i=new uc(t,r,n);return i.name=`Sideline `+e,i.count=0,s.push(i),i}function l(e,t,n,r,o,s,c){i.position.copy(t),i.scale.set(n,r,o),c?i.quaternion.copy(c):i.quaternion.identity(),i.updateMatrix(),e.setMatrixAt(e.count,i.matrix),s&&e.setColorAt(e.count,a.set(s)),e.count++}let u=(e,t=7)=>new yl(e.map(e=>new K(...e)),t),d=c(`limbs`,u([[0,-.5],[.36,-.44],[.49,.04],[.48,.34],[.37,.46],[0,.5]]),2e3),f=c(`jerseys`,u([[0,-.5],[.34,-.5],[.39,-.34],[.39,-.16],[.5,.04],[.51,.33],[.42,.44],[.21,.5],[0,.5]],10),120),p=c(`helmets and gloves`,new Sl(.5,8,5),1750),m=c(`stripes`,new Wc(.5,.5,1,8,1,!0),512),h=c(`racks and seats`,new Uc,1200),g=l1(192,128,e=>{e.fillStyle=`#fff`,e.fillRect(0,0,192,128);let t=(t,n,r,i,a)=>{e.fillStyle=a,e.beginPath(),e.ellipse(t,n,r,i,0,0,r1),e.fill()};for(let e of[-1,1])t(48+e*11,63,7,6,`#bfc0c4`),t(48+e*10,60,7,2.2,`#615957`),t(48+e*10,65,4.5,1.7,`#373333`),t(48+e*4,74,2.25,5,`#c8b4a6`),t(48+e*2,76,2,1.25,`#584437`);t(48,85,7,2,`#86615d`),t(48,89,5,1.5,`#c4a8a6`)}),_=c(`profiles`,new Sl(.5,12,9),128,new Il({map:g})),v=l1(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`#061019df`),t.addColorStop(.36,`#06101990`),t.addColorStop(.72,`#06101927`),t.addColorStop(1,`#06101900`),e.fillStyle=t,e.fillRect(0,0,64,64)}),y=c(`contact`,new bl(1,1).rotateX(-Math.PI/2),512,a1(`#ffffff`,{map:v,transparent:!0,depthWrite:!1,opacity:.8})),b=(e,t,r,i)=>l(y,n(e,.018,t),r,1,i),x=(e,t,r,i,a,o,s)=>l(h,n(e,t,r),i,a,o,s),S=`#69737b`,C=`#161d26`,w=`#a7b2b6`,T=`#ead2a7`,E=[6,8,9,10,15,17,19,22,23,25,28,29,32,34,35,38,40,41,42,47,48,56,61,62,65,75,78,81,82,87,89,91,3,14,16,27,30,36,39,44,50,54,57,60,72,85,86,92],D=l1(512,384,e=>{e.fillStyle=`#fff`,e.textAlign=`center`,e.font=`800 57px Barlow`,E.forEach((t,n)=>e.fillText(t,n%8*64+32,Math.floor(n/8)*64+52,58))}),O=[],k=[],A=[],j=[];function M(e,t){a.set(t);for(let t of[-1,1]){let r=O.length/3;for(let r=0;r<3;r++)for(let o of[0,1]){let s=n((r-1)*.196*t,o?.33:.045,(r===1?.52:.482)*t).applyMatrix4(i.matrix);O.push(s.x,s.y,s.z),k.push((e%8+r*.5)/8,1-(Math.floor(e/8)+1-o)/6),A.push(a.r,a.g,a.b)}j.push(r,r+2,r+1,r+1,r+2,r+3,r+2,r+4,r+3,r+3,r+4,r+5)}}let N=[`#824b31`,`#60361f`,`#cf8e63`,`#9a694a`,`#e0ba98`];for(let e of[-1,1]){let i=0,a=e>0,o=a?`#161a20`:`#e9ebee`,s=a?T:`#102643`;function c(e,c,u,g,v=!1){let y=g===4,x=!v&&!y&&t()>.24,w=.92+t()*.1,D=.92+t()*.12,O=v?[`#50555a`,`#232b35`,`#354451`][Math.floor(t()*3)]:o,k=v?`#4c5158`:a?`#ccb384`:`#12223a`,A=N[Math.floor(t()*N.length)],j=new qi().setFromAxisAngle(r,u+(a?Math.PI:0)),P=(t,r,i)=>n(t*w,r*w,i*w).applyQuaternion(j).add(n(e,0,c));function F(e,t,n,r,i,a,o){l(p,P(e,t,n),r*w,i*w,a*w,o,j)}function I(e,t,n,i,a,o=d,s=1.15){let c=t.clone().sub(e),u=j.clone().multiply(new qi().setFromUnitVectors(r,c.clone().applyQuaternion(j.clone().invert()).normalize()));l(o,e.clone().lerp(t,.5),n*w,e.distanceTo(t)*s,i*w,a,u)}let L=y?.49/w+.081:.93,R=(t()-.5)*.077,ee=y?.12+(D-.92)*.98:.017+.095*t(),te=L+.555,ne=(v?.48:.59)*D;F(0,L,.006,ne*.78,.3,.331,k),I(P(0,L-.055,0),P(R,te+.106,ee),ne,.345,O,f,1),v||M(i++%E.length,s),F(0,L+.022,.011,ne*.779,.042,.363,v?C:a?`#252525`:`#c2c7d3`),F(R,te+.108,ee,.154,.22,.179,A);let re=te+.265,ie=ee+.051;if(l(_,P(R,re,ie),.216*w,.272*w,.23*w,A,j),F(R,re-.025,ie+.103,.044,.067,.046,A),F(R,te+.083,ee,.227,.061,.237,v?C:s),x){F(R,re+.047,ie-.045,.305,.307,.317,a?`#16191d`:`#afb9c7`),F(R,re-.006,ie+.084,.252,.081,.095,`#111925`),F(R,re-.09,ie+.113,.224,.025,.077,S);for(let e of[-1,1])I(P(R+e*.114,re-.005,ie+.041),P(R+e*.092,re-.087,ie+.111),.021,.022,S);F(R,re+.187,ie-.04,.028,.03,.173,a?T:`#203b5b`)}else if(F(R,re+.077,ie-.025,.224,.15,.217,v?C:`#211b1b`),v){F(R,re+.063,ie+.105,.215,.023,.172,C);for(let e of[-1,1])F(R+e*.105,re+.006,ie-.01,.068,.107,.083,C)}let ae=v?C:D<.957?`#282c32`:`#dee2e6`,oe=.077+.122*t(),se=.12+.071*t();for(let e of[-1,1]){let t=e*se,n=y?.54+e*.08:e*oe,r=P(e*(y?.177:.127),y?.53:.498,y?.43:.063+n*.53);I(P(e*.101,L+.048,0),r,.223*D,.235,k),I(r,P(t,.071,n),.146,.157,v?k:a?`#1b2027`:`#ecedef`),F(t,.068,n+.059,.129,.13,.281,ae),l(h,P(t,.029,n+.046),.104*w,.029*w,.227*w,v?C:S,j);let i=P(t,0,n+.048);b(i.x,i.z,.45,.57);let o=[.29,.4,.278,.29,.21][g],c=[.01,-.072,.21,e>0?.14:.03,.36][g]+ee,u=P(e*o+R,te-.276,c),f=P(e*ne*.435+R,te-.006,ee);I(f,u,v?.127:.169,.186,O,d,1.38);let _=f.clone().lerp(u,.66);v||(I(_,f.clone().lerp(u,.78),.181,.198,s,m,.97),I(f.clone().lerp(u,.48),f.clone().lerp(u,.542),.182,.202,s,m,.96));let[x,T,E]=[[.31,-.576,.1+e*.034],[.18,-.49,.117],[-.083,-.151+e*.05,.236],[e>0?.117:.29,e>0?.17:-.55,.096],[.049,-.47,.41]][g],M=P(e*x+R,te+T,ee+E);I(u,M,.122,.118,v?O:A),l(p,M,.105,.145,.096,v?A:a?`#25262a`:`#e6e7e6`,j)}b(e,c,1.24,.89)}for(let r of[-3,-2,-1,1,2,3]){let i=r*7.18+(t()-.5)*.53,o=e*(32.14+t()*.6),u=4+(Math.abs(r)===2?0:1),d=.827,f=d*u;x(i,.375,o,f,.084,.443,S),x(i,.706,o+e*.28,f,.34,.077,C),x(i,.873,o+e*.28,f,.046,.094,s);for(let t of[-1,1]){let n=i+t*(f*.5-.31);x(n,.19,o,.071,.37,.35,S),x(n,.039,o,.108,.068,.637,C),x(n,.57,o+e*.264,.059,.59,.065,w)}for(let r=0;r<u;r++){let s=i+(r-(u-1)/2)*d;x(s,.452,o,.7949999999999999,.079,.473,a?`#393c40`:`#344353`),t()<.38?c(s,o-e*.047,(t()-.5)*.14,4):t()<.28?(x(s,.499,o-e*.069,.268,.023,.338,`#dfe1df`),x(s,.422,o-e*.243,.268,.163,.022,`#c6c9ca`)):t()<.27&&l(p,n(s,.61,o),.29,.276,.325,a?C:w)}b(i,o,f+1.8,1.98)}for(let r of[-2,-1,0,1,2]){let i=r===0?e*.9:Math.sign(r)*(Math.abs(r)+.5)*7.18,a=e*(32.4+t()*.47),o=r%2==0;x(i,.413,a,1.52,.62,.687,o?`#a6421b`:`#20272d`),x(i,.74,a,1.56,.063,.727,o?`#e3e0d9`:S),x(i,.167,a,1.54,.063,.713,C);for(let t of[-1,1]){x(i+t*.65,.43,a-e*.35,.046,.56,.049,w),x(i+t*.47,.498,a-e*.36,.193,.07,.043,C);for(let e of[-1,1])l(p,n(i+t*.604,.091,a+e*.245),.175,.181,.102,C)}if(o)for(let e=0;e<5;e++){let t=i-.48+e*.194;l(d,n(t,.908,a),.109,.289,.106,e%3?`#548d89`:`#d4dadd`),x(t,1.046,a,.057,.05,.058,`#de6729`)}else x(i,.98,a,.873,.4,.447,`#272f37`),x(i,1.18,a,.862,.04,.45,w);b(i,a,2.72,1.53)}for(let n=-4;n<=4;n++){let r=n*6+(t()-.5)*1.61,i=27.36+t()*.67,a=3+Math.floor(t()*4);for(let n=0;n<a;n++){let a=n<3?0:1,o=r+(n%3-1)*1.17+a*.42+(t()-.5)*.27,s=(i+a*1.52+t()*.52)*e,l=t()<.275;c(o,s,(t()-.5)*(a?1.64:.97)+e*o*.013,l&&t()<.47?3:Math.floor(t()*3),l)}}}let P=new Jo;P.setAttribute(`position`,new Y(O,3)),P.setAttribute(`uv`,new Y(k,2)),P.setAttribute(`color`,new Y(A,3)),P.setIndex(j),s1(e,P,a1(`#fff`,{map:D,vertexColors:!0,alphaTest:.32,side:2})).name=`Sideline numbers`;for(let t of s){if(t.count>t.instanceMatrix.count)throw Error(`Sideline instance capacity exceeded`);e.add(t)}}function _1(e){let t=o1(505),n=[],r=[];for(let e=0;e<23e3;e++){let e=t()*r1,i=.87*t()**.76,a=Math.cos(e)*i,o=Math.sin(e)*i,s=(.009+.013*t())*Math.min(1,(.87-i)*4),c=t()*r1,l=.00152*Math.cos(c),u=.00152*Math.sin(c),d=(.7+.5*t())*Math.min(1,.24+34*(a*a+2*o*o));n.push(a-l,0,o-u,a+l,0,o+u,a+.012*(t()-.38),s,o+.012*(t()-.5));for(let e of[.38,.54,1.17])r.push(d*e*.085,d*e*.286,d*e*.097)}let i=new Jo;return i.setAttribute(`position`,new Y(n,3)),i.setAttribute(`color`,new Y(r,3)),s1(e,i,a1(`#fbfffa`,{vertexColors:!0,side:2}),7.2,0,5.3)}async function v1(e){let[t,r,i,a]=await Promise.all([new Fm().loadAsync(yn(`venue/wakrah.glb`)).then(e=>e.scene),fetch(yn(`venue/rows.json`)).then(e=>e.json()),new bu().loadAsync(yn(`venue/crowd.png`)),u1(u(0))]),o=6.94;t.scale.setScalar(o),t.position.set(.26204*o,-.055,.00887*o),G_(t),e.add(t),p1(e,a),m1(e),g1(e);let s=d1(e,Q_(e,r,l1,o1),i),c=h1(e),l=l1(1024,448),d=l.image.getContext(`2d`);for(let t of[-1,1]){let n=Math.atan2(-.547*t,-.837*t),r=s1(e,new bl(17,8.6),a1(`#ffffff`,{map:l,side:2}),46.86*t,32.81,50.6*t);r.rotation.y=n,c1(e,`#131519`,47.43*t,32.81,51.55*t,17.5,9.1,1).rotation.y=n}let f=``,p;return(t,r)=>{r?.showBall&&!p&&(p=_1(e)),p&&(p.visible=!!r?.showBall),s(t,r?.phase===`dead`?.65:0),c(t);let i=r?.score?n[0].id+`    `+r.score[0]+`    –    `+r.score[1]+`    `+n[r.away].id:`FERRUM 99`,a=r?.timed?`Q`+r.q+`     `+Ze(r.clock):`THE   FOUNDRY`;if(i+a===f)return;f=i+a;let o=d.createLinearGradient(0,0,1024,448);o.addColorStop(0,`#101216`),o.addColorStop(.56,`#22282d`),o.addColorStop(1,`#0d1117`),d.fillStyle=o,d.fillRect(0,0,1024,448),d.fillStyle=`#ffd99412`;for(let e=0;e<1400;e+=26)d.beginPath(),d.moveTo(e,0),d.lineTo(e+8,0),d.lineTo(e-210,320),d.lineTo(e-218,320),d.fill();d.fillStyle=`#f4d696`,d.fillRect(0,0,1024,7),d.textAlign=`center`,d.font=`800 42px Barlow`,d.fillText(`F E R R U M    F O R G E`,512,66),d.fillStyle=`#eed9b1`,d.fillRect(0,310,1024,138),d.textAlign=`center`,d.font=`italic 900 155px Barlow`,d.fillText(i,512,244,955),d.fillStyle=`#0b0d12`,d.font=`800 90px Barlow`,d.fillText(a,512,410),l.needsUpdate=!0}}var y1=22,b1=44,x1=8,S1=(e,t,n)=>Math.max(t,Math.min(n,e)),C1=(e,t,n)=>e>n.left&&e<n.right&&t>n.top&&t<n.bottom;function w1(e,t,n){for(let r of n)if(C1(e,t,r))return!0;return!1}var T1=({x:e,y:t},n)=>({left:e-n,right:e+n,top:t-n,bottom:t+n});function E1(e,t,n,r=[],i){let{left:a,right:o,top:s,bottom:c}=t,l=S1(e.x,a,o),u=S1(e.y,s,c);if(!w1(l,u,n)&&!w1(l,u,r))return{x:l,y:u};let d=[l],f=[u];for(let e of[n,r])for(let t of e)t.right<=a||t.left>=o||t.bottom<=s||t.top>=c||(t.left>=a&&d.push(t.left),t.right<=o&&d.push(t.right),t.top>=s&&f.push(t.top),t.bottom<=c&&f.push(t.bottom));let p=1/0,m;for(let e of d)for(let t of f){let a=e-l,o=t-u,s=a*a+o*o*(o>0?1.65:1.1);s>=p||w1(e,t,n)||(w1(e,t,r)&&(s+=1e4),i&&(s+=Math.min(1200,.24*((e-i.x)**2+(t-i.y)**2))),s<p&&(p=s,m={x:e,y:t}))}return m}function D1(e,t,n,r){let i={left:Math.max(n.left,t.x-x1),right:Math.min(n.right,t.x+x1),top:Math.max(n.top,t.y-x1),bottom:Math.min(n.bottom,t.y+x1)},a=S1(e.x,i.left,i.right),o=S1(e.y,i.top,i.bottom);if(!w1(a,o,r))return{x:a,y:o};for(let s of r)if(C1(a,o,s)){if(t.x<=s.left&&e.x>=s.right||t.x>=s.right&&e.x<=s.left)return E1({x:a,y:s.bottom>n.bottom||s.top>=n.top&&(t.y<(s.top+s.bottom)/2||t.y===(s.top+s.bottom)/2&&e.x>t.x)?s.top:s.bottom},i,r);if(t.y<=s.top&&e.y>=s.bottom||t.y>=s.bottom&&e.y<=s.top)return E1({x:s.right>n.right||s.left>=n.left&&(t.x<(s.left+s.right)/2||t.x===(s.left+s.right)/2&&e.y<t.y)?s.left:s.right,y:o},i,r)}return E1({x:a,y:o},i,r)}function O1(e,t,n){let r=new Set,i=new Set;for(let a of[{right:t.left,bottom:t.top},...n])for(let n=0;n<e.length;n++){let e=a.right+b1*n,o=a.bottom+b1*n;e>=t.left&&e<=t.right&&r.add(e),o>=t.top&&o<=t.bottom&&i.add(o)}let a=[];for(let e of i)for(let t of r)w1(t,e,n)||a.push({x:t,y:e});let o=[];function s(t){if(o.length===e.length)return!0;for(;t<a.length;t++){let{x:e,y:n}=a[t];if(!o.some(t=>Math.abs(t.x-e)<43.99999999&&Math.abs(t.y-n)<43.99999999)){if(o.push(a[t]),s(t+1))return!0;o.pop()}}return!1}return s(0)?e.map(e=>{let t=t=>(t.x-e.x)**2+(t.y-e.y)**2,n=o.reduce((e,n)=>t(e)<=t(n)?e:n);return o.splice(o.indexOf(n),1)[0]}):e.map(e=>E1(e,t,n)??e)}function k1(e,t,n=[],r){let i=(t.left+t.right)/2,a=(t.top+t.bottom)/2,o={left:Math.min(i,t.left+y1),right:Math.max(i,t.right-y1),top:Math.min(a,t.top+y1),bottom:Math.max(a,t.bottom-y1)},s=n.filter(e=>e.left<e.right&&e.top<e.bottom).map(e=>({left:e.left-y1,right:e.right+y1,top:e.top-y1,bottom:e.bottom+y1})),c=s.length,l=[],u=e.map(e=>{let t=e.headY??e.y-10,n=e.footY??e.y+10,r=y1+S1((n-t)*.23,5,25);return l.push({left:e.x-r,right:e.x+r,top:t-y1,bottom:n+y1}),{x:S1(e.x,o.left,o.right),y:S1(t-y1-4,o.top,o.bottom)}}),d=r?.length===e.length&&r.every(e=>e&&e.x>=o.left&&e.x<=o.right&&e.y>=o.top&&e.y<=o.bottom&&!w1(e.x,e.y,s))?r:null,f=[],p=0;for(let e=0;e<u.length;e++){let t=d?.[e],n=E1(u[e],o,s,l,t);if(!n)return O1(u,o,s.slice(0,c));t&&(p=Math.max(p,Math.abs(n.x-t.x),Math.abs(n.y-t.y))),f.push(n),s.push(T1(n,46))}if(p<=x1)return f;s.length=c;for(let e=0;e<f.length;e++){for(let t=e+1;t<d.length;t++)s.push(T1(d[t],b1));let t=D1(f[e],d[e],o,s);if(!t)return O1(u,o,s.slice(0,c));f[e]=t,s.length=c+e,s.push(T1(t,b1))}return f}function A1(e,t,n,r,i,a){let o=i-n,s=a-r,c=Ue(((e-n)*o+(t-r)*s)/Math.max(.1,o*o+s*s),0,1);return Math.hypot(e-n-c*o,t-r-c*s)}function j1(e,t,n){let r=null,i=1/0;for(let a of e){if(!a.visible)continue;let e=Math.min(A1(t,n,a.headX,a.headY,a.x,a.y),A1(t,n,a.x,a.y,a.footX,a.footY)),o=Ue((a.footY-a.headY)*.21,4,20);if(e>Math.max(19,o+6))continue;let s=e/Math.max(8,o)+.012*Math.hypot(t-a.x,n-a.y);s<i&&(i=s,r={id:a.id>0&&a.id<=5?a.id:0,solid:e<=o+2})}return r}function M1(e,t,n,r,i,a){if(i<n.left||a<n.top||i>n.right||a>n.bottom)return 0;for(let e of r)if(i>=e.left&&i<e.right&&a>=e.top&&a<e.bottom)return 0;let o=0;for(let[e,n]of t.entries()){let t=i-n.x,r=a-n.y;if(Math.hypot(t,r)<=15)return e+1;Math.abs(t)<=22&&Math.abs(r)<=22&&(o=e+1)}let s=j1(e,i,a);if(s?.solid)return s.id;if(o)return o;let c=Ue(Math.min(n.right-n.left,n.bottom-n.top)*.25,80,108),l=1/0,u=0;for(let[e,n]of t.entries()){let t=n.y-a,r=Math.abs(n.x-i);if(t<=22||t>c)continue;let o=22+.15*(t-22),s=Math.max(0,(t-c+18)/18);if((r/o)**2+s*s>1)continue;let d=r*r+(.21*t)**2;d<l&&(l=d,u=e+1)}return u||s?.id||0}function N1(e){let t=new q,n=Array.from({length:22},(e,t)=>({id:t})),r=n.slice(1,6),i=[],a,o,s,c,l,u,d,f;function p(e,t){if(!t?.isConnected||!e||e.watch||e.pos||e.phase===`dead`||!ht(e))t&&!t.hidden&&(t.hidden=!0),a=null;else return i}function m(p,m,h,g,_){if(a!==p||m!==d||h!==f||g){a=p,p.hidden=!1,o=Array.from(p.children),u=void 0,d=m,f=h;let e=p.getBoundingClientRect(),t=document.querySelector(`#broadcast`).getBoundingClientRect();s={left:e.left,right:e.right,top:e.top,bottom:e.bottom},c={...s,top:t.bottom+3},l=Array.from(document.querySelectorAll(`#before .playbook, #before .snapgroup, #steering, .stick, .actions, .runner, .moves, .takeTag, #broadcast .board, #broadcast .tools`),e=>e.getBoundingClientRect())}let v=m/2,y=h/2;for(let r of n){let{head:n,center:a,legs:o}=i[r.id];t.copy(n).project(e),r.headX=v*(1+t.x),r.headY=y*(1-t.y),t.copy(o[0].ankle).lerp(o[1].ankle,.5).project(e),r.footX=v*(1+t.x),r.footY=y*(1-t.y),t.copy(a).lerp(n,.22).project(e),r.x=v*(1+t.x),r.y=y*(1-t.y),r.visible=t.z>=-1&&t.z<=1&&Math.abs(t.x)<=1&&Math.abs(t.y)<=1}let b=n[0],x=Ue((b.footY-b.headY)*.24,8,23),S={left:b.x-x,right:b.x+x,top:b.headY-5,bottom:b.footY+6};u=k1(r,c,[...l,S],u),o.forEach((e,t)=>{let n=r[t],i=u[t],a=i.x,o=i.y,s=n.headX-a,c=n.headY-o,l=Math.hypot(s,c),d=Ue((n.footY-n.headY)*.13,3,14),f=e.firstElementChild;f.style.transform=`rotate(`+Math.atan2(c,s)+`rad)`,f.style.width=Math.max(0,Math.min(102,l-d)-12)+`px`,e.style.transform=`translate3d(`+(a-22)+`px,`+(o-22)+`px,0)`,e.classList.toggle(`edge`,!n.visible),e.classList.toggle(`chosen`,_.queued===t+1);let p=_.phase!==`live`||!!_.queued;e.disabled!==p&&(e.disabled=p)})}function h(e,t){return!a?.isConnected||a.hidden?0:M1(n,u,s,l,e,t)}return{begin:p,draw:m,pick:h}}var P1=(e,t,n=.053)=>new q((e-50)*i1,n,t*i1),F1=[`#fff8ce`,`#ffc136`,`#f5f7fc`,`#75d7ff`,`#f5f7fc`,`#f5f7fc`];function I1(e,t,n){let r=new Es({color:n,transparent:!0,opacity:.89,depthWrite:!1,side:2});for(let n=1;n<t.length;n++){let i=t[n-1],a=t[n],o=a.x-i.x,s=a.z-i.z,c=Math.hypot(o,s);if(c<.03)continue;let l=new Rs(new bl(c,.144).rotateX(-Math.PI/2),r);if(l.position.copy(i).lerp(a,.5),l.rotation.y=-Math.atan2(s,o),e.add(l),n===t.length-1){let t=new Rs(new Gc(.4,1.05,4).rotateZ(-Math.PI/2).scale(1,.02,1),r);t.position.copy(a),t.rotation.copy(l.rotation),e.add(t)}}}function L1(e,t){for(let t of e.children)t.geometry.dispose(),t.material.dispose();if(e.clear(),t.pos)for(let n=11;n<22;n++){let r=t.p[n],i=nn(t,n);I1(e,[P1(r.x,r.z),P1(i.x,i.z)],i.rush?`#ffcd72`:`#9ceaff`)}else t.tracks.forEach((n,r)=>{let i=t.p[r+1];n.length&&I1(e,[P1(i.x,i.z),...n.map(e=>P1(e.x,e.z))],t.call.run?`#ffbc24`:F1[r+1])})}function R1(e,t){let n=new Ga;function r(e,t,r,i){let a=new Rs(new xl(e,t,64).rotateX(-Math.PI/2),new Es({color:i,fog:!1}));a.position.y=r,n.add(a)}r(.57,1,.061,`#0d121c`),r(.68,.91,.07,`#ffe3a3`);let i=document.createElement(`canvas`);i.width=128,i.height=96;let a=i.getContext(`2d`),o=a.createLinearGradient(0,6,0,90);o.addColorStop(0,`#fff8df`),o.addColorStop(.44,`#ffe3a3`),o.addColorStop(1,`#d9a251`),a.fillStyle=o,a.lineWidth=11,a.strokeStyle=`#090e18`,a.lineJoin=`round`;let s=new Path2D(`M 8 7 L 64 19 L 120 7 L 64 89 Z`);a.fill(s),a.stroke(s);let c=new zc(i);c.colorSpace=ei;let l=new ys(new as({map:c,depthTest:!1,depthWrite:!1,fog:!1}));l.renderOrder=8,l.center.set(.5,0),e.add(n,l);let u=new q;return(e,r)=>{if(n.visible=l.visible=!!e,!e)return;t.updateMatrixWorld();let i=2*-u.copy(e.head).applyMatrix4(t.matrixWorldInverse).z/(r*t.projectionMatrix.elements[5]),a=Ue(15*i,.76,1.82);n.position.set(e.center.x,0,e.center.z),n.scale.set(a,1,a),l.position.copy(e.head).add(u.set(0,.22+2*i,0).applyQuaternion(t.quaternion)),l.scale.set(16*i,12*i,1)}}async function z1(e,t){let n=new xm({antialias:!0,powerPreference:`high-performance`,alpha:!1}),r=new eo,i=new Pu(48,1,.14,440);n.setClearColor(`#111d31`),n.shadowMap.type=1;let a=Om(r),[o,s]=await Promise.all([v1(r),B_(r),document.fonts.load(`900 51px Barlow`)]),c=Dm(r,r.getObjectByName(`turf`).material.map),l=N1(i),u=R1(r,i),d=[],f=i.clone(),p=Am(n,f,r);function m(e,t,i=0){i&&S!==0?(f.copy(e),p(e.position.distanceTo(t),i)):n.render(r,e)}let h=``,g=new Ga;r.add(g);let _=[`#37a6ff`,`#ffce2b`].map(e=>{let t=new Rs(new bl(.175,48.75).rotateX(-Math.PI/2),new Es({color:e,opacity:.87,transparent:!0}));return r.add(t),t}),v=new q,y,b,x,S;function C(){(innerWidth!==b||innerHeight!==x||S!==t.quality)&&(b=innerWidth,x=innerHeight,S=t.quality,n.setPixelRatio(Math.min([1,1.5,2][S],devicePixelRatio)),n.setSize(b,x,!1),n.shadowMap.enabled=S!==0,i.aspect=b/x)}function w(e,n,r,{tour:f,angle:p,cut:w,marks:T,uiMode:E,profile:D,touchline:O}){C(),o(t.motion?n:0,e);let k=e&&(e.showcase||E===`film`&&p>=3||E===`match`&&e.phase===`dead`&&e.tackle>=0&&e.carrier>=0&&t.motion),A=l.begin(e,T),j=E===`match`&&e&&De(e)&&!e.watch&&!k&&e.phase!==`dead`,M=s(e,n,k,j?d:A,!j);c(e,k,S,M);let N=i.aspect,P=0,F=0,I,L,R,ee=1-Math.exp(-r*5.6);if(e){let t=e.ball,n=Ue((t.x-50)*i1,-54,54),r=Ue(t.z*i1,-24,24),i=e.phase===`ready`,a=!e.carrier&&!e.crossed,o=p===1,s=p===2,c=(e.spot-50)*i1,l=e.hash*i1;P=n,F=r,(i||a&&e.time<.26)&&(n=c,r=l);let u=N<1.1,d=Ue(1.64/N,1,1.84),f=i||a||e.carrier<0,m=e.returning?Ki.smoothstep(e.time+e.after-e.returning.at,0,.54):0,h=f?r*.68:r*.93,v=e.carrier<0?Math.max(1,t.y*i1*.56):.65;if(s){let e=Ue(n+(f?4:1.8)-4.7*m,-51,51);I=new q(e-3,18*d,31.4+Math.min(0,r)*.24),L=new q(e,0,f?l:h),R=u?72:47}else{let e=o?27:f?20.6:13.5,t=o?24:f?12.1:7.3+4.2*m,r=u?d:1,s=a?Math.max(c-2,n):n;I=new q(s-e*r,t*r,h),L=new q(s+(f?3.3:3.1)-(o?6:4.2)*m,v,h),R=o?49:f?52:48,u&&(R=Math.min(96,R*1.59));let l=Math.max(0,-57.2-I.x);if(l>0){I.x=-57.2;let t=Math.min(1,l/(e*r-11));I.y+=Math.max(0,(u?25.8:23)-I.y)*t,R+=((u?108:64)-R)*t}if(u&&o){let e=Math.hypot(s-I.x,I.y-1.35);R=Ue(2*Math.atan(19.4/(e*N))*180/Math.PI,54,88)}if(i&&N>=1.1&&N<1.57&&(R+=10*(1.57-N)),l>0){let e=Math.atan2(I.y,-60-I.x)-R*Math.PI/360;L.x=Math.max(L.x,I.x+(I.y-L.y)/Math.tan(e))}}(i||w)&&(ee=1),_[0].position.set(c,.031,0),_[1].position.set((e.gain-50)*i1,.032,0),i&&y!==e.tracks&&(y=e.tracks,L1(g,e))}else{let e=f.radius,t=f.angle;I=new q(Math.cos(t)*e,f.h,Math.sin(t)*e*.674),L=new q(0,Math.min(7,f.h*.26),0),R=f.fov,ee=1}let te=0;if(k){let t=jm(e,E===`match`?3:p,N,D,O);I=t.eye,L=t.look,R=t.zoom,te=t.blur,ee=e.showcase||t.shot!==h||E===`film`?1:1-Math.exp(-r*12),h=t.shot}else h=``;for(let t of _)t.visible=!!e&&!e.returning&&E!==`film`&&!k;g.visible=!!e&&!k&&e.phase===`ready`&&t.routes&&!e.watch,(w||E===`film`)&&(ee=1),i.position.lerp(I,ee),v.lerp(L,ee),i.fov+=(R-i.fov)*ee,i.updateProjectionMatrix(),i.lookAt(v),u(j&&d[e.controlled],x),a(P,F,i.position,v,k,e?.showcase,!e),m(i,v,te),A&&l.draw(T,b,x,w,e)}let T=new Pu(56,1,.14,440),E=new q,D=Ft();function O(e,t,l,d){C(),o(t,e),u(null),g.visible=!1;for(let e of _)e.visible=!1;let f=d===`open`,p=d===`post`,h=f?D(l):null;if(s(h,t,f),T.aspect=i.aspect,f&&l>=jt.field){let{eye:e,look:t,fov:n}=It(h,l,T.aspect);c({p:h.p,carrier:h.controlled},!0,S),T.position.set(...e),E.set(...t),T.fov=n,T.lookAt(E),T.updateProjectionMatrix(),a(E.x,E.z,T.position,E,!0,!1),m(T,E,6);return}c(null,!1,S);let v=l*(f?.098:.041),y=f?-.78+v:(p?.42+e.plays%4*1.51:2.34)+v,b=f?54-l*2.2:p?46:50,x=f?21-l*2.95:p?5+1.8*Math.cos(v*2):12+3*Math.sin(v*2);T.fov=(f?59-l*2.3:p?47:52)+(T.aspect<1?14:0),T.position.set(b*Math.cos(y),x,.64*b*Math.sin(y));let w=f?0:6*Math.sin(y*.84);E.set(w,f?1.65:p?6:4.2,-w*.34),T.lookAt(E),T.updateProjectionMatrix(),a(0,0,T.position,E,!1,!1,!0),n.render(r,T)}return e.replaceChildren(n.domElement),{render:w,establish:O,pickReceiver:l.pick}}function B1(e){let{round:t,results:n}=e.challenge,r=Ne.map((e,r)=>{let i=n[r],a=i===void 0?r===t?`current`:``:i?`stop`:`lost`,o=i===void 0?r+1:At(i?`check`:`x`,14);return`<span class="`+a+`">`+o+`</span>`});return`<div class="board challengeBoard"><div class="challengeGoal">`+u(0)+`<b>`+(e.returning?`<span id="returnCall">`+V1(e)+`</span><small>INTERCEPTION</small>`:(e.gain===100?`守住端区`:`守首攻线`)+`<small>三轮守住两轮</small>`)+`</b></div><div class="challengeTrack" role="img" aria-label="第 `+(t+1)+` 轮，已守住 `+n.filter(Boolean).length+` 轮">`+r.join(``)+`</div>`+(e.returning?H1(e):`<div class="down">`+Qe(e)+`</div><div class="spot">距端区 `+Math.max(1,Math.round(100-e.spot))+` 码</div>`)+`</div>`}var V1=e=>e.time-e.returning.at<Ce(e.reception)?`空中争球`:`抄截成功`,H1=e=>`<div class="down runback"><span>`+(De(e)?`回追`:`回攻`)+`</span><b id="returnDistance">`+U1(e)+`</b></div>`,U1=e=>(e.phase===`dead`&&e.outcome?.kind===`pick`?e.outcome.returnYards:Math.round(e.returning.x-(e.contact?.forward??e.ball.x)))+` 码`;function W1(e){if(e.mode===`defense`)return B1(e);let t=(t,r)=>`<div class="team `+(r===Number(De(e))?`has`:``)+`" style="--t:`+n[t].color+`">`+u(t)+`<strong>`+n[t].id+`</strong><b>`+e.score[r]+`</b></div>`;return`<div class="board">`+t(0,0)+t(e.away,1)+`<div class="time">`+(e.timed?`Q`+e.q+` <strong id="clock">`+Ze(e.clock)+`</strong>`:Ge[e.mode])+`</div>`+(e.returning?H1(e):`<div class="down">`+Qe(e)+`</div><div class="spot">`+$e(e.spot)+`</div>`)+`</div>`}var G1=(e=``)=>`<div class="tools">`+e+Ht(`camera`,`camera`,`切换视角 C`)+Ht(`pause`,`pause`,`暂停 Esc`)+`</div>`;function K1(e,t){if(!t)return;t.classList.toggle(`contest`,!!e.air);let n=e.p[e.controlled],r=le(e,n);if(t.classList.toggle(`contestReady`,r),!t.dataset||!e.air)return;let i=r?e.air.challenger===n.id?e.air.playBall:ce(e,n,!0)?.action:``,a=i===`pick`?`抄截`:i===`swat`?`拍球`:`争球`;if(t.dataset.action!==a){t.dataset.action=a;for(let e of t.parentElement.querySelectorAll(`.ballInAir`))e.textContent=a}}var q1=`<span class="onGround">飞扑</span><span class="ballInAir">争球</span>`,J1=()=>Ut(`Q`,`切人`)+Ut(`空格`,q1),Y1=e=>De(e)?J1():Ut(`空格`,`侧切`);function X1(e,t,n){let r=t.querySelector(`#returnDistance`);if(!r){t.querySelector(`.board`).outerHTML=W1(e),r=t.querySelector(`#returnDistance`);let n=t.querySelector(`.padLayer`);if(n){n.classList.remove(`contest`,`contestReady`),n.classList.toggle(`defensePad`,e.mode!==`rewrite`);let r=n.querySelector(`[data-act=swap]`);De(e)&&!r?n.querySelector(`.actions`).insertAdjacentHTML(`afterbegin`,Vt(`swap`,`切人`)):r?.remove(),n.querySelector(`[data-act=move]`).innerHTML=De(e)?q1:`侧切`,t.querySelector(`.moves`).innerHTML=Ut(`WASD`,`移动`)+Ut(`Shift`,`加速`)+Y1(e)}}let i=U1(e),a=t.querySelector(`#returnCall`);a&&a.textContent!==V1(e)&&(a.textContent=V1(e)),r.textContent!==i&&(r.textContent=i);let o=n===2?`←`:`↓`;r.dataset.direction!==o&&(r.dataset.direction=o)}function Z1(e,t,n){let r=De(e),i=e.phase===`ready`,a=`<div id="broadcast">`+W1(e)+G1(Vt(`brand`,l(`type`),`mini`,`FERRUM 99`))+`</div>`;return e.mode===`rewrite`&&!e.done&&(a+=`<span class="takeTag">接管中　/　原档 `+e.original+`</span>`),e.watch||r||e.returning||(a+=`<div id="targets" hidden>`+Ke.slice(1).map((e,t)=>Vt(`pass`+(t+1),`<i></i><b>`+e+`</b><strong>`+qe[t+1]+`</strong>`,`receiver rc`+t,`传给 `+qe[t+1]+` 号 `+Je[t+1])).join(``)+`</div>`),i?e.watch||(a+=cn(e,n)):e.watch||(a+=`<div class="padLayer`+((r||e.returning)&&e.mode!==`rewrite`?` defensePad`:``)+(r&&e.air?` contest`:``)+`"><div class="stick"><div></div></div><div class="actions">`+(r?Vt(`swap`,`切人`):``)+Vt(`boost`,`加速`)+Vt(`move`,r?q1:`侧切`)+`</div></div><div class="runner">`+u(0)+`<div id="actor">`+a0(e.controlled,e.returning)+`</div></div><div class="moves">`+Ut(`WASD`,`移动`)+Ut(`Shift`,`加速`)+(e.returning?Y1(e):r?J1():e.call.run?Ut(`空格`,`侧切`):`<span id="action">`+Ut(`J K L U I`,`传球`)+`</span>`)+`</div>`),e.watch&&(a+=`<div class="watch">`+At(`eye`)+` 观战中　`+Vt(`join`,`接管主队 <kbd>V</kbd>`)+`</div>`),a}var Q1=()=>Ht(`clean`,`focus`,`隐藏界面 H · 轻点恢复`)+Ht(`capture`,`shutter`,`保存照片 P`),$1=[...Gt,`场边长焦`,`后场跟拍`];function e0(e,t,n){return`<div id="broadcast"><div class="board filmTitle">`+At(`rewind`,17)+` REPLAY <em>`+e.stamp+`</em><span id="shotName">`+$1[n]+`</span></div><div class="tools">`+Ht(`camera`,`camera`,`切换回放视角`)+Q1()+Ht(`backFilm`,`x`,`退出回放`)+`</div></div><div id="timeline">`+Ht(`toggleFilm`,`pause`,`播放或暂停`)+`<b>`+e.desc+`</b><input type="range" id="scrub" min="0" max="`+(e.frames.length-1)+`" value="0" step=".1" aria-label="回放进度">`+Vt(`rate`,t+`×`,`replayRate`)+Vt(`take`,`接管此刻`,`take`,`改写这一档 V`)+Vt(`backFilm`,`返回`,`backFilm`)+`</div>`}function t0(e){let{round:t,results:n}=e.challenge,r=n[t],i=(r===!1?`对手`:``)+e.outcome.desc;if(e.result)return{extra:`防守挑战 · 三轮共 `+e.plays+` 档`,detail:`最后一档 · `+i,again:`再战三轮`};let a=r===void 0;return{extra:`第 `+(t+1)+` 轮 · `+(a?`第 `+e.down+` 档结束`:r?`防守成功`:`防线失守`),desc:i,again:a?`下一档`:`下一轮`}}function n0(e){if(e.mode===`rewrite`)return`<div class="outcome rewrite"><div><small>原档　`+e.original+`</small><h2>本次　`+e.outcome.desc+`</h2></div><div class="resultBtns">`+Vt(`leaveTake`,`返回原回放`)+Vt(`retryTake`,`再试一次`,`primary`)+`</div></div>`;let t=e.outcome,n=e.result,r=e.mode===`defense`?t0(e):null,i=r?.extra??(e.mode===`practice`?`重置到训练位置`:n?Ge[e.mode]:t.kind===`td`||t.six?`自动附加分命中`:t.turnover?`交换球权`:t.first?`新一轮进攻`:e.down<4?`下一档 · 第 `+(e.down+1)+` 档`:``),a=r?.desc??t.desc,o=r?.detail??t.desc+`　·　`+e.plays+` 档`,s=r?.again??(n?`再来一场`:e.mode===`practice`?`再练一档`:`下一档`);return`<div class="outcome"><div><small>`+i+`</small><h2>`+(n||a)+`</h2>`+(n?`<p>`+o+`</p>`:``)+`</div><div class="resultBtns">`+Vt(`replay`,At(`rewind`)+`回放 <kbd>R</kbd>`)+(n?Vt(`home`,`主菜单`):``)+Vt(n?`restart`:`proceed`,s+` <kbd>空格</kbd>`,`primary`)+`</div></div>`}function r0(e,t){return`<header>`+Vt(`home`,At(`back`,18)+`主菜单`,`glass`)+`<div class="tools">`+Ht(`auto`,t?`pause`:`play`,`自动巡游`)+Q1()+Ht(`full`,`expand`,`全屏`)+`</div></header><div class="tourbar"><div><small>THE FOUNDRY　 /　 FERRUM</small><h2>熔炉球场</h2></div><div class="tourControls">`+[`上层看台`,`端区`,`场边`].map((t,n)=>Vt(`tour`+n,t,n===e?`on`:``)).join(``)+`</div><span>拖动环视　滚轮变焦</span>`+Vt(`quick`,At(`play`,14)+`快速比赛`,`primary`)+`</div>`}function i0(e,t){return`<header>`+Vt(`home`,At(`back`,18)+`主菜单`,`glass`)+`<div class="tools">`+Ht(`auto`,t.auto?`pause`:`play`,t.auto?`暂停环绕`:`自动环绕`)+Q1()+Ht(`full`,`expand`,`全屏`)+`</div></header><div class="tourbar locker"><div class="cast">`+Ht(`prevPlayer`,`left`,`上一位球员`)+(t.ball?`<div><small>FERRUM 99</small><h2>GAME BALL</h2></div>`:`<div><small>FERRUM　/　`+Ye[e]+`</small><h2>`+qe[e]+`　`+Je[e]+`</h2></div>`)+Ht(`nextPlayer`,`right`,`下一位球员`)+`</div><span>拖动环视　滚轮变焦</span><div class="tourControls">`+Vt(`fullbody`,`全身`,t.detail||t.ball?``:`on`)+Vt(`detail`,`特写`,t.detail&&!t.ball?`on`:``)+Vt(`gameBall`,`比赛球`,t.ball?`on`:``)+`</div></div>`}var a0=(e,t)=>`<small>`+Ye[e]+`　`+(t?e>10?`持球`:`追防`:e>10?`防守`:`进攻`)+`</small><b>`+qe[e]+`　`+Je[e]+`</b>`,o0=e=>document.querySelector(e),s0=o0(`#ui`),c0=o0(`#overlay`),l0=o0(`#photo`),u0=o0(`#stage`),d0=o0(`#lights`);function f0(e,t){try{return JSON.parse(localStorage.getItem(`fe99.`+e))??t}catch{return t}}function p0(e,t){try{localStorage.setItem(`fe99.`+e,JSON.stringify(t))}catch{}}var Z={away:1,period:60,level:1,quality:1,camera:0,speed:1,audio:!0,motion:!matchMedia(`(prefers-reduced-motion: reduce)`).matches,routes:!0,...f0(`settings`,{})},m0=null,Q=`home`,h0=``,$,g0,_0,v0,y0,b0=0,x0=.5,S0=3,C0=!1,w0=0,T0=!1,E0=!0,D0,O0,k0=0,A0=!0,j0=0,M0=0,N0=zt(Z),P0=f0(`record`,[]),F0=[],I0=new Set,L0={x:0,z:0},R0=!1,z0=null,B0=navigator.maxTouchPoints>0||matchMedia(`(pointer: coarse)`).matches;document.body.classList.toggle(`touch`,B0);var V0=-1,H0=null,U0=320,W0=14,G0=gn(e=>{V0=-1,K0(),Q===`match`&&(e===`ready`&&ev(`已归中，倾斜手机控制持球人`),e===`denied`&&ev(`未获感应权限，可用左下摇杆`),e===`unavailable`&&ev(`未收到方向数据，可用左下摇杆`))});function K0(){E0=A0=!0;let e=G0.status,t=e===`ready`,n={off:`倾斜转向`,asking:`等待授权`,waiting:`握稳手机`,ready:`倾斜已开`,denied:`重新授权`,unavailable:`重试感应`}[e];document.body.classList.toggle(`tiltOn`,t);let r=o0(`#steering`);r&&B0&&(r.dataset.status=e,r.innerHTML=Vt(`tilt`,At(`tilt`)+n,`tiltSwitch`)+(t?Vt(`calibrate`,At(`focus`,16)+`归中`,`zero`):``),r.firstChild.setAttribute(`aria-pressed`,t));let i=o0(`#tiltOptions`);i&&(i.innerHTML=Zt(`tilt`,`倾斜转向`,t?`已开启`:e===`off`?`开启`:n)+(t?Zt(`calibrate`,`重新归中`,`按当前握姿`):``))}function q0(){!B0||!$||$.watch||De($)||$.done||(c0.querySelector(`[data-act="camera"]`)?.insertAdjacentHTML(`afterend`,`<div id="tiltOptions"></div>`),K0())}var J0={radius:54,angle:-.69,h:19,auto:!0,n:0,fov:65},Y0=[12,5,0,1,8,19,3,17,2,4,6,7,9,10,11,13,14,15,16,18,20,21],X0={angle:-.63,range:6.7,height:1.2,detail:!1,auto:!1,index:0},Z0=()=>[`tour`,`roster`,`film`].includes(Q);function Q0(e){document.body.classList.toggle(`clean`,e),s0.inert=e}var $0=(e,t)=>t[(1+t.indexOf(e))%t.length];function ev(e){let t=o0(`#notice`);clearTimeout(ev.timer),t.textContent=e,ev.timer=setTimeout(()=>t.textContent=``,1700)}function tv(e){N0.clear(),Q0(!1),C0=!1,Q=e,document.body.dataset.view=e,l0.hidden=![`home`,`loading`].includes(e),u0.hidden=!l0.hidden,d0.hidden=e!==`home`||!Z.motion,E0=A0=!0}function nv(e=!1){l0.style.backgroundImage=`url("`+yn(e?`art/chase.png`:`art/runout.png`)+`")`,d0.hidden=e||Q!==`home`||!Z.motion,document.body.dataset.view=e?`clutch`:Q}function rv(){H0&&=(H0.badge.classList.remove(`pressed`),H0.badge.style.removeProperty(`--fill`),null)}function iv(e,t){if(H0||Q!==`match`||h0||!gt($))return;let n=D0?.children[e-1];if(!n)return;let r=t?.pointerId;H0={id:r,target:e,x:t?.clientX,y:t?.clientY,since:performance.now(),game:$,badge:n,duration:t?U0:230},$.aimId=e,$.gather=0,t&&t.target.setPointerCapture(r),n.classList.add(`pressed`),n.style.setProperty(`--fill`,`0`)}function av(e){if(!H0)return 0;if(Q!==`match`||h0||$!==H0.game||!gt($)||!H0.badge.isConnected)return rv(),0;let t=Ue((e-H0.since)/H0.duration,0,1);return H0.badge.style.setProperty(`--fill`,String(t)),t}function ov(){if(!H0||av(performance.now())<1)return;let e=H0.target;$.gather=1,rv(),jv(e)}function sv(){I0.clear(),rv(),V0=-1;let e=o0(`.stick div`);e&&(e.style.transform=``),o0(`[data-act=boost]`)?.classList.remove(`held`),O0=null,z0=null,L0={x:0,z:0},R0=!1,M0=0}function cv(){c0.hidden=!0,c0.replaceChildren(),h0=``,sv(),A0=!0,Q===`home`&&nv()}function lv(){j0++,cv(),m0=null,$=null,y0=null,tv(`home`),G0.disable(),nv(),On(!1),s0.innerHTML=Yt(Z,b0),o0(`#notice`).textContent=``}function uv(e){e===`help`&&h0===`pause`&&(e=`helpPause`),h0=e,sv(),Q===`home`&&nv(e===`clutch`),c0.hidden=!1,c0.innerHTML=e===`pause`&&m0?Xt(`改写这一档`,`REPLAY`,Zt(`close`,`继续接管`,`返回球场`)+Zt(`camera`,`比赛视角`,Gt[Z.camera])+Zt(`retryTake`,`重新接管`,`同一时刻`)+Zt(`leaveTake`,`结束尝试`,`返回原回放`)):e===`book`?Xt($.pos?`防守战术`:`进攻战术`,`PLAYBOOK`,sn($),`playSheet`):Qt(e===`helpPause`?`help`:e,Z,P0,F0),e===`pause`&&q0()}function dv(){Q===`home`?s0.innerHTML=Yt(Z,b0):Q===`tour`?s0.innerHTML=r0(J0.n,J0.auto):Q===`roster`?s0.innerHTML=i0($.controlled,X0):Q===`match`?(s0.innerHTML=Z1($,Z,!!F0.length),$.done&&(s0.querySelectorAll(`.runner,.moves,.padLayer,.watch`).forEach(e=>e.remove()),s0.insertAdjacentHTML(`beforeend`,n0($))),D0=o0(`#targets`),K0()):Q===`film`&&(s0.innerHTML=e0(y0,x0,S0),fv()),A0=!0}function fv(){let e=o0(`[data-act=toggleFilm]`);e&&(e.innerHTML=At(T0?`pause`:`play`,18))}function pv(){rv(),Q===`film`?(S0=$0(S0,[3,4,0,1,2]),o0(`#shotName`).textContent=$1[S0],E0=A0=!0):(Z.camera=(Z.camera+1)%3,E0=!0,p0(`settings`,Z),h0||ev(Gt[Z.camera]+`视角`),(Q===`match`&&$.phase===`ready`||Q===`home`)&&dv(),h0&&uv(h0))}async function mv(){let e=++j0;if(!g0){tv(`loading`),s0.innerHTML=`<div class="loading"><small>FERRUM 99　 /　 THE FOUNDRY</small><strong>进入熔炉球场</strong><hr>`+Vt(`home`,`返回主菜单`)+`</div>`;try{_0??=z1(u0,Z),g0=await _0}catch(e){return console.error(e),_0=null,lv(),ev(`球场加载失败，请检查 WebGL 2 和网络后重试`),!1}}return e===j0}async function hv(e){cv(),await mv()&&(On(!0),$=et(e,Z),tv(`match`),dv(),N0.open($),k0=0,!$.watch&&!N0.opening&&ev({drive:`己方一码线出发，保持球权直至达阵`,stand:`守住门线，阻止对方达阵`,defense:`三轮守住两轮 · 先守首攻线，最后守端区`,practice:`每档结束后可慢放或换战术重试`,inches:`第四档，还差一码`,chase:`最后 13 秒，达阵才能翻盘`}[e]||(B0?`按住队友、背号或背号上方，金环满时传球`:`选战术，按空格开球，按 J K L U I 传球`)))}function gv(e){$.phase===`ready`&&(st($,e),dv())}function _v(){$.phase===`ready`&&(kn(`snap`),dt($),sv(),dv(),o0(`#notice`).textContent=``)}function vv(){$.done&&($.result?hv($.mode):(Dt($),k0=0,E0=!0,sv(),dv()))}function yv(){if(m0){sv(),dv();return}let e={release:$.throwAt,charged:!!$.lead&&$.thrown,touchline:$.ball.z<-.3?-1:1,interception:$.returning?.pass.meet,desc:$.outcome.desc,stamp:$.stamp,call:$.call.code,label:n[$.pos?$.away:0].id+` · `+Ge[$.mode],frames:$.frames};F0.unshift(e),F0.length=Math.min(12,F0.length),$.result&&(P0.unshift({name:Ge[$.mode],team:n[$.away].id,result:$.result+($.timed?`　`+$.score.join(` – `):``)}),P0.splice(8),p0(`record`,P0)),sv(),k0=0,dv()}function bv(e){m0||(F0[e]?(v0=[Q,h0],cv(),y0=F0[e],S0=Z.motion?3:Z.camera,w0=0,T0=!0,tv(`film`),dv()):ev(`完成一档后可回放`))}function xv(){y0=null,T0=!1,tv(v0[0]),dv(),v0[1]&&uv(v0[1])}function Sv(){if(!m0){let e=Math.floor(w0);m0={saved:$,index:y0.frames[e].phase===`live`?e:0}}T0=!1,cv(),$=ut(y0.frames[m0.index]),$.original=y0.desc,On(!0),tv(`match`),dv()}function Cv(){cv(),$=m0.saved,w0=m0.index,m0=null,On(v0[0]===`match`),tv(`film`),dv()}function wv(){w0>=y0.frames.length-1&&(w0=0),T0=!T0,fv(),A0=!0}function Tv(e){let[t,n,r,i]=[[54,19,-.69,65],[48,4.2,Math.PI-.07,59],[44,6,Math.PI/2+.15,60]][e];Object.assign(J0,{n:e,radius:t,h:n,angle:r,fov:i}),dv()}async function Ev(){cv(),await mv()&&($=et(`practice`,Z),$.showcase=!0,$.ball.x=50,tv(`roster`),On(!0),Object.assign(X0,{auto:Z.motion,angle:-.63,range:6.7,height:1.2,detail:!1,goal:null,ball:!1}),Dv(0))}function Dv(e){X0.ball&&Ov(!1),X0.index=(e+Y0.length)%Y0.length;let t=Y0[X0.index];$.controlled=t,$.pos=Number(t>=11),Object.assign($.p[t],{x:50,z:0,a:0}),dv()}function Ov(e){let t=X0.ball;$.showBall=!1,Object.assign(X0,{detail:e,ball:!1,goal:e?3.27:6.7,level:e?1.57:1.2}),t&&(X0.angle=-.63),(t||!Z.motion)&&Object.assign(X0,{range:X0.goal,height:X0.level}),dv()}function kv(e,t){let n=document.createElement(`a`);n.download=e,n.href=t,n.click()}function Av(e){if(e){if(e===`tilt`||e===`calibrate`){if(Q!==`match`||!$||$.watch||De($)||$.done)return;e===`calibrate`?G0.calibrate()&&(V0=-1,ev(`已按当前握姿归中`)):[`ready`,`asking`,`waiting`].includes(G0.status)?(G0.disable(),ev(`已切换至摇杆`)):G0.enable()}else if(Z.audio&&Dn(!0),[`snap`,`move`,`boost`,`swap`].includes(e)||kn(`pick`),e===`close`){if(h0===`helpPause`)return uv(`pause`);cv()}else if(e===`home`)lv();else{if(e===`clean`&&Z0())return Q0(!s0.inert);if(e===`capture`&&Z0())C0=A0=!0;else{if(e===`roster`)return Ev();if(e===`gameBall`)$.showBall=!0,Object.assign(X0,{goal:null,ball:!0,angle:1.24,height:1.43,range:5.4}),dv();else{if(e===`prevPlayer`||e===`nextPlayer`)return Dv(X0.index+(e===`nextPlayer`?1:-1));if(e===`fullbody`||e===`detail`)return Ov(e===`detail`);if(e===`take`||e===`retryTake`)return Sv();if(e===`leaveTake`)return Cv();if(e===`restart`)return hv($.mode);if(e===`placement`&&$?.mode===`practice`&&$.phase===`ready`&&!$.call.run){let e=[`auto`,`high`,`low`,`lead`];$.placement=e[(e.indexOf($.placement)+1)%e.length],dv()}else if(Object.hasOwn(Ge,e)){let t=Wt.findIndex(t=>t[0]===e);t>=0&&(b0=t),hv(e)}else if([`rivals`,`brand`,`pause`,`help`,`clutch`,`settings`,`film`,`book`].includes(e)){if(e===`clutch`&&(b0=2),e===`pause`&&$?.done){uv(`pause`);return}uv(e)}else{if(e===`art`)return kv(`FERRUM-99.svg`,`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(l()));if(e===`kit`)return window.open(`./identity.html`,`_blank`,`noopener`);if(e===`credits`)return kv(`FERRUM-99-credits.txt`,yn(`credits.txt`));if(e===`full`){let e=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();e?e.catch(()=>ev(`浏览器暂不支持全屏`)):ev(`请通过浏览器进入全屏`)}else if(e===`camera`)pv();else if(e===`tour`)cv(),mv().then(e=>{e&&(tv(`tour`),On(!0),J0.auto=Z.motion,Tv(0))});else{if(/^tour\d/.test(e))return Tv(+e.at(-1));if(e===`auto`){let e=Q===`roster`?X0:J0;e.auto=!e.auto,dv()}else{if(e.startsWith(`team`))Z.away=+e.at(-1),cv();else if(e===`level`)Z.level=(Z.level+1)%3;else if(e===`duration`)Z.period=$0(Z.period,[30,60,120,180]);else if(e===`quality`)Z.quality=(Z.quality+1)%3;else if(e===`speed`)Z.speed=(Z.speed+1)%3;else if(e===`routes`)Z.routes=!Z.routes;else if(e===`motion`)Z.motion=!Z.motion,d0.hidden=!Z.motion;else if(e===`sound`)Z.audio=!Z.audio,Dn(Z.audio),ev(Z.audio?`现场声音已开启`:`已静音`);else if(e===`prev`||e===`next`)return gv(ot($)+(e===`next`?1:-1));else if(/^family\d+$/.test(e)){let t=en($)[Number(e.slice(6))];if(!t||t.calls.includes(ot($)))return;gv(t.calls[0]),h0===`book`&&uv(`book`);return}else if(e.startsWith(`select`)){h0===`book`&&cv(),gv(Number(e.slice(6)));return}else if(e===`snap`)return _v();else if(e.startsWith(`pass`))return iv(+e.at(-1));else if(e===`move`||e===`swap`)return bt($,Mv().z,e===`swap`);else if(e===`proceed`)return vv();else if(e===`join`){$.watch=!1,dv();return}else if(e===`replay`)return bv(0);else if(/^film\d/.test(e))return bv(+e.slice(4));else if(e===`backFilm`)return xv();else if(e===`toggleFilm`)return wv();else if(e===`rate`){x0=$0(x0,[.25,.5,1]),o0(`.replayRate`).textContent=x0+`×`;return}else return;p0(`settings`,Z),dv(),h0&&uv(h0)}}}}}}}}function jv(e){Q===`match`&&!h0&&gt($)&&yt($,e)&&(rv(),kn(`snap`),D0&&!$.queued&&(D0.hidden=!0))}function Mv(){let e=(e,t)=>Number(I0.has(e)||I0.has(t)),{x:t,z:n}=_n(e(`d`,`arrowright`)-e(`a`,`arrowleft`)+L0.z,e(`s`,`arrowdown`)-e(`w`,`arrowup`)-L0.x,Z.camera),r=!!R0||I0.has(`shift`);if(G0.status===`ready`&&!De($)&&!$.watch&&!O0&&!t&&!n){let e=G0.read(),t=vn($,Z.camera,e,V0===$.carrier),n=o0(`.stick div`);if(n&&(n.style.transform=t?`translate(`+e.x*67+`%, `+e.y*67+`%)`:``),t)return V0=$.carrier,{...t,move:!0,boost:r}}return{x:t,z:n,move:Math.hypot(t,n)>.12,boost:r||Math.hypot(L0.x,L0.z)>.95}}function Nv(e){let t=e.key.toLowerCase();if(e.ctrlKey||e.altKey||e.metaKey)return;if(N0.opening){[`escape`,` `,`enter`].includes(t)&&(e.preventDefault(),N0.skip());return}if(t===`escape`)return s0.inert?Q0(!1):h0?Av(`close`):Q===`film`?xv():Q===`match`?uv(`pause`):Q===`home`?void 0:lv();if(h0){if(e.key===`Tab`){let t=Array.from(c0.querySelectorAll(`button`));t[(t.indexOf(document.activeElement)+(e.shiftKey?-1:1)+t.length)%t.length]?.focus(),e.preventDefault()}t!==`enter`&&t!==` `||c0.contains(document.activeElement)||e.preventDefault();return}if(e.key===`Enter`&&document.activeElement?.matches(`button:focus-visible`)||([` `,`arrowup`,`arrowdown`,`arrowleft`,`arrowright`,`enter`].includes(t)&&e.preventDefault(),e.repeat))return;if(Z0()){if(t===`h`)return Av(`clean`);if(t===`p`)return Av(`capture`)}if(Q===`home`){[`arrowup`,`arrowdown`,`arrowleft`,`arrowright`].includes(t)&&(Fv((b0+(t===`arrowleft`||t===`arrowup`?3:1))%4,!0),document.activeElement?.matches(`#ui button`)&&o0(`.mode.active`).focus()),(t===`enter`||t===` `)&&Av(Wt[b0][0]),t===`o`&&Av(`rivals`),t===`d`&&Av(`defense`),t===`v`&&Av(`tour`),t===`r`&&Av(`film`),t===`c`&&Av(`camera`);return}if(Q===`tour`){t===` `&&Av(`auto`),t===`enter`&&Av(`quick`),t===`c`&&Tv((J0.n+1)%3);return}if(Q===`roster`){t===` `&&Av(`auto`),(t===`arrowleft`||t===`arrowright`)&&Av(t===`arrowleft`?`prevPlayer`:`nextPlayer`),t===`c`&&Ov(!X0.detail);return}if(t===`c`&&Av(`camera`),Q===`film`){if(t===`v`)return Sv();t===` `&&wv(),(t===`arrowleft`||t===`arrowright`)&&(T0=!1,w0=Ue(Math.round(w0)+(t===`arrowleft`?-1:1),0,y0.frames.length-1),A0=!0,fv());return}if(Q!==`match`)return;if(t===`v`&&$.watch)return Av(`join`);if(t===`r`&&$.phase!==`live`&&($.phase===`ready`||$.done))return bv(0);if(t===`g`)return Av(`routes`);if($.done){(t===`enter`||t===` `)&&(m0?Sv():vv());return}if($.watch)return;if($.phase===`ready`){if(t===` `||t===`enter`)Av(`snap`);else if(t===`arrowup`||t===`arrowdown`){let e=en($).length;Av(`family`+(tn($)+(t===`arrowup`?-1:1)+e)%e)}else if([`1`,`2`,`3`].includes(t)){let e=en($)[tn($)].calls[t-1];e!==void 0&&gv(e)}else t===`arrowleft`?Av(`prev`):t===`arrowright`||t===`t`?Av(`next`):t===`b`?Av(`book`):t===`f`&&$.mode===`practice`&&Av(`placement`);return}if($.phase!==`live`)return;I0.add(t);let n=`12345`.indexOf(t)+1||Ke.indexOf(t.toUpperCase());!$.pos&&!$.returning&&n>0&&iv(n),(t===` `||t===`q`)&&bt($,Mv().z,t===`q`)}window.addEventListener(`keydown`,Nv),window.addEventListener(`keyup`,e=>I0.delete(e.key.toLowerCase())),window.addEventListener(`blur`,()=>{sv(),Q===`match`&&!h0&&!$.done&&G0.status!==`asking`&&uv(`pause`)}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&Q===`match`&&!h0&&!$.done&&uv(`pause`)}),window.addEventListener(`resize`,()=>{rv(),A0=!0,E0=!0});var Pv=!1;document.addEventListener(`contextmenu`,e=>{Q===`match`&&!h0&&e.target.closest(`#stage,.receiver,.stick,[data-act=boost]`)&&e.preventDefault()}),document.addEventListener(`click`,e=>{if(Pv&&e.detail>0){Pv=!1,e.preventDefault();return}if(s0.inert){Lv||Q0(!1);return}if(e.target===c0)return Av(`close`);let t=e.target.closest(`button`);t?.classList.contains(`receiver`)&&e.detail>0||t&&(!h0||c0.contains(t))&&Av(t.dataset.act)}),s0.addEventListener(`pointerover`,e=>{let t=e.target.closest(`.mode`);t&&e.pointerType===`mouse`&&Fv(Wt.findIndex(e=>e[0]===t.dataset.act))});function Fv(e,t=!1){if(e===b0)return;b0=e,kn(`nav`);let n=o0(`.modes`);n.classList.toggle(`direct`,t),n.querySelector(`.selector`).style.transform=`translateY(`+e*100+`%)`,s0.querySelectorAll(`.mode`).forEach((e,t)=>e.classList.toggle(`active`,t===b0))}s0.addEventListener(`focusin`,e=>{e.target.matches(`.mode:focus-visible`)&&Fv(Wt.findIndex(t=>t[0]===e.target.dataset.act),!0)}),document.addEventListener(`input`,e=>{e.target.id===`scrub`&&(T0=!1,w0=Number(e.target.value),A0=!0,fv())});function Iv(e){let t=O0.el.getBoundingClientRect(),n=e.clientX-t.x-t.width/2,r=e.clientY-t.y-t.height/2,i=Math.max(Math.hypot(n,r),t.width*.37);L0={x:-r/i,z:n/i},O0.el.firstChild.style.transform=`translate(`+n/i*t.width*.32+`px,`+r/i*t.width*.32+`px)`}var Lv=!1;document.addEventListener(`pointerdown`,e=>{if(e.isPrimary&&(Pv=e.pointerType!==`mouse`&&Q===`match`&&!h0&&!!e.target.closest(`#stage, .stick, .receiver, [data-act=boost]`)),h0)return;if(Lv=!1,(e.target.closest(`.receiver`)||u0.contains(e.target))&&e.button===0&&Q===`match`&&gt($)){let t=g0.pickReceiver(e.clientX,e.clientY);if(t){iv(t,e.pointerType===`mouse`?null:e),e.preventDefault();return}}if((Q===`tour`||Q===`roster`)&&!e.target.closest(`button`)){let t=Q===`tour`?J0:X0;z0={x:e.clientX,y:e.clientY,angle:t.angle,h:t.h??t.height,id:e.pointerId},t.auto=!1,X0.goal=null,dv()}let t=e.target.closest(`.stick,[data-act=boost]`);t&&(t.setPointerCapture(e.pointerId),t.matches(`.stick`)?(O0={id:e.pointerId,el:t},Iv(e)):(R0=e.pointerId,t.classList.add(`held`)))}),document.addEventListener(`pointermove`,e=>{if(H0?.id===e.pointerId&&Math.hypot(e.clientX-H0.x,e.clientY-H0.y)>W0&&rv(),z0?.id===e.pointerId){let t=e.clientX-z0.x,n=e.clientY-z0.y;Math.hypot(t,n)>5&&(Lv=!0),Q===`roster`?(X0.angle=z0.angle+t*.007,X0.height=Ue(z0.h+n*.006,.3,2.7)):(J0.angle=z0.angle+t*.005,J0.h=Ue(z0.h+n*.065,2,26)),A0=!0}O0?.id===e.pointerId&&Iv(e)});for(let e of[`pointercancel`,`pointerup`,`lostpointercapture`])document.addEventListener(e,t=>{H0?.id===t.pointerId&&(e===`pointerup`&&Math.hypot(t.clientX-H0.x,t.clientY-H0.y)<=W0&&ov(),rv()),O0?.id===t.pointerId&&(O0.el.firstChild.style.transform=``,L0={x:0,z:0},O0=null),R0===t.pointerId&&(R0=!1,o0(`[data-act=boost]`)?.classList.remove(`held`)),z0?.id===t.pointerId&&(z0=null)});document.addEventListener(`wheel`,e=>{Q===`roster`?(X0.goal=null,X0.range=Ue(X0.range+e.deltaY*.006,2.85,9.2),X0.ball||(X0.detail=X0.range<4.76),dv()):Q===`tour`&&(J0.fov=Ue(J0.fov+e.deltaY*.045,25,92),A0=!0)});function Rv(e){let t=y0.frames[Math.floor(e)],n=y0.frames[Math.ceil(e)],r=e%1;if(!r)return t;let i=(e,t)=>e+r*(t-e),a=!t.contact&&n.contact,o=n.time-t.time+n.after-t.after,s=t.time+t.after+r*o,c=Math.min(s,n.time),l=n.phase===`dead`&&s>=n.time-1e-8,u=a?1-a.time/o:1,d=a&&r>=u-1e-8,f=a?Math.min(1,r/Math.max(u,1e-8)):r,p=d?Math.max(0,(r-u)/Math.max(1-u,1e-8)):0,m=(e,t,n)=>d?t+(n-t)*p:e+(t-e)*f,h=t.air&&n.air?{...t.air,t:i(t.air.t,n.air.t)}:t.air;h&&n.air&&h.t>=n.air.swatAt&&(h={...n.air,t:h.t},!l&&n.air.batted&&delete h.batted,h.t<h.meet?.duration&&delete h.beaten);let g={x:i(t.ball.x,n.ball.x),z:i(t.ball.z,n.ball.z),y:i(t.ball.y,n.ball.y)},_=t.carrier;if(!!t.air!=!!n.air){let e=n.returning?.pass||t.air||n.air,r=t.air?t.air.t+c-t.time:n.air.t-(n.time-c);if(r>1e-8&&(n.returning?c<n.returning.at-1e-8:r<e.duration-1e-8))_=-1,h={...e,t:r},g={x:e.start.x+(e.x-e.start.x)*r/e.duration,y:e.start.y+e.vy*r-e.drop*r*r,z:e.start.z+(e.z-e.start.z)*r/e.duration};else{let e=r>1e-8?n:t;h=e.air,g=e.ball,_=e.carrier}}else if(h&&n.air&&n.phase===`dead`&&t.phase===`live`){if(l){h=n.air;let e=h.meet||h,t=n.after>0?(s-c)/n.after:0;h.batted&&(g={x:e.x+t*(n.ball.x-e.x),y:e.height+t*(n.ball.y-e.height),z:e.z+t*(n.ball.z-e.z)})}else{h.t=t.air.t+c-t.time;let e=h.t/h.duration;g={x:h.start.x+(h.x-h.start.x)*e,z:h.start.z+(h.z-h.start.z)*e,y:h.start.y+h.vy*h.t-h.drop*h.t*h.t}}}else n.handoffAt&&c>=n.handoffAt-1e-8&&(_=n.carrier);let v=!t.air&&n.air&&n.lead,y=v?Math.min(1,Math.max(0,(c-t.time)/Math.max(1e-8,n.throwAt-t.time))):r,b=(e,t)=>e+y*Math.atan2(Math.sin(t-e),Math.cos(t-e)),x=h?n.lead:t.lead&&n.lead?{angle:b(t.lead.angle,n.lead.angle),yaw:b(t.lead.yaw,n.lead.yaw),pitch:b(t.lead.pitch,n.lead.pitch)}:t.lead||n.lead;return{...t,time:c,after:s-c,phase:l?n.phase:t.phase,returning:_>=11&&!(l&&n.reception?.lostAt)?t.returning||n.returning:null,controlled:_>=11&&!t.returning?n.controlled:t.controlled,throwAt:h?n.throwAt:t.throwAt,reception:_>0?s>=n.reception?.tagAt||s>=n.reception?.lostAt?n.reception:t.reception||n.reception:null,lead:x,aimId:h?0:t.aimId||n.aimId,gather:h?0:v?t.gather+(1-t.gather)*y:i(t.gather||0,n.gather||0),carrier:_,tackle:d?n.tackle:t.tackle,contact:d?{...a,time:a.time*p,cx:m(0,a.entryX,a.cx),cz:m(0,a.entryZ,a.cz)}:t.contact&&n.contact?{...t.contact,time:i(t.contact.time,n.contact.time),cx:i(t.contact.cx,n.contact.cx),cz:i(t.contact.cz,n.contact.cz)}:t.contact,air:h,ball:g,p:t.p.map((e,c)=>{let l=n.p[c],u=l.leftOff&&l.leftOff.at<s-1e-8?l.leftOff:e.leftOff,h=l.rightOff&&l.rightOff.at<s-1e-8?l.rightOff:e.rightOff,g=(e,i,a)=>t.contact&&(c===n.carrier||c===n.tackle)?t.contact.time+r*o>=t.contact.unload?null:e:i&&i.at<=s+1e-8?i:a?.plant.at<=s+1e-8?a.at>=s-1e-8?a.plant:null:e,_={left:g(e.left,l.left,l.leftOff),right:g(e.right,l.right,l.rightOff),leftOff:u,rightOff:h,heading:i(e.heading,l.heading),brake:i(e.brake||0,l.brake||0),braceX:i(e.braceX||0,l.braceX||0),braceZ:i(e.braceZ||0,l.braceZ||0),recoilX:i(e.recoilX||0,l.recoilX||0),recoilZ:i(e.recoilZ||0,l.recoilZ||0)};if(a&&(c===n.carrier||c===n.tackle)){let t=c===n.tackle,r=(t?1-a.ratio:-a.ratio)*a.initialRange,i=t?a.startD:a.startP,o=i-e.a,s=l.a-i,u=(e,t)=>e+(t-e)*f;return{...e,..._,heading:u(e.heading,l.heading),x:m(e.x,a.entryX+r*a.dx,l.x),z:m(e.z,a.entryZ+r*a.dz,l.z),a:d?i+p*Math.atan2(Math.sin(s),Math.cos(s)):e.a+f*Math.atan2(Math.sin(o),Math.cos(o)),stride:u(e.stride,l.stride),vx:m(e.vx,t?a.dvx:a.pvx,l.vx),vz:m(e.vz,t?a.dvz:a.pvz,l.vz),bank:u(e.bank,l.bank),drive:u(e.drive,l.drive),launch:u(e.launch,l.launch)}}let v=l.a-e.a;return{...e,..._,x:i(e.x,l.x),z:i(e.z,l.z),a:e.a+r*Math.atan2(Math.sin(v),Math.cos(v)),stride:i(e.stride,l.stride),vx:i(e.vx,l.vx),vz:i(e.vz,l.vz),bank:i(e.bank,l.bank),drive:i(e.drive,l.drive),launch:i(e.launch,l.launch)}})}}var zv=performance.now(),Bv=-1;function Vv(e){requestAnimationFrame(Vv);let t=Math.min(.1,(e-zv)/1e3);if(zv=e,!g0||![`match`,`film`,`tour`,`roster`].includes(Q))return;if(Q===`match`&&N0.run(e,$,h0,g0)){!h0&&$.done&&$.watch&&!$.result&&(k0+=t)>1.87&&vv(),A0=!0;return}if(h0)return;let n=null;if(Q===`match`){if(n=$,$.phase===`ready`||$.done){if($.watch&&!$.result&&(k0+=t,k0>1.87&&(k0=0,$.done&&!$.result?vv():$.done||_v())),!A0&&(!Z.motion||e-(Vv.idle||0)<32))return;Vv.idle=e}else{M0+=t*[.52,.77,1][Z.speed];let e=Mv(),n=av(performance.now()),r=$.gather||0,i=M0;for(;M0>=.008333333333333333&&!$.done;)H0&&gt($)?$.gather=r+(n-r)*Math.min(1,(i-M0+U)/i):$.gather&&!$.queued&&!$.pos&&!$.watch&&($.gather=Math.max(0,$.gather-U/.14),!$.gather&&!$.thrown&&($.aimId=0)),Ot($,e),M0-=U,$.sound&&(kn($.sound),$.sound=``);H0&&(gt($)?($.gather=n,n===1&&ov()):rv()),$.done&&yv();let a=o0(`#actor`),o=o0(`#clock`);a&&(Bv!==$.controlled||!a.firstChild||$.returning&&!o0(`#returnDistance`))&&(Bv=$.controlled,a.innerHTML=a0(Bv,$.returning),Bv&&o0(`#action`)&&(o0(`#action`).textContent=`空格　侧切`)),$.returning&&X1($,s0,Z.camera),De($)&&!$.watch&&K1($,o0(`.padLayer`)),o&&o.textContent!==Ze($.clock)&&(o.textContent=Ze($.clock))}}else if(Q===`roster`){if(n=$,X0.auto&&(X0.angle+=t*.122),X0.goal){let e=1-Math.exp(-t*6.2);X0.range+=(X0.goal-X0.range)*e,X0.height+=(X0.level-X0.height)*e,Math.abs(X0.range-X0.goal)+Math.abs(X0.height-X0.level)<.003&&(X0.goal=null)}else if(!A0&&!X0.auto&&(!Z.motion||e-(Vv.portrait||0)<32))return;Vv.portrait=e}else if(Q===`tour`){if(J0.auto)J0.angle+=t*.076;else if(!A0)return}else{if(!T0&&!A0)return;if(T0&&(w0=Math.min(y0.frames.length-1,w0+t*30*x0),w0===y0.frames.length-1&&(T0=!1,fv())),n=Rv(w0),y0.interception&&n.air&&(n={...n,returnFocus:y0.interception}),!y0.charged&&y0.release&&n.carrier===0&&n.time>y0.release-.19){let e=Ue(1-(y0.release-n.time)/.19,0,1);n={...n,gather:e*e*(3-2*e)}}o0(`#scrub`).value=w0;let e=o0(`[data-act=take]`),r=n.phase===`live`?`接管此刻`:`从开球接管`;e.textContent!==r&&(e.textContent=r)}if(g0.render(n,Z.motion?e/1e3:0,t,{tour:J0,profile:X0,touchline:Q===`film`?y0.touchline:void 0,angle:Q===`film`?S0:Z.camera,cut:E0,marks:Q===`match`?D0:null,uiMode:Q}),C0){C0=!1;let e=`FE99-`+Q+`-`+Date.now()+`.png`;u0.querySelector(`canvas`).toBlob(t=>{if(!t)return ev(`无法生成照片`);let n=URL.createObjectURL(t);kv(e,n),setTimeout(()=>URL.revokeObjectURL(n),3e4)},`image/png`)}A0=E0=!1}d0.innerHTML=Array.from({length:23},(e,t)=>`<i style="left:`+t*19%52+`%;top:`+(37+t%6*2.6)+`%;animation-delay:-`+t*.817%6+`s"></i>`).join(``),lv(),requestAnimationFrame(Vv);