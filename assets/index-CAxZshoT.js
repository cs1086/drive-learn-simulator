(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=Math.PI,t=e/180,n=(e,t,n)=>Math.max(t,Math.min(n,e)),r=(e,t,n)=>e+(t-e)*n,i=(e,t,n,i)=>r(e,t,1-Math.exp(-i*n)),a=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t)),o=e=>{let t=n(e,0,1);return t*t*(3-2*t)},s=(e,t)=>Math.hypot(t.x-e.x,t.z-e.z);function c(e){let t=e|0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e^=e+Math.imul(e^e>>>7,61|e))^e>>>14)>>>0)/4294967296}}function l(e,t,n){return{x:e.x+Math.cos(e.yaw)*t+Math.sin(e.yaw)*n,z:e.z+Math.sin(e.yaw)*t-Math.cos(e.yaw)*n}}function u(e,t){let n=t.x-e.x,r=t.z-e.z,i=Math.sin(e.yaw),a=Math.cos(e.yaw);return{right:a*n+i*r,forward:i*n-a*r}}function d(e,t,n){let r=u(e,t),i=Math.abs(Math.cos(t.yaw-e.yaw)),a=Math.abs(Math.sin(t.yaw-e.yaw));return Math.abs(r.right)*2>e.width+t.width*i+t.length*a+2*n||Math.abs(r.forward)*2>e.length+t.length*i+t.width*a+2*n}function f(e,t,n=0){return!d(e,t,n)&&!d(t,e,n)}var p={sedan:{width:1.82,length:4.58,height:1.44},compact:{width:1.79,length:4.39,height:1.48},bus:{width:2.45,length:9.75,height:3.18},scooter:{width:.76,length:1.85,height:1.33},person:{width:.5,length:.48,height:1.7},cone:{width:.42,length:.42,height:.78},sign:{width:1.15,length:3.3,height:.42}},m=(e,t,n,r,i=1,a=30)=>({id:e,at:t,name:n,english:r,lanes:i,limit:a,axis:`z`,half:i===2?9.55:5.28,min:-420,max:474}),h=(e,t,n,r,i=1,a=30)=>({id:e,at:t,name:n,english:r,lanes:i,limit:a,axis:`x`,half:i===2?9.55:5.28,min:-219,max:575}),g=[m(`zhongcheng`,-184,`忠誠街`,`Zhongcheng St.`),m(`gongyi`,0,`公益路`,`Gongyi Rd.`,2,50),m(`gongzheng`,181,`公正路`,`Gongzheng Rd.`),m(`north`,302,`向上北路`,`Xiangshang N. Rd.`),m(`xiangshang`,427,`向上路一段`,`Sec. 1, Xiangshang Rd.`,2,40),m(`shengping`,540,`昇平街`,`Shengping St.`)],_=[h(`yingcai`,-385,`英才路`,`Yingcai Rd.`,2,50),{...h(`zhongxing`,-152,`中興街`,`Zhongxing St.`),half:6.34},h(`meicun`,0,`美村路一段`,`Sec. 1, Meicun Rd.`,2,40),h(`zhongmei`,148,`中美街`,`Zhongmei St.`),h(`huamei`,289,`華美街`,`Huamei St.`),h(`zhongming`,439,`忠明南路`,`Zhongming S. Rd.`,2,50)],v=[...g,..._],y=g.flatMap((e,t)=>_.map((n,r)=>({id:e.id+`-`+n.id,x:e.at,z:n.at,east:e,south:n,signal:e.lanes===2||n.lanes===2,phase:((t-1)*11+(r-2)*14+84)%42}))),b=e=>y.find(t=>t.id===e),x=e=>e.axis===`z`?_:g,S=(e,t=0)=>e.lanes===1?2.04:1.92+3.47*t,C=e=>e.lanes===2?7.03:3.63,w=(e,t)=>+(e.lanes===2&&t>3.655),T=5.35,E=2.55,D=(e,t)=>e.axis===`z`?e.id+`-`+t.id:t.id+`-`+e.id;function O(t,n,r=1,i=S(t)){return t.axis===`z`?{x:t.at+i*r,z:n,yaw:r>0?0:e}:{x:n,z:t.at+i*r,yaw:r>0?e/2:-e/2}}var k=(t,n)=>t.axis===`z`?n>0?0:e:n>0?e/2:-e/2,A=(e,t)=>e[t.axis],j=(e,t)=>(t.axis===`z`?e.x:e.z)-t.at,M=(e,t)=>e.axis===`z`?-t:t;function N(e,t){let n=e[0];for(let r of e)Math.abs(t-r.at)<Math.abs(t-n.at)&&(n=r);return n}function P(e){let t=N(g,e.x),n=N(_,e.z),r=Math.abs(e.x-t.at)-t.half,i=Math.abs(e.z-n.at)-n.half,a=(i<3&&r<3?Math.abs(Math.cos(e.yaw))>Math.SQRT1_2:r<i)?t:n,o=(a.axis===`z`?Math.cos(e.yaw):Math.sin(e.yaw))>=0?1:-1,s=j(e,a)*o,c=Math.min(r,i),l=i<1&&r<1;return{road:a,dir:o,lateral:s,lane:w(a,s),inJunction:l,edge:c,heading:k(a,o)}}function ee(e,t,n,r=0){let i=A(e,t),a=M(t,n),o,s=1/0;for(let e of x(t)){let t=a*(e.at-i);t>=-r&&t<s&&(o=e,s=t)}return o?{road:t,cross:o,direction:n,junction:b(D(t,o)),heading:k(t,n),distance:s,stop:s-o.half-T,crossing:s-o.half-E,lateral:j(e,t)*n}:null}function te(e,t,n){if(!e.signal)return`stop`;let r=(n+e.phase+(t.axis===`z`?0:21))%42;return r<16?`green`:r<19?`yellow`:`red`}var ne=_[1].at-_[1].half,F={x:109,z:ne-2.75,yaw:e,width:2.7,length:5.5,edge:ne,depth:5.9,bays:[-1,0,1]},re={x0:F.x-F.width*1.5,x1:F.x+F.width*1.5,z0:ne-F.depth,z1:ne};function ie(e){let t=N(g,e.x),n=N(_,e.z),r=re;return Math.max(Math.min(t.half-Math.abs(e.x-t.at),t.max-e.z,e.z-t.min),Math.min(n.half-Math.abs(e.z-n.at),n.max-e.x,e.x-n.min),Math.min(e.x-r.x0,r.x1-e.x,e.z-r.z0,r.z1+3-e.z))}function ae(e,t,n){for(let r of[-1,1])for(let i of[-1,1])if(ie(l(e,r*t/2,i*n/2))<-.05)return!1;return!0}function oe(e,t,n){return M(t,n)>0?t.max-A(e,t):A(e,t)-t.min}var I={x:8.29,z:-256,yaw:0,width:2.52,length:6.6},se=[];{let t=c(2874);for(let n of v){let r=x(n);for(let i=0;i<r.length-1;i++){let a=r[i],o=r[i+1];for(let r of[-1,1])for(let i=a.at+a.half+19+t()*21;i<o.at-o.half-15;i+=14+t()*33)if(!(n.id===`gongyi`&&r===1&&(i>-300&&i<-216||i>0&&i<105))&&!(n.id===`zhongxing`&&r===-1&&i>re.x0-9&&i<re.x1+9)){if(t()<.56||n.lanes===1)for(let a=0;a<2+Math.floor(t()*4);a++){let o=O(n,i+a*.98,r,n.half-.73);se.push({...o,yaw:o.yaw+e*.42+t()*.14,kind:`scooter`,paint:Math.floor(t()*6)})}else se.push({...O(n,i,r,n.half-1.05),kind:`compact`,paint:Math.floor(t()*6)})}}}for(let e of[22,23,24,25,62,63,64,65])se.push({x:8.81,z:e,yaw:1.35,kind:`scooter`,paint:e%6});for(let e of[-277,-250.25])se.push({x:8.41,z:e,yaw:0,kind:`compact`,paint:e===-277?2:3});se.push({x:F.x-F.width,z:F.z+.15,yaw:e,kind:`compact`,paint:5}),se.push({x:F.x+F.width,z:F.z+.1,yaw:e,kind:`sedan`,paint:1})}var ce=[{title:`公益路商圈`,place:`公益路 × 美村路一段`,note:`多車道、混合車流與大型路口`,start:O(g[1],39),icon:`building`},{title:`草悟道綠廊`,place:`公益路 × 中興街`,note:`綠蔭、行人穿越道與公車`,start:O(g[1],-196,1,5.39),icon:`trees`},{title:`向上市場`,place:`中美街 × 向上北路`,note:`窄巷、停車遮蔽與無號誌路口`,start:O(_[3],223),icon:`store`},{title:`向上路住宅區`,place:`向上路一段 × 華美街`,note:`練習控制車速、轉彎與跟車`,start:O(g[4],362),icon:`house`}],le=()=>({gas:0,brake:0,steer:0,emergency:!1,look:0,back:!1}),ue=[`P`,`R`,`N`,`D`],de={P:`P 檔`,R:`R 檔`,N:`N 檔`,D:`D 檔`},fe=p.sedan.length/2;p.sedan.width;var pe=2.72,me=e=>(34/(1+(e/17)**1.85)+1.4)*t,he=class{x;z;yaw;length=p.sedan.length;width=p.sedan.width;speed=0;acceleration=0;throttle=0;brake=0;steering=0;steerInput=0;gear=`D`;indicator=0;hazard=!1;indicatorStart=-1;blinkTime=0;turned=!1;blinkYaw=0;headlights=!1;wipers=!1;glassTime=0;wiperPhase=0;lastSweep=-6;get wipe(){return .5-.5*Math.cos(this.wiperPhase*Math.PI*2)}get sweepSpeed(){return Math.abs(Math.sin(this.wiperPhase*Math.PI*2))}advanceGlass(e){if(this.glassTime+=e,!this.wipers&&!this.wiperPhase)return;let t=this.wiperPhase+e*.65;this.wiperPhase=t>=1?this.wipers?t-1:0:t,t>=.5&&(this.lastSweep=this.glassTime)}hold=!0;pull=0;drag=0;gust=0;distance=0;wheelDistance=0;pitch=0;roll=0;rpm=820;range=0;look=0;lookLeft=-100;lookRight=-100;lookBack=-100;gearSince=0;lastBrake=-100;lastGas=-100;hitCurb=!1;constructor(e){this.x=e.x,this.z=e.z,this.yaw=e.yaw}get kmh(){return Math.abs(this.speed)*3.6}get blinking(){return(this.indicator!==0||this.hazard)&&this.blinkTime%.8<.42}get lamps(){return this.blinking?this.hazard?2:this.indicator:0}toggleHazard(){this.hazard=!this.hazard,this.indicator||(this.blinkTime=0)}get nose(){return l(this,0,fe)}get rear(){return l(this,0,-fe)}get position(){return{x:this.x,z:this.z,yaw:this.yaw}}get dir(){return this.gear===`R`||this.gear!==`D`&&this.speed<0?-1:1}get driven(){return this.gear===`D`||this.gear===`R`}signal(e,t){this.indicator=e===this.indicator?0:e,this.indicatorStart=t,this.blinkTime=0,this.turned=!1,this.blinkYaw=this.yaw}refusal(e,t=!1){if(e===this.gear)return`same`;let n=this.speed;return this.gear===`P`&&!t?`brake`:e===`P`&&Math.abs(n)>.04||e===`R`&&n>.04||e===`D`&&n<-.04?`moving`:``}shift(e,t=0,n=!1){let r=this.refusal(e,n);if(r)return r;let i=Math.abs(this.speed)<=.04;return this.gear=e,this.gearSince=t,this.range=0,e===`R`&&(this.lookBack=-100),i&&(this.speed=this.acceleration=this.throttle=this.brake=0,this.hold=!0),``}stop(){this.speed=this.acceleration=this.throttle=this.steering=this.steerInput=0,this.range=0,this.brake=0,this.hold=!0}step(e,t,r,o){this.hitCurb=!1,this.blinkTime+=t,o===`rain`&&this.advanceGlass(t),this.look=e.back?Math.PI:i(this.look>2?0:this.look,e.look,12,t),!e.back&&e.look<-.65&&this.look<-.91&&(this.lookLeft=r),!e.back&&e.look>.65&&this.look>.91&&(this.lookRight=r),e.back&&(this.lookBack=r);let s=e.emergency?1:e.brake;this.brake=i(this.brake,s,s?12:10,t),this.throttle=i(this.throttle,s?0:e.gas,e.gas?6:12,t),s>.1&&(this.lastBrake=r),e.gas&&!s&&(this.driven&&(this.hold=!1),this.lastGas=r);let c=this.kmh,l=me(c),u=e.steer&&Math.sign(e.steer)===Math.sign(this.steerInput)&&Math.abs(e.steer)>Math.abs(this.steerInput);this.steerInput=i(this.steerInput,e.steer,u?3.75:7.2,t),this.steering=i(this.steering,l*this.steerInput+this.pull,12,t),this.indicator&&(a(this.yaw,this.blinkYaw)*this.indicator>.42&&(this.turned=!0),this.turned&&Math.abs(this.steering)<.038&&Math.abs(this.steerInput)<.1&&this.signal(0,r));let d=Math.abs(this.speed),f=.33+.0024*d*d+this.drag,p=o===`rain`?.73:1,m=this.gear===`D`,h=this.gear===`R`?3.4:26.5,g=this.driven?(m?3.15:1.45)*(1-.46*d/h)*this.throttle:0,_=(e.emergency?9.6:5.9)*this.brake*p,v=!this.driven||this.hold||s?0:Math.max(0,1.34-d)*.68,y=this.hold||this.gear===`P`,b=this.dir,x=y?0:n(d+(g+v-f-_)*t,0,Math.max(h,d));this.acceleration=(x-d)*b/t,this.speed=x*b,x<.035&&s&&(this.hold=!0,this.speed=0);let S=this.speed*t,C=Math.tan(this.steering)/pe,w=Math.atan(1.34*C),T=S*Math.cos(w)*C,E=this.yaw+w+T*.5,D={x:this.x+S*Math.sin(E),z:this.z-S*Math.cos(E),yaw:this.yaw+T+this.gust*t*n(Math.abs(this.speed)/6,0,1)};S&&!ae(D,this.width,this.length)?(this.hitCurb=!0,this.stop()):(this.x=D.x,this.z=D.z,this.yaw=D.yaw,this.distance+=Math.abs(S),this.wheelDistance+=S);let O=[117,77,54,40,32,26];if(this.gear===`D`){let e=[19,33,47,62,78];this.range<e.length&&c>e[this.range]+this.throttle*5?this.range++:this.range>0&&c<e[this.range-1]-4&&this.range--}let k=this.driven?c*(this.gear===`D`?O[this.range]:128):0,A=(this.gear===`D`?510:this.gear===`R`?310:2900)*this.throttle,j=Math.max(810+A,k+A*.65);this.rpm=i(this.rpm,j,6.3,t),this.pitch=i(this.pitch,n(this.acceleration*.003,-.024,.016),6,t),this.roll=i(this.roll,n(-C*this.speed*this.speed*.004,-.04,.04),5,t)}};function ge(e,t,n){let r=0,a=e.steering*t,o=e.steerInput*t,s=Math.abs(e.speed),c=1/36;for(let e=0;e<n+.78;e+=c){let t=+(e<n);o=i(o,t,t?3.75:7.2,c),a=i(a,me(s*3.6)*o,12,c),s=Math.max(.85,s-(.33+.0024*s*s)*c);let l=Math.tan(a)/pe;r+=s*Math.cos(Math.atan(1.34*l))*l*c}return r}function _e(e,t){let n=Math.tan(e.steering)/pe,r=Math.atan(1.34*n),i=Math.cos(r)*n;if(Math.abs(i)<1e-5)return{...l(e,0,t),yaw:e.yaw};let a=e.yaw+r,o=a+i*t;return{x:e.x+(Math.cos(a)-Math.cos(o))/i,z:e.z+(Math.sin(a)-Math.sin(o))/i,yaw:e.yaw+i*t}}var ve=[{title:`公益商圈`,goal:b(`gongyi-meicun`)},{title:`草悟道`,goal:b(`gongyi-zhongxing`)},{title:`向上市場`,goal:b(`north-zhongmei`)},{title:`向上路街區`,goal:b(`xiangshang-huamei`)}],ye=new Map;for(let e of y){let t=[];for(let n of[e.east,e.south]){let r=x(n),i=r.indexOf(n===e.east?e.south:e.east);for(let e of[1,-1]){let a=r[i+M(n,e)];a&&t.push({node:b(D(n,a)),road:n,dir:e})}}ye.set(e,t)}function be(t,n){return Math.round(a(k(n.road,n.dir),k(t.road,t.dir))/(e/2))}function xe(e,t,n,r=!0){let i={road:e.road,dir:e.direction,node:e.junction},a=[{at:i,cost:0,via:[i.node]}],o=new Set;for(;a.length;){a.sort((e,t)=>t.cost-e.cost);let{at:c,cost:l,via:u}=a.pop();if(c.node===t)return u;let d=c.node.id+c.road.id+c.dir;if(!o.has(d)){o.add(d);for(let t of ye.get(c.node)){if(t.road===c.road&&t.dir!==c.dir)continue;let o=be(c,t),d=o&&c.road.lanes>1&&+(o===1)!==n;if(o&&c===i&&(!r||e.distance-e.cross.half-fe<(d?64:32)))continue;let f=o?(o===-1?28:21)+(c===i&&d?24:0):0;a.push({at:t,cost:l+s(c.node,t.node)+f,via:[...u,t.node]})}}}return[]}function L(e,t){if(e.arrived||!e.nodes.length)return 0;let n=s(t,e.nodes[0]);for(let t=1;t<e.nodes.length;t++)n+=s(e.nodes[t-1],e.nodes[t]);return Math.round(n)}function Se(e){return e.road.lanes===1||e.turn===-1?0:1}var Ce=class{to;route;entered=!1;constructor(e,t,n){this.to=e,this.route=this.make(n),this.advance(t,n)}make(e,t=!1,n=!1){let{road:r,dir:i,lane:a}=e.status,o=e.nav?xe(e.nav,this.to.goal,a,!n):[],s=o[1]?ye.get(o[0]).find(e=>e.node===o[1]):void 0;return{to:this.to,nodes:o,road:r,dir:i,rerouted:t,arrived:!1,turn:s?be({node:o[0],road:r,dir:i},s):0,street:(s?.road??r).name}}advance(e,t){let n=this.route;if(!(n.arrived||e.dir<0)){if(t.status.inJunction)s(e,this.to.goal)<15&&(this.entered=!0);else if(this.entered){let r=this.to.goal,i=t.status.road,a=i===r.east?r.south.half:r.east.half;if(Math.abs(A(e,i)-A(r,i))<a+5.35+fe)return;this.route={...n,nodes:[],arrived:!0,turn:0,rerouted:!1}}else if(n.road!==t.status.road||n.dir!==t.status.dir||n.nodes.length&&n.nodes[0]!==t.nav?.junction){let e=n.nodes[1];this.route=this.make(t,!!e&&e!==t.nav?.junction)}else t.nav&&n.turn&&t.nav.distance-t.nav.cross.half-fe<30&&(t.status.lane!==Se(n)||e.indicator!==n.turn)&&(this.route=this.make(t,!0,!0))}}},we=class{active;since=0;pending=``;update(e,t){let n=t??lt(e);return this.pending!==n.key&&(this.pending=n.key,this.since=e.time),!t&&e.started&&this.active&&n.key!==this.active.key&&this.since+.14>e.time&&n.level===`normal`&&!this.active.controls.includes(`W`)&&!n.controls.includes(`S`)?this.active:(this.active=n,n)}},R=(e,t,n=[],r=`normal`,i)=>({key:e,text:t,controls:n,level:r,say:i??t}),z=(e,t,n=!1,r)=>R(e,t,[`S`],n?`danger`:`caution`,r),B=e=>Math.max(0,Math.round(e)),Te={W:`油門`,S:`煞車`,A:`左轉`,D:`右轉`,Q:`左方向燈`,E:`右方向燈`,Z:`看左側`,C:`看右側`,X:`看車後`,R:`換檔`,V:`切換視角`,L:`頭燈`,K:`雨刷`,Space:`緊急煞車`,F:`定格觀察`,1:`P 檔`,2:`R 檔`,3:`N 檔`,4:`D 檔`,O:`警示燈`,Shift:`輕踩`};function Ee(e){let t=e.car;if(t.gear===`P`)return R(`shiftDrive`,t.brake>.1?`踩住煞車，按 4 排入 D 檔。`:`P 檔不能前進。先踩住煞車，再按 4 排入 D 檔。`,[`S`,`4`],`normal`,`踩住煞車，排入 D 檔。`);if(t.gear===`N`)return t.kmh>.5?R(`neutralRoll`,`N 檔沒有動力，也沒有引擎煞車。用煞車控制車速，再按 4 排回 D 檔。`,[`S`,`4`],`caution`,`空檔滑行，用煞車控制，排回 D 檔。`):R(`neutral`,`N 檔踩油門只會空轉，車子不會前進。按 4 排入 D 檔。`,[`4`],`normal`,`現在是空檔，排入 D 檔。`)}var et=R(`hold`,`停穩了，保持煞車，觀察路口兩側。`,[`S`],`good`),tt=R(`go`,`確認左右安全後，輕踩油門，平穩直行。`,[`W`],`good`),nt=R(`both`,`停穩後，轉頭查看左、右兩側有沒有來車。`,[`Z`,`C`]),rt=(e,t)=>e>16||t&&e>9?R(`exit`,`保持低速，順著車道通過路口，留意出口。`):tt;function it(e,t,n,r,i=et){let a=e.car,o=a.kmh,s=e.sight.toStop,c=`距停止線 `+Math.max(0,s).toFixed(1)+` 公尺`,l=t?`紅燈`:`「停」標誌`;return o<.4&&s<=n?t?i:z(`marketWait`,`保持煞車，車身要先在線前完全停住。`):(s<=r||a.brake>.12&&s<r+3.5||s<=n)&&!(o<.4&&s>n)?z(t?`redStop`:`marketStop`,c+`，踩煞車，在停止線前停穩。`,o>8&&s<1.5+a.speed*.26+a.speed*a.speed/12,`現在煞車，線前停穩。`):s>n&&(o<3.6||s>24&&o<(t?19:13)&&e.time-a.lastGas<.4||o<7&&s>18)?R(`approach`+l,`前方有`+l+`，`+c+`。輕點油門，慢慢接近。`,[`W`],`caution`,`前方有`+l+`，慢慢接近。`):s<e.stopDistance+3&&o>25?z(`slowApproach`,c+`，開始減速，準備停穩。`):R(`coast`+l,`前方有`+l+`，`+c+`。鬆開油門，準備煞車。`,[],`caution`,`現在鬆開油門，準備煞車。`)}var at={pullSignal:[`從路邊起步，先打左方向燈。`,[`Q`],`caution`],pullLook:[`轉頭看左後方盲區，確認有沒有來車。`,[`Z`],`caution`],pullWait:[`後方有車正在接近。踩住煞車，讓它先過去。`,[`S`],`caution`],pullRecheck:[`來車過去了。再回頭看一次左後方，確認淨空。`,[`Z`],`caution`],pullGo:[`輕踩油門起步，同時向左打方向，駛入車道。`,[`W`,`A`],`caution`],"pull-out":[`繼續向左，讓車頭進入車道。`,[`A`],`caution`],"pull-glide":[`放開方向，讓車子斜斜滑進車道。`,[],`good`],"pull-back":[`快到車道中央了，向右回正。`,[`D`],`caution`],"pull-settle":[`放開方向盤，讓車身回正。`,[],`good`],pullCancel:[`已經進入車道，關閉方向燈。`,[`Q`],`normal`],pullCruise:[`保持在車道中央，平穩加速。`,[`W`],`good`],pullHold:[`保持車速，沿車道直行。`,[],`good`],narrowGo:[`前方有車臨停，佔住了車道。慢慢前進，注意對向來車。`,[`W`],`normal`],narrowCoast:[`鬆開油門，準備停在臨停車後方。`,[],`caution`],narrowSlow:[`車道被擋住了，先放慢速度。`,[`S`],`caution`],narrowStop:[`在臨停車後方停住，留一個車身左右的距離。`,[`S`],`caution`],narrowWait:[`障礙物在我們這一側，要讓對向車先過。踩住煞車等候。`,[`S`],`good`],narrowSignal:[`對向車過了。打左方向燈，準備繞過去。`,[`Q`],`caution`],narrowOut:[`確認對向淨空，輕踩油門，向左慢慢繞出。`,[`W`,`A`],`caution`],"narrow-out":[`繼續向左，和臨停車保持半公尺以上的間隔。`,[`A`],`caution`],"narrow-glide":[`放開方向，低速往前。`,[],`good`],"narrow-back":[`向右回正，和臨停車平行通過。`,[`D`],`caution`],"narrow-settle":[`放開方向盤，慢慢經過臨停車旁。`,[],`good`],narrowSignalBack:[`打右方向燈，準備回到原車道。`,[`E`],`caution`],narrowCreep:[`低速前進，等車尾通過臨停車再回車道。`,[`W`],`good`],narrowAlong:[`保持低速，等車尾通過臨停車。`,[],`good`],"narrowReturn-out":[`車尾過了。向右打方向，回到原車道。`,[`D`],`caution`],"narrowReturn-glide":[`放開方向，讓車子滑回車道。`,[],`good`],"narrowReturn-back":[`向左回正，車身對準車道。`,[`A`],`caution`],"narrowReturn-settle":[`放開方向盤，讓車身回正。`,[],`good`],narrowCancel:[`回到車道了，關閉方向燈。`,[`E`],`normal`],narrowCruise:[`保持在車道中央，繼續前進。`,[`W`],`good`],narrowHold:[`保持車速，沿車道直行。`,[],`good`],parkSignal:[`準備路邊停車。先打右方向燈，讓後方來車知道你要靠邊。`,[`E`],`normal`],parkGo:[`慢慢往前開，停在前車旁邊。`,[`W`],`normal`],parkCoast:[`鬆開油門慢慢滑行，車尾快和前車車尾對齊了。`,[],`good`],parkStop:[`現在踩煞車，停在前車旁。`,[`S`],`caution`],parkShift:[`停穩了。踩住煞車，按 2 排入 R 檔。`,[`S`,`2`],`caution`],parkLook:[`轉頭看後方，確認車後和右後方沒有人車。`,[`X`],`caution`],parkLock:[`車子停著，先把方向盤向右打到底。`,[`D`],`caution`],parkRelease:[`方向盤維持向右，輕點油門開始倒車，眼睛看後方。`,[`W`,`D`,`X`],`caution`],parkTurn:[`方向盤維持向右打到底，慢慢倒，車身會斜進車位。`,[`D`,`X`],`good`],parkStraight:[`車身斜約 20 度了。回正方向盤，直直往後倒。`,[`X`],`caution`],parkLeft:[`車尾快靠近路緣了。方向盤向左打到底，讓車頭收進來。`,[`A`,`X`],`caution`],parkBrake:[`車身打直了，踩煞車停住。`,[`S`],`caution`],parkP:[`踩住煞車，按 1 排入 P 檔，完成停車。`,[`S`,`1`],`caution`],garageGo:[`沿中興街慢慢往前，開過右邊停車場的中間車格。`,[`W`],`normal`],garageCoast:[`鬆開油門滑行，車尾超過車格約兩公尺就要停。`,[],`good`],garageStop:[`現在踩煞車停住。`,[`S`],`caution`],garageShift:[`停穩了。踩住煞車，按 2 排入 R 檔。`,[`S`,`2`],`caution`],garageLook:[`轉頭看後方，確認停車場裡沒有人。`,[`X`],`caution`],garageLock:[`車子停著，先把方向盤向右打到底。`,[`D`],`caution`],garageRelease:[`方向盤維持向右，輕點油門開始倒車。`,[`W`,`D`,`X`],`caution`],garageTurn:[`維持向右打到底慢慢倒，車尾會轉進車格。留意兩旁的車。`,[`D`,`X`],`good`],garageStraight:[`車身快和車格平行了，回正方向盤，直直倒進去。`,[`X`],`caution`],garageBrake:[`車尾到位了，踩煞車停住。`,[`S`],`caution`],garageP:[`踩住煞車，按 1 排入 P 檔，完成停車。`,[`S`,`1`],`caution`]};function ot(e,t=``){let n=at[e];return n&&R(e,n[0]+t,n[1],n[2],n[0])}function st(e){let t=e.trial,n=t.cue;e.started||(n=t.id===`parallel`&&e.car.indicator!==1?`parkSignal`:t.id===`parallel`?`parkGo`:`garageGo`);let r=t.remaining>.5&&t.phase===0?`（還有約 `+B(t.remaining)+` 公尺）`:``;return ot(n,/Go$|Coast$/.test(n)?r:``)}function ct(e,t){let n=e.trial,r=e.car,i=r.kmh,a=e.sight.toStop,o=e.time-r.lastGas>.38,s=(t,n,r=26,a=30)=>i<r||i<a&&!o&&e.started?R(t+`Gas`,n,[`W`],`normal`):R(t,n,[],`good`);return n.phase===0?s(`yellowCruise`,`前方路口現在是綠燈。保持約 30 公里，眼睛留意燈號變化。`):n.phase===1||n.phase===2&&n.clock<n.greenAt?e.sight.color===`yellow`&&a>0&&i>.4?z(`yellowStop`,`黃燈了，距離還夠。平順煞車，停在停止線前。`):it(e,!0,3.95,t,R(`yellowWait`,`停穩了。這次停得下來，就要停在線前等下一個綠燈。`,[`S`],`good`)):n.phase===2?i<1?R(`yellowGo`,`綠燈了，確認路口安全後起步。`,[`W`],`good`):s(`yellowGo`,`綠燈了，加速到約 30 公里，保持穩定。`):n.phase===3?s(`yellowKeep`,`保持約 30 公里。後面的車跟得很近，留意下一個路口的燈號。`,28,31):R(`yellowThrough`,`已經太接近停止線，不要急煞。保持車速，穩穩通過路口。`,[],`caution`)}function lt(t){let n=t.car,r=t.trial,i=t.sight,o=n.kmh,{road:s,heading:c,lateral:l,inJunction:d}=i.status,f=i.toStop,p=t.stopDistance,m=r?.id;if(t.result)return R(`done`,t.result.reason,[],t.result.passed?`good`:`caution`);if(m===`reverse`&&r){if(n.gear!==`R`)return R(`reverse`,n.gear===`P`?`踩住煞車，按 2 從 P 檔排入 R 檔，準備倒車。`:`先踩煞車停穩，按 2 切到 R 檔準備倒車。`,[`S`,`2`]);if(!r.done[1])return R(`rear`,t.settings.tapLook?`點一下後看，確認車格與障礙物。`:`長按後看，確認車格與障礙物。`,[`X`]);let e=u(I,n);return e.forward<=.95&&e.forward>=-.98?o>.25?z(`in`,`車頭也進白線了，現在踩煞車停穩。`):R(`held`,`保持煞車，確認車身都在白線內。`,[`S`],`good`):e.forward<-.98?z(`pastBay`,`已超過停車位置，請停穩後重新練習。`):o>5.5?z(`slowBack`,`輕踩煞車，倒車時要隨時能停下。`):n.hold?R(`beginBack`,`確認車後與兩側安全，輕點油門後放開，準備隨時煞車。`,[`W`,`X`]):R(`distanceBack`,`慢慢倒車，距車格中心約 `+B(e.forward)+` 公尺。持續看兩側和車後。`,[`X`],`normal`,`慢慢倒車，持續查看兩側和車後。`)}if(r?.isParking){let e=st(t);if(e)return e}if(n.gear===`R`)return R(`reverseFree`,`正在倒車。先確認周圍，隨時準備停車。`,[`X`,`S`],`caution`);let h=Math.max(0,n.speed-(i.lead?.speed??0)),g=t.time-n.lastGas>.38,_=2.02+.68*n.speed+n.speed*n.speed/(t.weather===`rain`?8.1:11.5);if(i.lead&&i.gap<Math.max(1.15,h*.72+h*h/12)&&n.speed>.36&&h>.3)return R(`emergency`,`前方距離不足！立即煞車，穩住方向。`,[`Space`],`danger`);let v=t.director?.active?.hint(t);if(v?.urgent)return v.hint;let y=Ee(t);if(y)return y;if(r&&(m===`pullout`||m===`narrow`)){let e=ot(t.started?r.cue:m===`narrow`?`narrowGo`:`pullSignal`);if(e)return e}if(r&&m===`yellow`){let e=ct(t,_);if(e)return e}if(r&&m===`noleft`&&!r.done[0])return n.indicator?R(`noleftCancel`,`這個路口禁止左轉。先關閉方向燈，保持直行。`,[n.indicator===-1?`Q`:`E`],`caution`):o>34?z(`noleftSpeed`,`放慢一點，看清前方路口的標誌。`):o<22||o<26&&!g&&t.started?R(`noleftStraightGas`,`前方路口有「禁止左轉」標誌。不要打燈，保持直行通過。`,[`W`]):R(`noleftStraight`,`前方路口有「禁止左轉」標誌。不要打燈，保持直行通過。`,[],`good`);if(r&&m===`noleft`&&r.stop>70&&n.indicator!==-1)return o<26||o<30&&!g?R(`noleftNextGas`,`直行到下一個路口再左轉，接近時提早打燈。`,[`W`]):R(`noleftNext`,`直行到下一個路口再左轉，接近時提早打燈。`,[],`good`);if(r&&m===`redright`&&r.clock<r.greenAt){if(n.indicator!==1&&r.zone===0)return R(`turnSignal`,`準備右轉，距路口 30 公尺前就要打右方向燈。`,[`E`],`normal`,`準備右轉，現在就打方向燈。`);let e=R(`redWait`,`紅燈不能右轉。保持煞車，在線前等綠燈。`,[`S`],`good`);return f<Math.max(16,p+5)?it(t,!0,3.95,_,e):o>24?z(`redSlow`,`前方紅燈，提早減速。`):o>16||g&&o>9?R(`redCoast`,`前方紅燈，鬆開油門慢慢接近。`,[],`caution`):R(`redApproach`,`前方紅燈，準備右轉。慢慢接近停止線。`,[`W`])}if(r&&m===`redright`&&!r.cleared&&r.done[0])return r.checked?z(`redWalker`,`綠燈了，但斑馬線上有行人。先停讓，等他走過去再轉。`,o>3):R(`blind`,`綠燈了。先看右後視鏡，再轉頭確認右側盲區。`,[`C`],`caution`);if(r&&m===`green`&&r.done[0])return r.clock<r.greenAt?R(`waitGreen`,`紅燈，保持停車。注意從左側走出來的行人。`,[`S`],`good`):r.cleared?n.lookLeft<r.clearedAt?R(`greenLookLeft`,`行人已經通過。現在看左側，留意仍在路口的車。`,[`Z`]):n.lookRight<r.clearedAt?R(`greenLookRight`,`再看右側，有沒有其他行人或機車？`,[`C`]):rt(o,g):z(`greenWalker`,`雖然已經綠燈，穿越道上還有人。保持停車，繼續停讓。`,o>.75,`綠燈了，還有人，繼續停讓。`);if(r&&m===`cutin`)return r.cleared?rt(o,g):r.triggered?o>10||!r.done[1]?z(`cutinBrake`,`右前方機車切進來了！穩住方向，先在原車道減速。`,r.gap<p+1,`機車切入，穩住方向，先減速。`):R(`cutinWait`,`左側也有車，保持方向，等機車往前拉開間隔。`,n.hold?[`S`]:[],`caution`):o>25?z(`cutinSpeed`,`放慢速度，給機車留出空間。`):o>16||g&&o>9?R(`cutinCoast`,`先鬆油門，觀察右側機車有沒有靠過來。`,[],`caution`):R(`cutinStart`,`低速沿外側車道直行，注意右前方機車。`,[`W`]);if(i.walker&&(!r||!r.cleared))return f>_+1.14&&o>4&&n.brake<.06?R(`sawWalker`,`行人要過街，鬆油門，準備在線前停車。`,[],`caution`):r?.secondWalker?z(`secondWalker`,`左邊還有一位行人，繼續停讓，等整條穿越道淨空。`,o>3&&f<p+1):o<.45?R(`letpass`,`保持停車，等行人走過穿越道，再看一次兩側。`,[`S`],`good`):z(`walker`,`前方有人過街！在停止線前停穩，讓行人先走。`,f<p+1.5);if(!r&&i.lead&&i.lead.speed<.4&&i.gap<_+2&&i.gap<f+1.6)return z(`queue`,`前車已停，請在後方停穩，留出間隔。`,i.gap<_*.65&&o>5);if(!r&&i.lead?.brake&&i.lead.role===`event`&&i.gap<38&&h>.35)return z(`sudden`,`前車突然減速，穩住方向，煞車留出間隔。`,i.gap<p+1.5);if(r?.id===`door`||t.traffic.opening){if(r?.cleared)return rt(o,g);if(r&&!r.triggered)return o>25?z(`doorSpeed`,`右前方有停靠車，放慢速度，留意車上的人。`):o>14||g&&o>7?R(`doorCoast`,`紅車煞車燈亮著，先收油，留意車門有沒有開。`,[],`caution`):R(`doorApproach`,`右前方紅車靠邊停了。低速接近，看車門和左後方。`,[`W`]);let e=u(n,r?.actor??t.traffic.opening);if(e.forward>0&&e.forward<42&&e.right>1&&e.right<4.65)return o<.45?R(`waitDoor`,`先等車門關好，確認沒有人走出來，再查看左側車流。`,[`S`],`good`):z(`openingDoor`,`右前方開車門！穩住方向，煞車停讓，別突然往左切。`,e.forward<p+4.7)}if(i.color===`red`&&f<Math.max(16,p+5)&&f>-1)return it(t,!0,3.95,_);if(!r&&i.color===`red`&&f<=-1&&f>-4.7&&!d)return z(`overLine`,`紅燈時車頭已越線。先停穩，留意行人，不要貿然倒車。`,o>4);if(!r&&i.remaining<34&&!i.nav)return z(`edge`,`前方是練習區邊界，減速停車。可從選單重新出發。`,i.remaining<p);if(t.weather===`night`&&!n.headlights)return R(`dark`,`夜間視線較暗，先開近光燈，讓別人也看見你。`,[`L`],`caution`);if(t.weather===`rain`&&(!n.headlights||!n.wipers)&&!(r?.isFollow&&r.triggered))return R(`rainReady`,`雨天視線較差，開啟頭燈和雨刷，拉大車距。`,[...n.headlights?[]:[`L`],...n.wipers?[]:[`K`]],`caution`);if(r?.isFollow)return r.triggered?o<.25?R(`safe`,`車身停穩了，維持車距，等前車動向明確。`,[`S`],`good`):z(`sudden`,`前車煞車了！穩住方向，漸進煞停，保留間隔。`,r.gap<p+1.5):t.started?o>=(m===`rain`?15:17)||g&&o>9?R(`stable`,`鬆開油門，維持間隔，留意前車動向。`,[],`caution`):R(`follow`,`跟車時看遠一點，別只盯著前車。`,[`W`]):R(`followStart`,`輕踩油門跟上前車，留意紅色煞車燈。`,[`W`]);if(i.lead?.brake&&i.gap<p+7&&h>1)return z(`slowLead`,`前車亮起煞車燈，收油減速，保持車距。`);if(!r?.isTurn&&l<.5&&!d)return z(`opposite`,`接近對向車道！先慢下來，確認安全再回到右側。`,!0);if(o>s.limit)return z(`speed`,`這裡限速 `+s.limit+` km/h，請鬆開油門、平順減速。`,o>s.limit+8);if(r?.isTurn){let t=r.direction===1,i=t?`右`:`左`,s=t?`E`:`Q`,c=t?`D`:`A`;if(n.indicator!==r.direction&&r.zone===0)return R(`turnSignal`,`準備`+i+`轉，距路口 30 公尺前就要打`+i+`方向燈。`,[s],m===`noleft`?`caution`:`normal`,`準備`+i+`轉，現在就打方向燈。`);if(!r.cleared)return o>24||r.stop<_+2&&o>2?z(`turnSlow`,`先減速，停在停止線前，讓`+(t?`右方機車`:`對向直行車`)+`通過。`,r.stop<p):t&&r.stop<24&&!r.checked?R(`blind`,`先看右後視鏡，再轉頭確認右側盲區。`,[`C`],`caution`):r.stop<7&&o<2?R(`turnWait`,`先等`+(t?`右側機車`:`對向直行車`)+`通過，留意穿越道。`,[`S`],`caution`):o>16||g&&o>9?R(`turnEase`,`鬆開油門，看`+(t?`右後視鏡和側方機車。`:`路口對向來車的動向。`),[]):R(`turnStart`,`沿`+(t?`外`:`內`)+`側車道慢慢前進，留意`+(t?`右後方機車。`:`對向直行車。`),[`W`]);if(t&&!r.checked&&r.stop<24)return R(`blindTwo`,`右轉前，再看一次右側的機車與行人。`,[`C`],`caution`);if(t&&r.zone===0&&r.along<22&&r.along>15&&r.clock-n.lookRight>3.5)return R(`lookAgain`,`轉彎前再確認一次右側，留意跟上來的機車。`,[`C`],`caution`);let l=Math.abs(a(n.yaw,r.info.start.yaw));if(l>.68&&l>e/2-Math.max(.095,ge(n,r.direction,r.inputLag)))return R(`straighten`,`放開轉向鍵，順著車道回正，確認方向燈關閉。`,o<15?[`W`]:[],`good`);let u=r.cross.lanes===1&&!t;return(u?o>14&&r.zone===0&&r.steeringCue<0:o>21&&r.zone===0)?z(`turnSpeed`,`轉彎前再放慢，確認行人穿越道。`):r.steeringCue<0&&!r.due&&r.zone===0&&l<.012?o>(t?8.65:u?6:10)||g&&o>(t?7.45:u?5:7.85)?R(`turnGlide`,t?`鬆油門向前滑行，觀察右方穿越道。`:`鬆開油門，直行到路口中心再左轉。`):R(`turnApproach`,t?`確認安全，低速直行到路口再右轉。`:`等對向淨空，慢慢前進到路口中心附近。`,[`W`],`good`):o<2.4?R(`turnFromStop`,`再次確認出口安全，輕點油門，同時慢慢`+i+`轉。`,[`W`,c]):R(`steerNow`,`看向出口，低速`+i+`轉，進入順向車道。`,[c],`normal`,`現在慢慢`+i+`轉，注意出口。`)}if(r&&m===`merge`){let e=a(n.yaw,r.info.start.yaw);if(r.zone===0)return n.indicator===-1?r.triggered?r.checked?r.cleared?n.lookLeft<r.clearedAt&&e>-.05&&Math.abs(n.steerInput)<.1?R(`doubleCheck`,`讓車通過後，再轉頭確認左側空檔。`,[`Z`]):e<-.012||n.steerInput<-.25?R(`glide`,`放開轉向鍵，讓車身慢慢進入內側車道。`,[]):o<r.mergeSpeed?R(`approachWork`,`左側車通過了。保持方向燈，慢慢直行，準備換道。`,[`W`]):R(`change`,`再看一次空檔。鬆油門，輕點左轉鍵。`,[`A`]):R(`letBy`,`左後方有來車！讓它先過，暫時不要換道。`,[`S`],`caution`):R(`checkLeft`,`轉頭看左側盲區，確認有沒有並行車。`,[`Z`]):R(`mergeStart`,`慢慢前進，先觀察左後視鏡。`,[`W`]):R(`signalLeft`,`前方外側車道施工。提前打左方向燈。`,[`Q`]);let t=1.81-Math.sin(e)*(Math.max(.36,r.inputLag-.17)*n.speed+.45)+Math.max(0,-e-.247)*3.92;return r.lateral>3.75&&r.clock-n.lookLeft>5.3&&e>-.23?R(`checkLane`,`再看一眼左側盲區，確認沒有車跟上來。`,[`Z`]):o<2.8||o<5.4&&r.lateral>2.8&&e>-.2?R(`adjustSpeed`,`輕點油門，保持低速，準備讓車身回正。`,[`W`]):r.lateral>t&&e<-.1?R(`glide`,`放開轉向鍵，讓車身慢慢進入內側車道。`,[]):e<-.089&&(n.steerInput<.04||e+ge(n,1,r.inputLag)<-.022)?R(`settle`,`輕點右轉鍵，車頭對準車道就回正。`,[`D`]):n.steerInput>.15||n.steering>.09?R(`releaseSteer`,`放開轉向鍵，穩住方向。`,[],`good`):e>.11||r.lateral>2.44?R(`inside`,`車身還偏右，保持低速，輕點一下左轉鍵。`,[`A`],`caution`):r.lateral<1.14?R(`nearLine`,`靠近雙黃線了，向右微調，讓車身回到車道中央。`,[`D`],`caution`):n.indicator?R(`finishChange`,`車身回正後，關閉方向燈。`,[`Q`]):o>29?z(`workSpeed`,`施工區請再放慢，留意路旁施工錐。`):o>18||g&&o>11?R(`workCoast`,`鬆開油門，在內側車道平順滑行。`):R(`passWork`,`保持內側車道，低速駛過施工區。`,[`W`],`good`)}if(r&&(r.isWalk||m===`market`))return r.isWalk&&r.done[1]&&r.cleared?rt(o,g):m===`market`&&r.done[0]?r.done[1]?r.cleared?rt(o,g):R(`crossTraffic`,`有車從左邊過來，保持停車，等它通過。`,[`S`],`caution`):n.lookLeft>=r.startAt?R(`remainingRight`,`再轉頭往右看，確認右側也安全。`,[`C`]):n.lookRight>=r.startAt?R(`remainingLeft`,`再轉頭往左看，確認左側也安全。`,[`Z`]):nt:r.stop<Math.max(21,p+3)?it(t,!1,5,_):o>27||m===`bus`&&o>24?z(`dangerSlow`,m===`bus`?`公車擋住視線，提早減速，隨時準備停車。`:`視線可能被遮擋，降低車速，留意兩側。`):o>(m===`bus`?16:18)||g&&o>9?R(`watchEdge`,m===`bus`?`公車擋住視線，先鬆油門，注意車頭前方的人影。`:`現在鬆油門，預備煞車，視線掃過路口兩側。`,[],`caution`):m===`night`?R(`nightDrive`,`放慢速度，左右掃視穿越道，留意暗處的人影。`,[`W`]):R(`driveToStop`,m===`bus`?`低速接近公車，注意從車前走出來的人。`:`慢慢接近路口，尋找停車標誌及行人。`,[`W`]);let b=t.journey?.route;if(!r&&i.lead&&i.gap<Math.max(n.speed*(t.weather===`rain`?3:2),4.5)&&h>0)return z(`lessGap`,`車距有點近，鬆開油門，預留反應時間。`);if(t.traffic.hazard===`機車切入`&&t.time-t.traffic.lastHazard<3&&o>2)return z(`cutIn`,`右側機車靠過來了，先減速讓出空間。`);if(i.color===`yellow`&&f>0&&f<Math.max(45,p+10))return f>n.speed*n.speed/9+.35*n.speed?z(`yellow`,`黃燈了，能安全停下就停在線前。`):R(`yellowClose`,`別搶快或突然急煞，留意路口狀況。`,[],`caution`);if(!t.started&&!n.indicator&&(!b||!b.turn))return R(`start`,m===`light`?`起步前看後視鏡。前方紅燈，慢慢接近停止線。`:`看後視鏡，確認安全後輕踩油門起步。`,[`W`]);if(b?.turn&&!d&&i.nav&&i.nav.stop>21&&i.nav.stop<111&&i.gap>Math.max(5,n.speed*1.55)){let e=b.turn===1,r=e?`右`:`左`,a=e?`E`:`Q`,s=i.status.lane!==Se(b);if(n.indicator!==b.turn){let t=s?`下個路口`+r+`轉。先打`+r+`方向燈，找安全空檔換到`+(e?`外`:`內`)+`側。`:`下個路口要`+r+`轉，提前打`+r+`方向燈，留意號誌。`;return R(`routeSignal`+r,t,[a])}if(s)return(e?i.nearRight:i.nearLeft)?z(`routeWait`+r,r+`側有車！保持原車道，不要勉強換道。`):t.time-(e?n.lookRight:n.lookLeft)>5?R(`routeCheck`+r,`先看後視鏡，轉頭確認`+r+`側盲區。`,[e?`C`:`Z`]):o<3.5?R(`routeRestart`,`燈號與前方都安全時，輕點油門，先沿原車道前進。`,[`W`]):R(`routeLane`+r,`確認安全才換到`+(e?`外`:`內`)+`側。錯過就繼續直行，會重算路線。`,[e?`D`:`A`])}if(i.color===`red`&&f>0&&f<67)return it(t,!0,3.95,_);if(t.stopRequired&&f>-.15&&f<Math.max(27,p+4))return it(t,!1,5,_);if(i.conflict&&f<12&&f>-12){let e=u(n,i.conflict).right<0?`左`:`右`,t=f<0&&o>5;return z(`waitCross`+e,t?`路口還有橫向車流！減速停讓。`:e+`方有來車，先停讓，等路口淨空。`,t)}if(i.color===`stop`&&!t.stopRequired&&f>-.5&&f<7){let{left:e,right:r}=t.observed;if(e&&r&&!n.indicator)return tt;if(!e&&!r)return nt;if(!e||!r)return e?R(`alsoRight`,`再往右看一次，確認沒有來車。`,[`C`]):R(`alsoLeft`,`再往左看一次，確認沒有來車。`,[`Z`])}if(i.oncoming&&n.indicator===-1&&f<Math.max(9,_+2))return z(`waitOpposite`,`對向直行車正在接近！先停讓，確認對向淨空，再看出口有沒有行人。`,o>9&&f<p);if(n.indicator===1&&i.nearRight&&f<Math.max(8,_+2)&&!d)return z(`waitRight`,`右側還有直行車，先減速停讓，轉頭確認右側盲區再轉。`,o>9&&f<p);if(n.indicator&&(n.indicator===1?i.nearRight:i.nearLeft))return R(`side`,`旁邊有車！先保持車道，等它通過再轉向。`,[n.indicator===1?`C`:`Z`],`caution`);if(b?.rerouted&&!d&&!b.turn&&i.toStop>0&&i.toStop<32)return R(`routeSkip`,`路線已調整。留在原車道，依號誌直行，不用急著轉彎。`,[],`caution`);if(n.indicator){let e=n.indicator===1;return t.time-(e?n.lookRight:n.lookLeft)>5&&!d?R(`check`,`確認後視鏡，再轉頭查看`+(e?`右`:`左`)+`側盲區。`,[e?`C`:`Z`]):o<1.25?R(`restartWithSignal`,`先看號誌、行人和直行車。確認都安全後，再輕點油門。`,[`W`]):o>21&&f<25&&f>-9?z(`turnSpeed`,`轉彎前放慢，先讓直行車和行人通過。`):d||f<19&&f>-12||b?.turn===n.indicator?R(`turnCare`,e?`右轉時慢慢轉，留意右側機車與過街行人。`:`左轉先禮讓對向直行車，再看出口和穿越道。`,[],`caution`):R(`indicated`,`確認空檔再變換車道，完成後記得關閉方向燈。`,[])}if(i.toStop<25&&i.toStop>-7&&o>28)return z(`watch`,`接近路口，放慢速度，看看兩邊和穿越道。`);if(v)return v.hint;if(o<1)return R(`restart`,`確認號誌與周圍都安全，再輕踩油門。`,[`W`]);if(!d&&Math.abs(a(n.yaw,c))<.42&&Math.abs(t.centerDeviation)>.78)return R(`lane`,`視線看向車道遠處，輕微修正方向，保持車身置中。`,[t.centerDeviation>0?`A`:`D`]);if(d||f<16&&f>-12)return R(`green`,`確認行人與橫向來車，保持低速通過路口。`);let x=[`視線看遠，留意路邊機車和突然走出的行人。`,`偶爾掃一眼後視鏡，掌握後方車輛的位置。`,`穩住方向，輕放油門，感受車子滑行的距離。`,`想看車身周圍的空間，可以先定格再切換俯視。`,`提前看下個路口，讓自己有時間反應。`],S=Math.floor(t.time/7)%x.length;return R(`general`+S,x[S],S===3?[`F`,`V`]:[])}var ut={sedan:`轎車`,compact:`小客車`,scooter:`機車`,bus:`公車`,person:`行人`,cone:`施工錐`,sign:`掉落招牌`};function dt(e,t,n,r,i,a){return{id:e,kind:t,paint:i,...n,...p[t],speed:r,cruise:r,dist:0,brake:!1,role:a,dir:1,stopId:``,stopped:0,idle:0,start:n,end:0,delay:0,targetSpeed:r,paused:!1}}function ft(e,t){let n=e.speed*t;e.dist+=n,e.x+=Math.sin(e.yaw)*n,e.z-=Math.cos(e.yaw)*n}function pt(e,t,r,i){let a=2.03,s=n(r/a,0,1);e.dist+=e.speed*i,Object.assign(e,l(e.start,o(s)*t,e.dist)),e.yaw=e.start.yaw+Math.atan2(6*s*(1-s)*t/a,Math.max(.01,e.speed))}var mt=se.map((e,t)=>dt(-t-1,e.kind,e,0,e.paint,`parked`)),ht=1.28;function gt(e){let t={...l(e,-e.width/2+.045,.944),yaw:e.yaw+(e.door??0)};return{...l(t,0,-.64),yaw:t.yaw,length:ht,width:.132}}function _t(e,t,n=.2){let r=u(e,t);if(r.forward<=0)return 1/0;let i=Math.abs(Math.cos(e.yaw-t.yaw)),a=Math.abs(Math.sin(e.yaw-t.yaw)),o=t.width*i/2+t.length*a/2;return Math.abs(r.right)>e.width/2+o+n?1/0:r.forward-e.length/2-t.length*i/2-t.width*a/2}var vt=class{agents=[];visible=[];near=[];nextId=0;rng;density;special;ambientTime=0;calm=!1;lastHazard=-40;hazard=``;eventCount=0;opening;waiting;prepared=``;seed;constructor(e,t,n,r=816){if(this.density=t.density,this.special=n,this.seed=r,this.rng=c(r),this.populate(e,t.area),!n&&t.surprises){let{road:t,dir:n}=P(e);this.prepareCrossing(ee(e,t,n))}this.collect(e)}add(e,t,n=0,r=0,i=`event`){let a=dt(++this.nextId,e,t,n,r,i);return this.agents.push(a),a}background(e,t,n,r,i,a,o){let s=O(e,n,t,i),c=this.add(r,s,a,o,`background`);return c.road=e,c.dir=t,c}populate(t,n){let r=this.rng;if(!this.special&&n===0){let e=v[1];this.background(e,1,25,`sedan`,S(e,1),6.4,0),this.background(e,1,28.8,`scooter`,6.93,7.2,1),this.background(e,1,-6,`compact`,S(e),7.8,5),this.background(e,-1,19.5,`compact`,S(e),7.3,1),this.background(e,-1,9,`bus`,S(e,1),6.4,0),this.background(e,-1,-11,`sedan`,S(e),7.8,0),this.background(e,1,61,`compact`,S(e),5.9,2),this.background(e,1,51,`scooter`,6.98,7.6,2),this.background(e,-1,60,`sedan`,S(e,1),7.3,4)}else if(!this.special){let e=v.find(e=>Math.abs(j(t,e))<e.half),r=A(t,e);n===1?(this.background(e,-1,r-38,`bus`,S(e,1),6.2,0),this.background(e,-1,r-22,`scooter`,2.18,6.58,4),this.density!==`light`&&this.background(e,1,r-54,`sedan`,S(e),7.78,3),this.background(e,1,r-28,`scooter`,6.92,3.5,3)):n===2?(this.background(e,-1,r+29,`compact`,S(e),4.9,1),this.density!==`light`&&this.background(e,1,r-11,`scooter`,2.99,3.85,2)):(this.background(e,-1,r-26,`sedan`,S(e),6.8,2),this.background(e,1,r-28,`scooter`,6.58,6.37,3),this.density!==`light`&&this.background(e,1,r-39,`compact`,S(e,1),5.2,5))}let i=this.density===`light`?1.9:this.density===`busy`?.68:1;for(let e of v)for(let a of[-1,1])for(let o=e.min+15+r()*36;o<e.max-9;o+=(53+r()*68)*i){let i=r()<.25?`scooter`:r()<.45?`sedan`:`compact`,c=r()<.45?e.lanes-1:0,l=i===`scooter`?e.lanes===2?6.98:2.58:S(e,c),u=O(e,o,a,l);this.special||s(u,t)<(n===0?60:35)||y.some(e=>Math.abs(e.x-u.x)<15&&Math.abs(e.z-u.z)<15)||this.agents.some(e=>s(u,e)<10)||this.background(e,a,o,i,l,e.limit/3.6*(.6+.32*r()),Math.floor(r()*6))}for(let[e,t,n,r]of[[-1,15.6,-1,1],[-1,22.8,1,6],[1,18,1,2],[1,30.7,-1,7],[1,31.88,-1,0],[-1,-22,1,5]]){let i=v[1],a=this.add(`person`,O(i,t,n,(i.half+2.38)*e*n),1+r*.033,r,`strolling`);a.end=t<0?116:108,a.dist=t<0?9:n===1?a.end-t+14:t-14}for(let e of v){let t=v.filter(t=>t.axis!==e.axis);for(let n=0;n<t.length-1;n++){let i=t[n].at+t[n].half+5,a=t[n+1].at-t[n+1].half-5;for(let t of[-1,1])for(let n=0;n<2;n++){let n=r()<.5?1:-1,o=O(e,n*(e.axis===`z`?1:-1)>0?a:i,n,(e.half+1.85)*t*n),s=this.add(`person`,o,.83+.58*r(),Math.floor(r()*8),`strolling`);s.end=a-i,s.dist=s.end*r(),Object.assign(s,l(s.start,0,s.dist))}}}let a=v.find(e=>e.id===`zhongmei`);for(let[t,n,r,i]of[[1,230.23,0,1],[1,235,0,3],[1,242,1,6],[1,259,-1,0],[1,271,0,1],[1,278,1,7],[-1,230,0,4],[-1,238,1,5],[-1,239,1,7],[-1,251,0,3],[-1,254,0,1],[-1,279,-1,6]]){let o=r?.515:.989,s=O(a,n,1,(a.half+o)*t);s.yaw=r?r*e/2:e/2+t*e/2-.22;let c=this.add(`person`,s,r?.85+i*.039:0,i,`strolling`);c.paused=!r,c.bag=i%3!=0,c.end=82,c.dist=r===1?n-206:288-n}for(let[e,t,n,r]of[[1,-210,1,5],[1,-212,1,0],[1,-218,-1,1],[1,-235,1,6],[-1,-220,-1,2],[-1,-237,1,4]]){let i=this.add(`person`,O(v[1],t,n,(v[1].half+2.06)*e*n),1+r*.036,r,`strolling`);i.end=176,i.dist=n===1?-t-177:353+t}}collect(e){let t=[],n=[];for(let r of[this.agents,mt])for(let i of r){let r=(i.x-e.x)**2+(i.z-e.z)**2,a=this.opening?.id===i.id?this.opening:i;r<190**2&&n.push(a),r<5776&&t.push(a)}this.near=t,this.visible=n}standAtCurb(t,n,r,i){let a=l(n,r*(t.half+.68),0),o=this.add(`person`,{...a,yaw:n.yaw-r*e/2},0,i,`strolling`);return o.end=t.half*2+1.44,o.paused=!0,o}cross(e,t){return e.speed=e.cruise=t,e.paused=!1,e.role=`pedestrian`,e}prepareCrossing(e){if(!e)return;let t=e.road.id+e.junction.id+e.direction;if(this.prepared===t||(this.prepared=t,this.waiting&&(this.waiting.visitor=!0),this.waiting=void 0,e.crossing<18))return;let n=O(e.road,e.cross.at,e.direction,0),r={...l(n,0,-e.cross.half-E),yaw:n.yaw},i=(this.seed+this.eventCount)%2?1:-1;this.waiting=this.standAtCurb(e.road,r,i,1+(this.seed+this.eventCount)%7)}flow(e,t,r,i){let a=e.road,o=ee(e,a,e.dir),c=a.limit/3.6*.92,l=this.calm?0:Math.min(c,e.cruise),d=1/0;if(o){e.stopId&&e.stopId!==o.junction.id&&(e.stopId=``,e.stopped=0);let n=i(o.junction,a),c=o.stop-e.length/2,l=n===`red`||n===`yellow`&&c>e.speed*e.speed/8;if(n===`stop`&&(c<1.5&&c>=-.2&&e.speed<.2&&(e.stopped+=r,e.stopped>1.4&&(e.stopId=o.junction.id)),!(l=e.stopId!==o.junction.id)&&c<2)){let n=u(t,o.junction);Math.abs(Math.sin(t.yaw-e.yaw))>.76&&Math.abs(n.right)<o.cross.half&&n.forward>-a.half-2&&n.forward<a.half+8.4&&t.speed>.12&&(l=!0);for(let t of this.visible)!t.road||t.road.axis===a.axis||t===e||s(t,o.junction)>14||(s(t,o.junction)<o.road.half+3||t.id<e.id&&t.speed>.3)&&(l=!0)}c>-.15&&l&&(d=c-.55)}let f=(t,n,r)=>{if(Math.abs(t.x-e.x)>35||Math.abs(t.z-e.z)>35)return;let i=_t(e,t,r?.8:.06);if(i===1/0)return;if(i<0){u(e,t).forward>.75&&(d=-1);return}let a=Math.cos(e.yaw-t.yaw);if(a<-.65&&i>9)return;let o=a>.85&&!r,s=o?1.65+Math.min(e.speed,Math.max(0,n))*1.25:2.25;o&&n>.15?l=Math.min(l,Math.max(0,n+(i-s)*.55)):i<28&&(o||r||i<10)&&(d=Math.min(d,i-s))};f(t,t.speed,!1),this.opening&&f(gt(this.opening),0,!0);for(let t of this.visible)t!==e&&t.role!==`strolling`&&t.role!==`parked`&&f(t,t.speed,t.kind===`person`);if(Number.isFinite(d)&&(l=Math.min(l,Math.sqrt(6.2*Math.max(0,d)))),e.targetSpeed=l,e.brake=l<e.speed-.05||l<.1,e.speed=n(l,e.speed-6.2*r,e.speed+2.2*r),d<.06&&l<.01&&(e.speed=0),e.idle=e.speed<.05?e.idle+r:0,ft(e,r),oe(e,a,e.dir)<3){if(s(e,t)>85){let n=O(a,a.axis===`z`?e.dir===1?a.max:a.min:e.dir===1?a.min:a.max,e.dir,j(e,a)*e.dir);s(n,t)>72&&!this.agents.some(t=>t!==e&&s(t,n)<10)&&(Object.assign(e,n),e.stopId=``,e.stopped=0)}else e.speed=0,e.brake=!0}}surprises(e,t,n,r,i,a){if(this.special||!a)return;let o=ee(e,t,n);if(Math.abs(Math.sin((o?.heading??0)-e.yaw))<.45&&this.prepareCrossing(o),e.distance<8||e.speed<1.2||r-this.lastHazard<12||this.opening||this.agents.some(e=>e.role===`pedestrian`||e.role===`event`))return;let c=o?o.crossing-e.length/2:1/0,d=r-this.lastHazard>21,f=(this.eventCount+this.seed)%3;if(this.waiting&&o&&c>17&&c<Math.max(29,e.speed*3.45+7)&&(f===0||d)){let e=i(o.junction,t),r={...O(t,o.cross.at,n,0)};if(Object.assign(r,l(r,0,-o.cross.half-E)),s(this.waiting,r)>t.half+2||e===`yellow`||this.visible.some(e=>e.kind!==`person`&&e.role!==`parked`&&s(e,r)<10))return;this.cross(this.waiting,1.34+this.rng()*.54),this.waiting=void 0,this.hazard=`行人穿越`}else if(c>53&&f!==0){let r=this.near.find(t=>{if(t.role!==`parked`||t.kind!==`compact`||Math.abs(Math.sin(t.yaw-e.yaw))>.19||Math.cos(t.yaw-e.yaw)<0)return!1;let n=u(e,t);return n.forward>Math.max(17,e.speed*2.4)&&n.forward<Math.max(27,e.speed*2.4+7)&&n.right>2.28&&n.right<3.49}),i=this.near.find(r=>r.kind!==`person`&&r.role===`background`&&r.road===t&&r.dir===n&&_t(e,r)>14&&_t(e,r)<32&&r.speed>4);if(r&&!this.near.some(e=>e.role!==`parked`&&s(e,r)<13))this.opening={...r,brake:!0,door:0,role:`event`},this.hazard=`路邊開門`;else if(i&&f===1)i.role=`event`,i.delay=0,i.dist=0,this.hazard=`前車急煞`;else if(t.lanes===2&&j(e,t)*n>4.35&&j(e,t)*n<6.35){let r=this.near.find(r=>{if(r.role!==`background`||r.kind!==`scooter`||r.road!==t||r.dir!==n||r.speed<1.5||r.speed>e.speed+.4)return!1;let i=u(e,r);return j(r,t)*n>6.45&&i.right>.72&&i.forward>Math.max(13,e.speed*1.93)&&i.forward<35});if(!r||this.near.some(e=>e!==r&&e.role!==`parked`&&s(r,e)<10))return;r.role=`event`,r.delay=0,r.dist=0,r.start={x:r.x,z:r.z,yaw:r.yaw},this.hazard=`機車切入`}else return}else return;this.eventCount++,this.lastHazard=r}step(t,r,i){if(this.ambientTime+=t,this.opening){let e=this.opening,n=e.delay+=t;e.door=1.12*o((n-.53)/.73)*(1-o((n-4.6)/.76)),n>5.48&&(this.opening=void 0)}for(let a of this.agents)if(!a.paused){if(a.role===`strolling`)ft(a,t),a.dist>=a.end&&(a.yaw+=e,a.dist=0);else if(a.role===`pedestrian`)ft(a,t),a.dist>=a.end&&(a.speed=0,this.special||(a.role=`strolling`,a.visitor=!0,a.yaw+=e/2,a.dist=0,a.end=19,a.speed=1.13));else if(a.role===`background`)Math.abs(a.x-r.x)<185&&Math.abs(a.z-r.z)<185&&this.flow(a,r,t,i);else if(!this.special&&a.role===`event`){if(a.delay+=t,this.hazard===`機車切入`){let e=j(a.start,a.road)*a.dir,r=S(a.road,1)-e;a.speed=n(5.8,a.speed-1.87*t,a.speed+1.1*t),a.brake=!1,pt(a,r,a.delay,t),a.delay>2.04&&(a.role=`background`,a.cruise=7.2)}else a.speed=Math.max(0,a.speed-6.9*t),a.brake=!0,ft(a,t),a.delay>3.5&&(a.role=`background`)}}this.special||(this.agents=this.agents.filter(e=>!e.visitor||s(e,r)<86)),this.collect(r)}},V={gas:0,brake:0,steer:0},yt=(e,t)=>e.gas===t.gas&&e.brake===t.brake&&e.steer===t.steer,bt=class{log=[];key=``;since=0;lag=.55;measured=!1;set(e,t,n){if(t===this.key)return;this.key=t,this.since=e;let r=this.log.at(-1);r&&yt(r.input,n)||(this.log.push({t:e,input:n}),this.log.length>32&&this.log.shift())}react(e,t=this.since){this.lag=n(e-t,.12,1.6),this.measured=!0}upcoming(e){let t=[],n=V,r=e;for(let i of this.log){let a=i.t+this.lag;a<=e?n=i.input:(t.push([n,a-r]),n=i.input,r=a)}return t.push([n,e+this.lag-r]),t}};function xt(e,t,n,r=1/45){let i=Object.assign(new he(e.position),e),a=0,o=1/0;for(let e=0;e<t.length;e++){let[s,c]=t[e],u=a+c,d=e===t.length-1;for(;a<u-1e-6;){i.step({...le(),...s},r,0,`sun`),a+=r;for(let[e,t]of[[-1,-1],[1,-1],[-1,1],[1,1]])o=Math.min(o,ie(l(i,e*i.width/2,t*i.length/2)));if(i.hitCurb)return{car:i,t:a,room:o,curb:!0};if(d&&n?.(i))return{car:i,t:a,room:o,curb:!1}}}return{car:i,t:a,room:o,curb:!1}}var St=(e,t,n)=>a(e.yaw,t)*n,Ct=class{phase=`out`;side;target;angle;heading;lateral;constructor(e,t,n,r,i){this.side=e,this.target=t,this.angle=n,this.heading=r,this.lateral=i}arrives(e,t,n){let r=xt(e,[...t.upcoming(n),[{...V,steer:-this.side},4]],e=>St(e,this.heading,this.side)<=0);return(this.lateral(r.car)-this.target)*this.side>=-.04}update(e,t,n){let r=(r,i)=>xt(e,[...t.upcoming(n),[r,i]]).car;return this.phase===`out`?this.arrives(e,t,n)?this.phase=`back`:St(r(V,1.1),this.heading,this.side)>=this.angle&&(this.phase=`glide`):this.phase===`glide`?this.arrives(e,t,n)&&(this.phase=`back`):this.phase===`back`?St(r(V,1.1),this.heading,this.side)<=.006&&(this.phase=`settle`):this.phase===`settle`&&Math.abs(e.steering)<.02&&Math.abs(St(e,this.heading,this.side))<.03&&(this.phase=`done`),this.phase}get steer(){return this.phase===`out`?this.side:this.phase===`back`?-this.side:0}},H=(e,t,n)=>({passed:!1,title:e,reason:t,practice:n}),wt=e=>({passed:!0,title:`練習完成`,reason:e}),Tt={x:8.35,z:-264,yaw:0},Et={x:F.x,z:F.z,yaw:F.yaw,width:F.width,length:F.length},en=(e,t)=>{let n=t*e.speed;e.dist+=n,e.x+=Math.sin(e.yaw)*n,e.z-=Math.cos(e.yaw)*n},tn=class{info;road;cross;target;first;second;actor;secondWalker;waiting;waitingSecond;passing;obstacle;follower;bay;done=[!1,!1,!1];travelled=0;clock=0;stopTime=0;waited=0;startAt=-1;triggered=!1;checked=!1;cleared=!1;earlySignal=!1;didBrake=!1;brakeAt=-1;reactedAt=-1;maxSpeed=0;gap=1/0;lateral=0;along=0;zone=0;stop=0;crossTime=0;greenAt=1/0;clearedAt=-1;steeringCue=-1;due=!1;inputLag=.42;mergeSpeed=8;cues=new bt;cue=``;phase=0;shift;mayCross=!1;ready=!1;yellowAt=1/0;yellowB=1/0;entrySpeed=0;backFrom=-1;remaining=0;timed=-1;speeds=[];checkedTwice=!1;responded=!1;constructor(t,n){this.info=t,this.road=P(t.start).road,t.target&&(this.target=b(t.target),this.cross=this.road.axis===`z`?this.target.south:this.target.east),this.position(t.start);let r=(e,n)=>({...l(t.start,e,n),yaw:t.start.yaw});if(this.isWalk||this.id===`green`){let e=this.targetPose,t={...l(e,0,-this.cross.half-E),yaw:e.yaw};this.waiting=n.standAtCurb(this.road,t,this.id===`green`?-1:1,this.id===`bus`||this.id===`green`?5:2),this.id===`night`&&(this.waitingSecond=n.standAtCurb(this.road,{...l(t,0,-.91),yaw:e.yaw},-1,4))}switch(t.id){case`braking`:case`rain`:this.actor=n.add(`sedan`,r(0,t.id===`rain`?26:21),0,t.id===`rain`?0:3),this.actor.brake=!0;break;case`bus`:{let e=n.add(`bus`,r(2.92,this.along-this.cross.half-12),0,0);e.brake=!0;break}case`merge`:for(let e=0;e<8;e++){let t=e<4?e*3:12+(e-4)*4;n.add(`cone`,r(1.65-Math.min(e,4)*.86,70+t))}this.actor=n.add(`compact`,r(-3.47,-21),0,2);break;case`door`:this.actor=n.add(`sedan`,r(2.64,43),0,4),this.actor.door=0,this.actor.brake=!0,this.passing=n.add(`compact`,r(-3.47,-29),0,3),this.gap=43-2*fe;break;case`cutin`:this.actor=n.add(`scooter`,r(1.51,14),0,2),this.passing=n.add(`sedan`,r(-3.47,-19),0,3),this.gap=14-fe-this.actor.length/2;break;case`right`:this.actor=n.add(`scooter`,r(1.64,-24),0,4);break;case`left`:this.actor=n.add(`compact`,{...r(-3.84,this.along+62),yaw:e},0,1);break;case`market`:this.actor=n.add(`compact`,{...l(this.targetPose,-36,-S(this.cross)),yaw:k(this.cross,-1)},0,4);break;case`light`:{let t=n.add(`compact`,{...O(this.cross,this.target.x-36,1),yaw:e/2},6.2,1);t.delay=0,this.actor=t;break}case`pullout`:this.passing=n.add(`compact`,r(-2.9,-420),0,2);break;case`redright`:{let r={x:this.target.x,z:this.target.z,yaw:t.start.yaw+e/2};this.waiting=n.standAtCurb(this.cross,{...l(r,0,this.road.half+E),yaw:r.yaw},1,3),this.passing=n.add(`sedan`,O(this.cross,A(this.target,this.cross)-46*M(this.cross,this.exitDir),this.exitDir),0,4);break}case`noleft`:this.first=ee(t.start,this.road,P(t.start).dir).junction,this.actor=n.add(`compact`,{...r(-3.84,this.along+150),yaw:t.start.yaw+e},0,1);break;case`yellow`:{this.first=this.target;let e=l(this.targetPose,0,this.cross.half+1);this.second=ee(e,this.road,P(t.start).dir).junction,this.follower=n.add(`sedan`,r(0,-26),0,5);break}case`narrow`:this.obstacle=n.add(`compact`,r(.81,50.5),0,0),this.obstacle.hazard=!0,this.actor=n.add(`sedan`,{...r(-4.08,152),yaw:t.start.yaw+e},0,4);break;case`parallel`:this.obstacle=n.add(`sedan`,Tt,0,1,`parked`),this.bay={...I};break;case`garage`:this.bay={...Et}}}get targetPose(){return{x:this.target?.x??I.x,z:this.target?.z??I.z,yaw:this.info.start.yaw}}get id(){return this.info.id}get isTurn(){return this.id===`left`||this.id===`right`||this.id===`redright`||this.id===`noleft`}get isParking(){return this.id===`parallel`||this.id===`garage`}get listens(){return this.id===`redright`||this.id===`noleft`}hear(e){let[t]=e.controls;this.cues.set(this.clock,e.key,{gas:+(t===`W`),brake:+(t===`S`||t===`Space`),steer:0})}get isFollow(){return this.id===`braking`||this.id===`rain`}get isWalk(){return this.id===`bus`||this.id===`pedestrian`||this.id===`night`}get direction(){return this.id===`left`||this.id===`noleft`?-1:1}get exitDir(){let t=this.info.start.yaw+this.direction*e/2;return Math.sign(Math.round(this.cross.axis===`z`?Math.cos(t):Math.sin(t)))}get exitLane(){return S(this.cross,this.direction===1?this.cross.lanes-1:0)}get isStopped(){return this.stopTime>=.65}get nextStep(){return this.done.findIndex(e=>!e)}beforeStart(e){this.id===`night`&&(this.done[0]=e.headlights),this.id===`rain`&&(this.done[0]=e.headlights&&e.wipers),this.id===`reverse`&&(this.done[0]=e.gear===`R`),this.id===`merge`&&(this.done[0]=e.indicator===-1),(this.id===`left`||this.id===`right`)&&(this.done[0]=e.indicator===this.direction),this.id===`pullout`&&(this.done[0]=e.gear===`D`)}turnPoint(e){let t=e.kmh,n=this.direction===1;return(n?2.45+this.exitLane:2.7-this.exitLane)+t*.29+.242*Math.max(0,t-10)+(e.throttle>.2?n?3.1:1.2:0)}light(e,t,n=this.clock){if(this.id===`yellow`)return this.yellowLight(e,t,n);if(this.id===`noleft`&&e===this.first)return t===this.road?`green`:`red`;if(this.target!==e)return;if(!e.signal)return`stop`;if(this.id===`green`||this.id===`redright`)return t===this.road?n<this.greenAt?`red`:`green`:n<this.greenAt-3?`green`:n<this.greenAt-1?`yellow`:`red`;let r=this.id===`light`?`red`:`green`;return t===this.road?r:r===`green`?`red`:`green`}position(e){let t=u(this.targetPose,e);this.along=-t.forward,this.lateral=t.right,this.stop=this.along-(this.cross?.half??0)-T-fe,this.travelled=u(this.info.start,e).forward}tickAgents(e,t,r){if(this.clock+=r,this.position(e),this.id===`light`){let e=this.actor;e.dist<102?en(e,r):e.speed=0}if(this.id===`green`&&(this.done[0]&&!this.actor&&(this.startAt=this.clock,this.greenAt=this.clock+3.8,this.actor=t.cross(this.waiting,1.32)),this.actor&&(this.cleared=this.actor.dist>=this.actor.end-.56),this.cleared&&this.clearedAt<0&&(this.clearedAt=this.clock)),this.id===`cutin`){let t=this.actor,i=this.passing;if(this.gap=u(this.info.start,t).forward-this.travelled-fe-t.length/2,!this.triggered&&(e.distance>23&&e.kmh>7||this.gap<7)&&(this.triggered=!0,this.startAt=this.clock,t.start={x:t.x,z:t.z,yaw:t.yaw},t.dist=0),this.triggered){let e=this.clock-this.startAt;this.cleared=e>3.75,t.speed=t.dist>131?0:n(e<2.1?3.65:6.3,t.speed-2.25*r,t.speed+1.55*r),pt(t,-1.51,e,r)}else t.speed=Math.min(5.55,Math.max(0,e.speed)*.86),en(t,r);i.speed=i.dist>151?0:this.triggered?10.1:Math.max(0,e.speed),en(i,r)}if(this.isWalk&&!this.actor&&this.stop<(this.id===`bus`?14:this.id===`night`?17:23)&&(this.actor=t.cross(this.waiting,this.id===`bus`?1.66:1.27),this.triggered=!0,this.startAt=this.clock),this.isWalk&&this.actor){this.id===`night`&&!this.secondWalker&&this.actor.dist>this.actor.end*.57&&(this.secondWalker=t.cross(this.waitingSecond,1.32));let e=this.secondWalker??this.actor;this.cleared=e.dist>=e.end-.56}if(this.isFollow){let t=this.actor;if(this.startAt<0&&e.distance>.1&&(this.startAt=this.clock),this.startAt>=0){let i=this.clock-this.startAt,a=_t(e,t);!this.triggered&&(i>4.7&&e.distance>8&&e.kmh>8||a<10)&&(this.triggered=!0,this.brakeAt=this.clock);let o=Math.min(i*1.9,7.4,Math.max(0,e.speed+((this.id===`rain`?23:17)-a)*.62));t.speed=this.triggered?Math.max(0,t.speed-6.4*r):n(o,t.speed-1.6*r,t.speed+2.25*r),t.brake=this.triggered,en(t,r)}this.gap=_t(e,t)}if(this.id===`door`){let t=this.actor,n=this.passing;if(this.gap=u(this.info.start,t).forward-this.travelled-fe-t.length/2,!this.triggered&&this.gap<17.25&&(this.triggered=!0,this.startAt=this.clock),n.speed=n.dist>118?0:this.triggered?10.1:Math.max(0,e.speed),en(n,r),this.triggered){let r=this.reactedAt<0?0:o((this.clock-this.reactedAt-1.6)/.8);t.door=1.13*o((this.clock-this.startAt)/.64)*(1-r),this.cleared=r>=1&&u(e,n).forward>6.5}}if(this.id===`market`){let e=this.actor;this.stop<8&&(this.triggered=!0),this.triggered&&(e.speed=e.dist<85?6.8:0,en(e,r),this.cleared=u(this.targetPose,e).right>this.road.half+4)}if(this.id===`right`||this.id===`merge`||this.id===`left`){let t=this.actor;(this.id===`merge`?e.distance>.7||this.clock>3:this.stop<32)&&(this.triggered||(this.triggered=!0,this.startAt=this.clock)),!this.triggered&&this.id!==`merge`&&(t.speed=Math.max(0,e.speed*(this.id===`right`?1.36:.9)),en(t,r)),this.triggered&&(t.speed=this.id===`left`?9.2:this.id===`right`?10.4:10.8,t.dist>130&&(t.speed=0),en(t,r),this.cleared=this.id===`left`?u(this.targetPose,t).forward<-6:this.id===`right`?u(this.targetPose,t).forward>2.5:u(this.info.start,t).forward-this.travelled>8),this.cleared&&this.clearedAt<0&&(this.clearedAt=this.clock)}if(this.id===`pullout`&&this.tickPullout(e,r),this.id===`redright`&&this.tickRedRight(t,r),this.id===`noleft`&&this.tickNoLeft(e,r),this.id===`yellow`&&this.tickYellow(e,r),this.id===`narrow`&&this.tickNarrow(e,r),this.id===`parallel`&&this.planParallel(e),this.id===`garage`&&this.planGarage(e),this.id===`redright`&&this.greenAt<1/0&&e.lookRight>=this.greenAt&&!this.cues.measured&&this.cues.react(e.lookRight-.1,this.greenAt),this.id===`noleft`&&this.done[0]&&(this.stop<=70&&this.startAt<0&&(this.startAt=this.clock),this.startAt>=0&&e.indicator===-1&&e.indicatorStart>=this.startAt&&!this.cues.measured&&this.cues.react(e.indicatorStart,this.startAt)),(this.isTurn||this.id===`merge`)&&this.cleared&&!this.responded){let t=this.id===`merge`;t||(this.due=this.id===`redright`||this.id===`noleft`?this.dueTurn(e):this.along<=this.turnPoint(e)),t&&!this.checkedTwice&&e.lookLeft>=this.clearedAt&&(this.checkedTwice=!0,this.mergeSpeed=n(15.4-9.4*(this.clock-this.clearedAt),3.5,9.35)),!t&&e.kmh<2&&(this.id===`redright`||this.id===`noleft`?!this.due:this.along>this.turnPoint(e)+1)&&(this.steeringCue=-1),this.steeringCue<0&&(t?e.kmh>=this.mergeSpeed&&e.lookLeft>=this.clearedAt:this.due)&&(this.steeringCue=this.clock),this.steeringCue>=0&&e.steerInput*(t?-1:this.direction)>.055&&(this.inputLag=n(this.clock-this.steeringCue,.16,.97),this.responded=!0)}}dueTurn(t){let n=this.direction,r=this.info.start.yaw;return(j(xt(xt(t,[...this.cues.upcoming(this.clock),[{...V,steer:n},7]],t=>a(t.yaw,r)*n>=e/2-.08,1/30).car,[[V,.4]],void 0,1/30).car,this.cross)*this.exitDir-this.exitLane)*n<=(n>0?.05:.2)}say(e,t=V){this.cue=e,this.cues.set(this.clock,e,t)}stopsBy(e,t){return t(xt(e,[...this.cues.upcoming(this.clock),[{...V,brake:1},3]],e=>e.speed===0).car)}timeRelease(e,t){this.cues.key===t&&e.lastGas>=this.cues.since&&e.lastGas<this.clock-1e-6&&this.timed<this.cues.since&&(this.cues.react(e.lastGas+1/90),this.timed=this.cues.since)}tickPullout(e,t){let n=this.passing;if(!this.triggered&&e.gear===`D`&&(this.triggered=!0,this.startAt=this.clock,Object.assign(n,l(this.info.start,-2.9,-46)),n.start={x:n.x,z:n.z,yaw:n.yaw},n.dist=0,n.speed=9),this.triggered&&(n.dist<260?en(n,t):n.speed=0,this.cleared=u(e,n).forward-n.length/2-fe>3,this.cleared&&this.clearedAt<0&&(this.clearedAt=this.clock)),this.cues.key===`pullSignal`&&e.indicator===-1&&e.indicatorStart>=this.cues.since&&this.cues.react(e.indicatorStart),e.gear!==`D`)return this.say(`pullShift`);if(!this.shift){if(e.indicator!==-1)return this.say(`pullSignal`);if(e.lookLeft<this.startAt)return this.say(`pullLook`);if(!this.cleared)return this.say(`pullWait`,{...V,brake:1});if(e.lookLeft<this.clearedAt)return this.say(`pullRecheck`,{...V,brake:1});this.shift=new Ct(-1,S(this.road,1),.3,this.info.start.yaw,e=>u(this.targetPose,e).right)}let r=this.shift.update(e,this.cues,this.clock);if(r===`done`)return e.indicator?this.say(`pullCancel`):this.say(e.kmh<12?`pullCruise`:`pullHold`,e.kmh<12?{...V,gas:1}:V);if(r===`out`&&e.speed<.7)return this.say(`pullGo`,{...V,gas:1,steer:-1});this.say(`pull-`+r,{...V,steer:this.shift.steer})}tickRedRight(e,t){let n=this.passing;!this.triggered&&this.stop<34&&(this.triggered=!0,n.speed=8.4),this.triggered&&(n.dist<150?en(n,t):n.speed=0),this.greenAt===1/0&&this.stop>=-.05&&this.stop<4.2&&this.stopTime>.8&&(this.done[0]=!0,this.greenAt=this.clock+2.6),this.clock>=this.greenAt+.4&&!this.actor&&(this.actor=e.cross(this.waiting,1.25)),this.actor&&(this.cleared=this.actor.dist>6.75),this.cleared&&this.clearedAt<0&&(this.clearedAt=this.clock)}tickNoLeft(e,t){let n=this.actor;!this.triggered&&this.stop<32&&(this.triggered=!0),n.speed=this.triggered?n.dist>330?0:9.2:this.done[0]?Math.max(0,e.speed*.9):0,en(n,t),this.cleared=u(this.targetPose,n).forward<-6,this.cleared&&this.clearedAt<0&&(this.clearedAt=this.clock)}yellowLight(e,t,n){let r=e===this.first;if(!r&&e!==this.second)return;let i=r?this.yellowAt:this.yellowB,a=r?this.greenAt:1/0,o=n<i?`green`:n<i+3?`yellow`:n<a?`red`:`green`;return t===this.road?o:n>=i+4&&n<a-2?`green`:n>=a-2&&n<a-.5?`yellow`:`red`}tickYellow(e,t){let r=Math.max(0,e.speed);this.speeds.push(r);let i=this.speeds.length>Math.round(.85/t)?this.speeds.shift():0,a=this.follower;if(this.clock>.6){let r=_t(a,e),o=2.4+a.speed*(this.phase<2?2:.95),s=Math.max(0,Math.min(i+(r-o)*.45,13));a.speed=n(s,a.speed-6.8*t,a.speed+2.6*t),a.brake=s<a.speed-.25||a.speed<.2,en(a,t)}this.phase===0&&this.stop<=Math.max(16,r+r*r/4.8)&&(this.phase=1,this.yellowAt=this.clock,this.entrySpeed=r),this.phase===1&&this.stop>=-.05&&this.stop<5.5&&this.stopTime>1.2&&(this.done[0]=!0,this.phase=2,this.greenAt=this.clock+2.2),this.phase===2&&this.along<-this.cross.half-2&&(this.phase=3,this.target=this.second,this.cross=this.road.axis===`z`?this.target.south:this.target.east,this.position(e)),this.phase===3&&(e.kmh>=24&&(this.done[1]=!0),this.stop<=r*1.25&&e.kmh>=18||this.stop<=5)&&(this.phase=4,this.yellowB=this.clock,this.entrySpeed=r)}tickNarrow(e,t){let r=this.obstacle,i=this.actor,a=u(this.info.start,r).forward;this.gap=a-r.length/2-this.travelled-fe;let o=u(this.info.start,i).forward-a,s=e.kmh<1&&this.gap<14,c=Math.max(0,this.gap-7)/Math.max(e.speed,2.2)+2.2,l=this.cleared||s||this.gap<9?7.2:n(o/c,3.8,8.6);i.speed=i.dist>230?0:n(l,i.speed-3*t,i.speed+2.2*t),en(i,t),this.cleared=u(e,i).forward<-(fe+i.length/2+1.5),this.cleared&&this.clearedAt<0&&(this.clearedAt=this.clock),!this.cleared&&e.kmh<1&&this.gap<14&&this.gap>.5&&(this.waited+=t);let d=-this.gap-r.length-2*fe;this.mayCross=this.cleared&&this.gap<22&&d<16,this.cues.key===`narrowCoast`&&this.timeRelease(e,`narrowCoast`);let f=e=>u(this.targetPose,e).right;if(this.phase===0){if(e.kmh<.3&&this.gap<14&&this.stopTime>.3)this.phase=1;else if(this.stopsBy(e,e=>a-r.length/2-u(this.info.start,e).forward-fe<=7.2))return this.say(`narrowStop`,{...V,brake:1});else if(e.kmh>(this.gap<35?19:27))return this.say(`narrowSlow`,{...V,brake:1});let t=this.gap>35?17:11;return(this.cues.key===`narrowGo`?e.kmh<t:e.kmh<t-5)?this.say(`narrowGo`,{...V,gas:1}):this.say(`narrowCoast`)}if(this.phase===1){if(!this.cleared)return this.say(`narrowWait`,{...V,brake:1});if(e.indicator!==-1)return this.say(`narrowSignal`,{...V,brake:1});this.phase=2,this.shift=new Ct(-1,.55,.3,this.info.start.yaw,f)}if(this.phase===2){let t=this.shift.update(e,this.cues,this.clock);if(t===`done`)this.phase=3;else if(t===`out`&&e.speed<.7)return this.say(`narrowOut`,{...V,gas:1,steer:-1});else return this.say(`narrow-`+t,{...V,steer:this.shift.steer})}if(this.phase===3){if(e.indicator!==1)return this.say(`narrowSignalBack`);if(d<.6)return this.say(e.kmh<4?`narrowCreep`:`narrowAlong`,e.kmh<4?{...V,gas:1}:V);this.phase=4,this.shift=new Ct(1,S(this.road),.3,this.info.start.yaw,f)}if(this.phase===4){let t=this.shift.update(e,this.cues,this.clock);if(t===`done`)this.phase=5;else return this.say(`narrowReturn-`+t,{...V,steer:this.shift.steer})}if(e.indicator)return this.say(`narrowCancel`);this.say(e.kmh<14?`narrowCruise`:`narrowHold`,e.kmh<14?{...V,gas:1}:V)}approachBay(e,t,n,r){if(this.remaining=n-t,this.phase===0){if(this.timeRelease(e,r+`Coast`),e.kmh<.3&&this.stopTime>.3&&t>n-.6&&e.gear===`D`)return this.phase=1,!1;if(this.stopsBy(e,e=>u(this.info.start,e).forward>=n-.08)||t>n+.4)return this.say(r+`Stop`,{...V,brake:1}),!0;let i=e.kmh<(n-t>12?8:4.5)&&this.cues.key!==r+`Coast`||e.kmh<1.5;return this.say(r+(i?`Go`:`Coast`),i?{...V,gas:1}:V),!0}if(this.phase===1){if(e.gear!==`R`)return this.say(r+`Shift`,{...V,brake:1}),!0;this.cues.react(e.gearSince),this.phase=2}if(this.phase===2){if(e.lookBack<e.gearSince)return this.say(r+`Look`),!0;this.cues.react(e.lookBack),this.phase=3}if(this.phase===3){if(e.steerInput<.9&&e.hold)return this.say(r+`Lock`,{...V,steer:1}),!0;if(e.hold)return this.say(r+`Release`,{...V,gas:1,steer:1}),!0;this.phase=4}return!1}planParallel(e){let t=u(this.info.start,e).forward;if(e.indicator!==1&&this.phase===0)return this.say(`parkSignal`);if(this.approachBay(e,t,32.5,`park`))return;let n=(t,n,r)=>xt(e,[...this.cues.upcoming(this.clock),[t,n]],r);if(this.phase===4&&-n(V,1.2).car.yaw>=.38&&(this.phase=5),this.phase===5){let e=n({...V,steer:-1},8,e=>e.yaw>=-.01);(e.car.x>=8.42||e.room<.14||e.curb)&&(this.phase=6)}this.phase===6&&(this.stopsBy(e,e=>e.yaw>=-.012)||this.rearGap(e)<.35)&&(this.phase=7),this.phase===7&&e.speed===0&&(this.phase=8),this.say([``,``,``,``,`parkTurn`,`parkStraight`,`parkLeft`,`parkBrake`,`parkP`][this.phase],[V,V,V,V,{...V,steer:1},V,{...V,steer:-1},{...V,brake:1},{...V,brake:1}][this.phase])}rearGap(e){return-252.445-(e.z+fe)}planGarage(t){let n=u(this.info.start,t).forward;this.approachBay(t,n,36.5,`garage`)||(this.phase===4&&a(((e,n)=>xt(t,[...this.cues.upcoming(this.clock),[e,n]]))(V,1.2).car.yaw,e)<=.012&&(this.phase=5),this.phase===5&&(this.stopsBy(t,e=>e.z<=F.z+.04)||ie(l(t,0,-fe-.35))<0)&&(this.phase=6),this.phase===6&&t.speed===0&&(this.phase=7),this.say([``,``,``,``,`garageTurn`,`garageStraight`,`garageBrake`,`garageP`][this.phase],[V,V,V,V,{...V,steer:1},V,{...V,brake:1},{...V,brake:1}][this.phase]))}judge(t,n){this.maxSpeed=Math.max(this.maxSpeed,t.kmh),this.stopTime=t.kmh<.25?this.stopTime+n:0;let r=this.id,i=this.direction;if(t.dir<0&&r!==`reverse`&&!this.isParking&&this.travelled<-3)return H(`請往指定方向行駛`,`停穩後換回 D 檔，依關卡路線前進。`);if(r===`reverse`){let e=u(I,t);if(this.gap=I.length/2+e.forward-fe,!this.done[0]&&t.gear!==`R`&&t.distance>.3)return H(`還在前進檔`,`請先完全停穩，踩住煞車按 2 切到 R 檔，再倒車。`);if(t.gear===`R`&&(this.done[0]=!0),this.done[0]&&t.lookBack>=t.gearSince&&t.gear===`R`&&(this.done[1]=!0),t.distance>1&&!this.done[1])return H(`倒車前先看後方`,`排入 R 檔後，按住 X 查看後方，再慢速倒車。`);if(t.kmh>8)return H(`倒車速度太快`,`先踩煞車控制速度。這一關請把速度保持在每小時 8 公里以下。`);if(e.forward<-1.6||e.forward>14)return H(`離開指定車格`,`查看後方，讓車尾進入白線內，再把車頭收進車格。`);let n=Math.abs(a(t.yaw,I.yaw));return this.done[1]&&Math.abs(e.forward)+fe*Math.cos(n)+Math.sin(n)*.91<=I.length/2&&Math.abs(e.right)+.91*Math.cos(n)+fe*Math.sin(n)<=I.width/2&&n<.1&&this.stopTime>1.25?(this.done[2]=!0,wt(`車身已完整停入車格。記得看兩側和後方，停穩後再換檔。`)):void 0}if(this.isParking)return this.judgeParking(t);if(r===`narrow`)return this.judgeNarrow(t);if(!this.isTurn&&(Math.abs(this.lateral)>this.road.half||this.lateral<.6))return H(`偏離練習路線`,`請保持在順向車道內，沿指定路線完成這次練習。`);if(r===`pullout`)return this.judgePullout(t);if(r===`yellow`)return this.judgeYellow(t);if(r===`green`){if(this.done[0]){if(this.clock<this.greenAt&&t.kmh>1.25)return H(`還是紅燈`,`停在停止線前，等綠燈後也要先看路口。`);if(!this.cleared&&t.kmh>1.25)return H(`綠燈了，行人還沒通過`,`即使燈已轉綠，仍要繼續停車讓行人先走。`);if(this.cleared&&(this.done[1]=!0),this.done[1]&&t.kmh>1.25&&(t.lookLeft<this.clearedAt||t.lookRight<this.clearedAt))return H(`起步前再看一次`,`等行人走完後，再轉頭查看左右來車，確認安全才起步。`);if(this.done[1]&&this.along<-this.cross.half-7)return this.done[2]=!0,wt(`你在綠燈後繼續停讓，等行人走完、檢查左右再通過了路口。`)}else{if(this.stop<-.03)return H(`紅燈越線`,`先把車頭停在停止線後方，再等綠燈。`);this.stop>=0&&this.stop<4&&this.stopTime>.65&&(this.done[0]=!0)}}else{if(r===`cutin`){if(Math.abs(this.lateral-5.39)>1.12)return H(`切入時先穩住車頭`,`左後方還有車。先在原車道減速，讓機車穩定駛入。`);if(!this.triggered)return;if(!this.done[0]&&t.kmh>31)return H(`接近機車太快`,`這關請先降到 30 km/h 以下，注意機車往左移動的跡象。`);if(this.done[0]=!0,this.gap<2.2)return H(`太靠近切入的機車`,`看到機車靠近就收油減速。這一關請和機車至少保留 2.2 公尺的空間。`);let e=this.clock-this.startAt;return e>.72&&t.throttle<.15&&t.kmh<19&&(this.done[1]=!0),!this.done[1]&&e>3.2?H(`請提早減速`,`不要追著切入的機車加速，先鬆油門，視距離煞車。`):this.done[1]&&this.cleared&&this.travelled>59?(this.done[2]=!0,wt(`你在機車切入時放慢車速，也留在原車道，避開了左側來車。`)):void 0}if(r===`door`){if(Math.abs(this.lateral-5.39)>1.14)return H(`留在原車道`,`左側有來車。注意後視鏡，穩住方向先煞停，避免突然切出去。`);if(this.triggered){if(!this.done[0]&&t.kmh>31)return H(`接近停靠車太快`,`這關請減速至 30 km/h 以下，為車門和上下車的人多留一些反應時間。`);if(this.done[0]=!0,this.gap<.54&&!this.cleared)return H(`太靠近打開的車門`,`看到車門移動就要減速，保持前方與側邊的安全空間。`);if(this.stopTime>.78&&!this.done[1]&&(this.done[1]=!0,this.reactedAt=this.clock),this.done[1]&&!this.cleared&&t.kmh>1.4)return H(`先等車門關好`,`保持停車，讓旁車通過，再查看停靠車旁是否有人。`);if(this.cleared&&this.gap<-9)return this.done[2]=!0,wt(`你減速後穩穩停住，也留出了車門開啟的空間，沒有突然切進左側車流。`)}}else if(r===`light`){if(this.travelled>=1&&(this.done[0]=!0),this.done[0]&&this.stop>0&&this.stop<23&&t.kmh<25&&(this.done[1]=!0),this.stop<-.03)return H(`車頭超過停止線`,`紅燈時要把整輛車停在線後。記得預留駕駛座到前保險桿的距離。`);if(this.done[1]&&this.stop<4&&this.stop>=0&&this.stopTime>2)return this.done[2]=!0,wt(`車頭與停止線相距 `+this.stop.toFixed(1)+` 公尺，已穩定停車。等綠燈、看清路口再走。`)}else if(this.isWalk||r===`market`){if(r===`night`){if(this.done[0]=t.headlights,!t.headlights&&t.distance>2)return H(`夜間先開頭燈`,`起步前請開啟近光燈，提高自己和其他用路人的能見度。`)}else this.triggered&&this.isWalk&&(this.done[0]=!0);if(this.stop>=-.025&&this.stop<=5.5&&this.stopTime>.62&&(this.done[+!!this.isWalk]=!0,!this.isWalk&&this.startAt<0&&(this.startAt=this.clock-.6)),!this.isWalk&&this.done[0]&&t.lookLeft>=this.startAt&&t.lookRight>=this.startAt&&(this.done[1]=!0),this.stop<-.04){if(!this.done[0]||this.isWalk&&!this.done[1])return H(`先停穩再開`,`在停止線前完整停住。請將車頭留在線後，再確認路口安全。`);if(!this.done[1])return H(`還沒看清兩側`,`停穩後要轉頭查看左右。按住 Z 和 C 分別查看兩側，再起步。`);if(!this.cleared)return H(this.isWalk?`行人還在過街`:`橫向車尚未通過`,this.isWalk?`等行人走完穿越道，確認無人再過街，才慢慢起步。`:`看清左右來車。讓已接近路口的車先通行。`)}if(this.along<-this.cross.half-7&&this.done[1])return this.done[2]=!0,wt(r===`night`?`你在夜間有開燈，並且等第二位行人也通過才起步。`:this.isWalk?`你留出了完整的行人通行空間，並在行人離開後才起步。`:`你有停穩、轉頭確認兩側，再等來車通過。`)}else if(this.isFollow){if(this.gap===1/0||Math.abs(this.lateral-S(this.road))>1.34)return H(`離開了跟車車道`,`這一關請留在原車道，用煞車和車距應對前車。`);if(r===`rain`){if(this.done[0]=t.headlights&&t.wipers,t.distance>6&&!this.done[0])return H(`先改善視線`,`雨天行車前先打開頭燈和雨刷。`)}else t.distance>1.8&&(this.done[0]=!0);if(!this.didBrake&&this.triggered&&t.brake>.18&&this.gap>0&&(this.didBrake=!0,this.reactedAt=this.clock),this.done[1]=this.done[0]&&this.didBrake,this.triggered&&this.actor.speed===0&&this.stopTime>1.25&&this.done[1]){if(this.gap<(r===`rain`?3:1.5))return H(`預留更多車距`,`這一關的練習目標是停車後與前車至少相隔 `+(r===`rain`?`3`:`1.5`)+` 公尺。`);this.done[2]=!0;let e=this.reactedAt-this.brakeAt;return wt((e<.1?`前車煞車時，你已在減速。`:`前車亮起煞車燈後約 `+e.toFixed(1)+` 秒，你開始煞車。`)+`停穩時與前車相隔 `+this.gap.toFixed(1)+` 公尺。`)}}else if(this.isTurn){let n=a(t.yaw,this.info.start.yaw)*i,o=i===1?t.lookRight:t.lookLeft;if(r===`noleft`){let e=this.firstJunction(t);if(e||!this.done[0])return e}if(r===`redright`&&this.clock<this.greenAt&&this.stop<-.05)return H(`紅燈不能右轉`,`台灣沒有「紅燈可右轉」。除非有允許右轉的標誌或右轉綠色箭頭，紅燈時都要停在線前，等綠燈再轉。`);this.along-this.cross.half-fe>=30&&t.indicator===i&&(this.earlySignal=!0);let s=this.earlySignal&&(t.indicator===i||n>.45||this.zone===1);if((r===`left`||r===`right`)&&(this.done[0]=s),this.stop<18&&!this.earlySignal)return H(`方向燈打得太晚`,`在距離路口 30 公尺前顯示方向燈，讓旁邊車輛知道你的意圖。`);if(this.stop<=24&&(i===-1||o>this.clock-6)&&(this.checked=!0),this.stop<12&&(i===1?this.lateral<3.6:this.lateral>3.66)&&n<.25&&this.along>6)return H(`先選正確車道`,i===1?`右轉請從外側車道接近路口。`:`左轉請從內側車道接近路口。`);if(n<-.6||this.along<-this.cross.half-8||n>e*.85)return H(`錯過指定轉彎`,`請在目標路口依箭頭轉向，慢速回正後再前進。`);if(this.along<(i===1?this.cross.half+1.5:5)&&!this.cleared)return r===`redright`?H(`先停讓行人`,`綠燈右轉也要停讓斑馬線上的行人。等他走過你要轉入的車道，再慢慢轉。`):H(`先禮讓直行車`,i===1?`注意右後方直行機車。停在線前讓它先過，再確認右側盲區。`:`對向直行車正在接近。等它通過再轉彎。`);if(n>.31&&this.zone===0){if(!s)return H(`保持方向燈`,`請持續顯示正確方向燈直到轉彎完成。`);if(!this.checked||!this.cleared)return H(`轉彎前再確認`,`先看清直行車和行人，右轉還要轉頭看右側盲區。`);if(i<0&&this.along>4.5)return H(`左轉太早`,`靠近路口中心才向左轉，不要切過對向車道。`);this.zone=1}this.checked&&this.cleared&&s&&(this.ready=!0),this.done[1]=r===`noleft`?this.done[1]||s:this.ready&&(r!==`redright`||this.done[0]);let c=j(t,this.cross)*this.exitDir;if(this.lateral*i>this.road.half+3){if(c<.75||c>this.cross.half-.7)return H(`轉入的車道不對`,`看遠一點，轉入順向車道，避免壓到雙黃線或路緣。`);if(this.lateral*i>this.road.half+8&&Math.abs(n-e/2)<.28&&this.ready&&this.done[0])return this.done[2]=!0,wt(r===`redright`?`你在紅燈時停在線前等候，綠燈後先讓行人走完，再右轉進入順向車道。`:r===`noleft`?`你看懂禁止左轉標誌直行通過，到下一個路口提早打燈、禮讓對向車，再左轉進入順向車道。`:`你提前打燈、讓直行車先走，並轉入了順向車道。`)}}else if(r===`merge`){if(this.lateral>4.5&&t.indicator===-1&&(this.done[0]=!0),this.done[0]&&t.lookLeft>this.clock-5&&this.triggered&&t.lookLeft>=this.startAt&&(this.checked=!0),this.done[0]&&this.checked&&this.cleared&&(this.done[1]=!0),this.lateral<4.48&&this.zone===0){if(!this.done[1]||t.indicator!==-1)return H(`換道前先確認空檔`,`先打左方向燈，轉頭看左側，等左後方的車通過後再開始換道。`);this.zone=1}if(this.travelled>=88&&this.done[1]&&this.zone===1&&Math.abs(this.lateral-1.92)<1&&Math.abs(a(t.yaw,0))<.1&&!t.indicator)return this.done[2]=!0,wt(`你確認來車、平順繞過施工區，並在回正後關閉了方向燈。`);if(this.travelled>140)return H(`換道後記得回正`,`完成換道後請留在內側車道，回正並關閉方向燈。`)}}}firstJunction(e){let t=this.first,n=this.road.axis===`z`?t.south.half:t.east.half,r=-u({x:t.x,z:t.z,yaw:this.info.start.yaw},e).forward,i=a(e.yaw,this.info.start.yaw);if(Math.abs(r)<n+5&&i<-.3)return H(`這個路口禁止左轉`,`紅框圓牌裡的左轉箭頭畫了斜線，表示這裡不能左轉。直行通過，到下一個路口再左轉。`);if(Math.abs(r)<n+5&&i>.3)return H(`請依路線行駛`,`目的地在左邊。這一關請先直行，到下一個路口再左轉。`);if(Math.abs(r)<n&&e.indicator===-1)return H(`還沒到要左轉的路口`,`這個路口禁止左轉，不要打左方向燈，以免誤導其他用路人。直行通過後，在下個路口前 30 公尺再打燈。`);r<-n-2&&Math.abs(i)<.2&&!this.done[0]&&(this.done[0]=!0,this.earlySignal=!1)}judgePullout(e){if(e.gear===`D`&&(this.done[0]=!0),this.triggered&&e.indicator===-1&&e.lookLeft>=this.startAt&&(this.done[1]=!0),e.distance>.35&&!this.done[1])return e.indicator===-1?H(`起步前先回頭看`,`打燈後要轉頭查看左後方盲區（按住 Z），後視鏡看不到的地方也要確認。`):H(`起步前先打左方向燈`,`從路邊駛出前，要先打左方向燈，讓後方來車知道你要起步。`);if(!this.cleared&&this.lateral<7.45)return H(`先讓後方來車通過`,`後方有車接近時，要停在路邊等它過去，確認空檔足夠才駛入車道。`);let t=Math.abs(a(e.yaw,this.info.start.yaw));if(this.cleared&&this.lateral>4.1&&this.lateral<6.7&&t<.08&&!e.indicator&&this.travelled>18)return this.done[2]=!0,wt(`你排檔、打燈、回頭確認，讓後方來車先過，再平順駛入車道並關閉方向燈。`);if(this.travelled>70)return H(`駛入車道後要回正`,`駛入車道後，把車身回正在車道中央，並關閉方向燈。`)}judgeYellow(e){if(this.phase===1&&this.stop<-.05)return H(`黃燈還能停就要停`,`黃燈表示即將轉紅。距離還夠時，要平順減速，停在停止線前。`);if(this.phase===2&&this.clock<this.greenAt&&this.stop<-.05)return H(`還是紅燈`,`停在停止線前，等綠燈再走。`);if(this.phase===3&&this.done[1]&&e.kmh<14&&this.stop<40)return H(`綠燈後保持車速`,`路口號誌是綠燈時，跟著車流平穩前進。突然減速，後面的車可能來不及反應。`);if(this.phase<4)return;let t=Math.max(0,e.speed);if(this.entrySpeed>=5&&this.stop>-1&&t<this.entrySpeed*.55)return H(`黃燈急煞`,`已經太接近停止線時急煞，可能停在路口中，或被後方緊跟的車追撞。這時應保持車速、注意路口，穩穩通過。`);if(e.kmh<.4&&this.stop<-.05&&this.along>-this.cross.half-2)return H(`停在路口中`,`黃燈時不要停在停止線後的路口範圍內。能安全停下就停在線前，太接近就保持車速通過。`);if(this.along<-this.cross.half-7)return this.done[2]=!0,wt(`第一個黃燈距離還夠，你平順停在線前；第二個已經太接近，你保持車速穩穩通過，沒有急煞。`);if(this.entrySpeed<5&&e.kmh<.3&&this.stop>=-.05&&this.stopTime>1.2)return this.done[2]=!0,wt(`你在黃燈前停穩了。下次接近路口時保持平穩車速，練習判斷「太接近、不能安全停下」的時機。`)}judgeNarrow(e){if(this.gap<26&&e.kmh<=20&&(this.done[0]=!0),this.gap<9&&!this.done[0])return H(`接近障礙物太快`,`看到前方有車臨停，要提早鬆油門減速，準備停在它後方。`);if(!this.cleared&&this.lateral<1)return H(`有障礙的一方要先讓`,`障礙物在你這一側。停在它後方，讓對向車先通過，確認淨空再繞出。`);if(this.cleared&&(this.waited>.4||this.gap>12)&&(this.done[1]=!0),this.lateral<1.5&&this.zone===0){if(e.indicator!==-1)return H(`繞出前先打左方向燈`,`繞過障礙物前要打左方向燈，讓前後車輛知道你的動向。`);this.zone=1}if(this.lateral<1.6&&e.kmh>15)return H(`繞行時放慢`,`借用對向車道繞過障礙物時要低速，這一關請保持時速 15 公里以下。`);if(this.lateral<-.55)return H(`不要偏得太開`,`繞過障礙物時只要留出約半公尺的間隔，不要整台車開進對向車道。`);if(this.lateral>this.road.half||this.lateral<.6&&!this.mayCross)return H(`偏離練習路線`,`請保持在順向車道內，沿指定路線完成這次練習。`);let t=this.obstacle,n=-this.gap-t.length-2*fe,r=Math.abs(a(e.yaw,this.info.start.yaw));if(this.done[1]&&n>6&&this.lateral>1.3&&this.lateral<2.85&&r<.08&&!e.indicator)return this.done[2]=!0,wt(`你提早減速、停在障礙物後方讓對向車先過，再打燈低速繞過並回到原車道。`);if(n>40)return H(`繞過後回到原車道`,`繞過障礙物後，打右方向燈回到原車道，回正後關閉方向燈。`)}judgeParking(e){let t=this.id,n=u(this.info.start,e).forward;if(e.gear===`R`&&this.backFrom<0&&(this.backFrom=e.distance),e.gear!==`R`&&e.gear!==`P`&&(this.backFrom=-1),t===`parallel`&&e.indicator===1&&this.phase<=1&&(this.done[0]=this.phase===1),t===`garage`&&this.phase>=1&&(this.done[0]=!0),e.gear===`R`){if(t===`parallel`&&!this.done[0])return H(`停車前先打右方向燈`,`路邊停車前先打右方向燈，讓後方來車知道你要停車，再停在前車旁。`);if(e.lookBack>=e.gearSince&&(this.done[1]=!0),e.distance-this.backFrom>.3&&!this.done[1])return H(`倒車前先看後方`,`排入 R 檔後，按住 X 查看後方，再慢慢倒車。`);if(e.kmh>8)return H(`倒車速度太快`,`倒車時保持在每小時 8 公里以下，隨時都能停下。`)}if(n>(t===`parallel`?32.5:36.5)+4.5)return H(`開過頭了`,t===`parallel`?`路邊停車要先停在前車旁，車尾大約和前車車尾對齊，再開始倒車。`:`倒車入庫前，先開過車格，讓車尾超過車格約兩公尺就停車。`);if(e.gear===`P`&&e.kmh<.25){let n=this.bay,r=a(e.yaw,n.yaw);return[[-1,-1],[1,-1],[-1,1],[1,1]].every(([r,i])=>{let a=u(n,l(e,r*e.width/2,i*e.length/2));return Math.abs(a.right)<=n.width/2+(t===`parallel`?.1:.08)&&Math.abs(a.forward)<=n.length/2+.12})&&Math.abs(r)<.1?(this.done[2]=!0,wt(t===`parallel`?`你打燈停在前車旁，回頭確認後先右後左倒入車格，車身回正停妥。`:`你開過車格後停車，回頭確認，一次就把車身倒正停進車格。`)):H(`沒有停進車格`,Math.abs(r)>=.1?`車身還是斜的。倒車時看後視鏡和車尾，車身快要打直時就要開始回正方向盤。`:`車身停在格線外。換 R 檔前的停車位置會決定車子倒進去的位置，下次對準一點再開始倒車。`)}}destination(){if(this.id===`cutin`)return{...l(this.info.start,0,59),yaw:this.info.start.yaw};if(this.id===`door`)return{...l(this.info.start,0,51),yaw:this.info.start.yaw};if(this.isTurn)return O(this.cross,A(this.target,this.cross)+M(this.cross,this.exitDir)*28,this.exitDir,this.exitLane);if(this.id===`reverse`)return I;if(this.bay)return this.bay;if(this.id===`pullout`)return{...l(this.info.start,-2.9,30),yaw:this.info.start.yaw};if(this.id===`narrow`)return{...l(this.obstacle,-.81,16),yaw:this.info.start.yaw};if(this.id===`yellow`){let e=this.second;return{...l({x:e.x,z:e.z,yaw:this.info.start.yaw},S(this.road,1),(this.road.axis===`z`?e.south:e.east).half+8),yaw:this.info.start.yaw}}if(this.isFollow)return{...l(this.actor,0,-7.7),yaw:this.info.start.yaw};if(this.id===`merge`)return{...l(this.info.start,-3.47,90),yaw:this.info.start.yaw};let e=this.id===`light`?-(this.cross.half+T+3.5):this.cross.half+8;return{...l(this.targetPose,S(this.road),e),yaw:this.info.start.yaw}}get progress(){let e=this.done.filter(Boolean).length,t=s(this.info.start,this.destination());return n(Math.max(e/3,Math.abs(this.travelled)/t*.78),0,1)}},[,nn,rn,,an]=g,[,on,sn]=_,cn=[{id:`pullout`,title:`路邊起步`,place:`草悟道路邊`,level:1,weather:`sun`,icon:`merge`,gear:`P`,description:`車子停在路邊、排在 P 檔。排入 D 檔、打左方向燈、回頭看，等後方來車過去再駛入車道。`,start:{...I},target:`gongyi-yingcai`,checks:[`踩住煞車排入 D 檔`,`打左方向燈並回頭查看`,`讓來車先過再駛入車道`],tip:`從路邊起步前，先踩住煞車排檔、打方向燈，再看後視鏡和左後方盲區。讓後方來車先過，確認空間足夠才慢慢駛入車道。`},{id:`light`,title:`起步與紅燈停車`,place:`公益路`,level:1,weather:`sun`,icon:`light`,description:`從靜止起步，控制油門，把車頭停在停止線前。`,start:O(nn,69),target:`gongyi-meicun`,checks:[`平穩起步`,`減速接近紅燈`,`線前停穩 2 秒`],tip:`直線行駛時，視線放遠。先鬆油門，再逐漸加深煞車，讓車頭留在線前。`},{id:`pedestrian`,title:`斑馬線停讓行人`,place:`公正路`,level:1,weather:`sun`,icon:`walk`,description:`行人從騎樓旁走向斑馬線，停車等候，再安全駛離。`,start:O(rn,211),target:`gongzheng-zhongmei`,checks:[`注意穿越道`,`線前停穩`,`等候行人通過再直行`],tip:`看見行人有意過街就要預留停車空間。確認兩側都安全後才起步。`},{id:`braking`,title:`前車突然急煞`,place:`向上路一段`,level:1,weather:`sun`,icon:`car`,description:`跟隨前車，辨識煞車燈，保留反應距離。`,start:O(an,-179),target:`xiangshang-yingcai`,checks:[`跟車前進`,`察覺煞車燈`,`保持間隔停穩`],tip:`除了前車燈光，也要觀察更遠的交通變化。車距不足時先鬆油門，避免貿然轉向。`},{id:`green`,title:`綠燈起步再確認`,place:`中興街 × 公益路`,level:1,weather:`sun`,icon:`light`,description:`先在紅燈前停車。燈轉綠時，有位行人還在穿越道上。`,start:O(_[1],-63),target:`gongyi-zhongxing`,checks:[`紅燈線前停穩`,`綠燈後繼續停讓`,`查看左右再直行`],tip:`燈號轉綠時，先確認穿越道與路口都已淨空。有人還在過街就繼續停讓，確認左右後再起步。`},{id:`market`,title:`無號誌路口`,place:`向上市場`,level:2,weather:`sun`,icon:`stop`,description:`在「停」標誌前完全停車，轉頭確認左右來車，再穿越。`,start:O(_[3],245),target:`north-zhongmei`,checks:[`停車再開`,`停穩後左右查看`,`讓橫向來車先通過`],tip:`遇「停」標誌要先停穩。轉頭查看兩側，等其他用路人通過，確認安全再開。`},{id:`right`,title:`右轉與機車盲區`,place:`公益路 → 美村路`,level:2,weather:`sun`,icon:`right`,description:`從外側車道準備右轉。留意右側直行機車和行人。`,start:O(nn,73,1,5.39),target:`gongyi-meicun`,checks:[`提前打右方向燈`,`查右側並讓機車先行`,`右轉駛入順向車道`],tip:`提早打右方向燈，先看後視鏡，再確認右側盲區。讓直行車通過，轉彎時再看一次行人。`},{id:`redright`,title:`紅燈不能右轉`,place:`美村路 → 公正路`,level:2,weather:`sun`,icon:`right`,description:`要在前方路口右轉，號誌卻是紅燈。停在線前等綠燈，再讓斑馬線上的行人先走。`,start:O(sn,110,1,5.39),target:`gongzheng-meicun`,checks:[`紅燈時停在線前等候`,`綠燈後先讓行人通過`,`右轉駛入順向車道`],tip:`台灣沒有「紅燈可右轉」，除非有允許右轉的標誌或右轉綠色箭頭。綠燈右轉時，也要停讓正在過斑馬線的行人。`},{id:`yellow`,title:`黃燈怎麼判斷`,place:`向上路一段`,level:2,weather:`sun`,icon:`light`,description:`連續兩個路口都會轉黃燈。第一次距離還夠，要平順停車；第二次已經太近，後面又有車緊跟。`,start:O(an,-112,-1,5.39),target:`xiangshang-meicun`,checks:[`黃燈還來得及就停下`,`綠燈後保持穩定車速`,`太接近時不急煞，穩穩通過`],tip:`黃燈表示即將轉紅。距離足夠就平順停在線前；已經太接近、無法安全停車時，急煞可能停在路口中或被追撞，應保持車速通過。`},{id:`merge`,title:`施工路段變換車道`,place:`草悟道`,level:2,weather:`sun`,icon:`merge`,description:`外側車道施工，確認左後方空檔後，換到內側車道。`,start:O(nn,-178,1,5.39),target:`gongyi-yingcai`,checks:[`打左方向燈`,`確認左側來車`,`換道後回正直行`],tip:`先顯示方向燈，確認後視鏡和盲區，留意並行車輛。平順換道後再關燈。`},{id:`bus`,title:`公車旁的視線死角`,place:`中興街`,level:2,weather:`sunset`,icon:`bus`,description:`前方公車遮住路口。減速觀察，停讓走出來的行人。`,start:O(_[1],113),target:`gongzheng-zhongxing`,checks:[`減速接近公車`,`停讓行人`,`安全通過路口`],tip:`大型車會遮住行人。從車旁接近穿越道時要隨時能停下，不要加速搶過。`},{id:`narrow`,title:`窄路會車`,place:`公正路`,level:2,weather:`sun`,icon:`straight`,description:`前方有車並排臨停，佔住了我們的車道，對向也有車開來。有障礙的一方要先讓。`,start:O(rn,128),target:`gongzheng-meicun`,checks:[`看到障礙物提早減速`,`停在後方讓對向車先過`,`確認淨空後慢慢繞過`],tip:`會車時減速靠右。障礙物在自己這一側時，要停在後方讓對向車先通過，確認對向淨空、打燈，再低速繞過並回到車道。`},{id:`left`,title:`左轉禮讓對向車`,place:`公益路 → 英才路`,level:3,weather:`sunset`,icon:`left`,description:`提前打燈，等對向直行車通過，在路口中央左轉。`,start:O(nn,-312),target:`gongyi-yingcai`,checks:[`提前打左方向燈`,`確認對向直行車`,`左轉進入順向車道`],tip:`從內側車道接近，先讓對向直行車通過。到路口中心再轉入順向車道，留心行人。`},{id:`noleft`,title:`禁止左轉的路口`,place:`公益路 → 中興街`,level:3,weather:`sun`,icon:`left`,description:`目的地在左邊，但第一個路口立著「禁止左轉」標誌。直行通過，到下一個路口再左轉。`,start:O(nn,76),target:`gongyi-zhongxing`,checks:[`看懂標誌，直行通過`,`在下個路口前打左方向燈`,`禮讓對向車後左轉`],tip:`紅框圓牌上的左轉箭頭加斜線就是禁止左轉。看到時保持直行，到下一個允許左轉的路口，提前打燈、禮讓對向直行車再轉。`},{id:`rain`,title:`雨天防禦駕駛`,place:`向上路一段`,level:3,weather:`rain`,icon:`rain`,description:`開啟頭燈與雨刷，拉開車距，應對前車臨時減速。`,start:O(an,-178),target:`xiangshang-yingcai`,checks:[`開頭燈及雨刷`,`提前減速`,`留足空間停穩`],tip:`雨天視距和附著力都會下降。打開頭燈和雨刷，放慢速度並加大跟車距離。`},{id:`night`,title:`夜間連續行人`,place:`向上北路`,level:3,weather:`night`,icon:`night`,description:`開亮近光燈。行人陸續從兩側過街，停車後留意第二個人。`,start:O(g[3],355),target:`north-huamei`,checks:[`開啟近光燈`,`在停止線前停穩`,`等兩人通過再直行`],tip:`夜間先開燈、放慢速度。第一個行人通過後，重新看兩側，確認穿越道和路口都安全再走。`},{id:`door`,title:`路邊車門突然開啟`,place:`英才路`,level:3,weather:`sun`,icon:`car`,description:`右邊的紅色轎車剛靠邊停下。注意車門與左邊車流，穩住方向，減速停讓。`,start:O(_[0],20,1,5.39),target:`gongzheng-yingcai`,checks:[`接近停靠車時先減速`,`在車門前停穩`,`確認車門關好再通過`],tip:`行經停靠車輛要減速，保持橫向間隔。這裡左側有來車，讓出車門開啟的空間，確認周圍安全再通過。`},{id:`cutin`,title:`機車突然切入`,place:`向上路一段`,level:3,weather:`sun`,icon:`merge`,description:`右前方機車往車道中央靠近，左後方同時有車駛來。`,start:O(an,-179,1,5.39),target:`xiangshang-yingcai`,checks:[`低速留意右方機車`,`減速留出間隔`,`維持原車道再跟進`],tip:`看見機車開始橫移，先鬆油門、視需要煞車，車頭保持穩定。左側有來車時切勿突然閃避。`},{id:`reverse`,title:`低速直線倒車`,place:`草悟道停車灣`,level:4,weather:`sun`,icon:`parking`,description:`停妥換到 R 檔，查看車後，慢慢倒入白色停車格。`,start:{...I,z:-266.5},checks:[`換入 R 檔`,`查看正後方`,`全車停進車格`],tip:`倒車前確認周圍無人，保持低速，反覆查看後方和兩側。必要時停下來重新確認。`},{id:`parallel`,title:`路邊停車`,place:`草悟道停車灣`,level:4,weather:`sun`,icon:`parking`,description:`前後都停了車。打右燈開到前車旁，換 R 檔，先向右再向左打方向，倒進路邊車格。`,start:O(nn,-232,1,5.39),target:`gongyi-yingcai`,checks:[`打右燈，停在前車旁`,`換 R 檔並回頭查看`,`倒入車格、回正後排 P 檔`],tip:`車尾對齊前車車尾後停車，換 R 檔回頭看。慢慢倒車，方向盤先向右打到底，車身斜約 20 度時回正直倒，車尾接近路緣再向左打到底，讓車身平行路緣。停妥後踩住煞車排入 P 檔。`},{id:`garage`,title:`倒車入庫`,place:`中興街停車場`,level:4,weather:`sun`,icon:`parking`,description:`把車倒進路旁停車場中間的車格。開過車格後停車，換 R 檔，一邊看後方一邊向右倒入。`,start:O(on,140,-1),target:`gongyi-zhongxing`,checks:[`開過車格後停車換 R 檔`,`回頭查看並慢慢倒車`,`車身停正在格內並排 P 檔`],tip:`先開過車格，讓車尾越過車格約一個車身。換 R 檔回頭看，低速向右打方向倒入，車身快要打直時回正，最後停正並排入 P 檔。`}];function ln(e){return cn.find(t=>t.id===e)}var un={weather:`sun`,area:0,density:`normal`,surprises:!0,coach:!0,voice:!0,sound:!0,quality:`auto`,assist:!0,touch:`auto`,slow:!1,focus:!1,steady:!1,tapLook:!1,seat:`normal`,sideAlert:!0,emergency:!1,theme:`auto`},dn=[{id:`labor`,title:`老婆要生了！`,emoji:`🤰`,tagline:`時間緊迫，但每一次急煞都讓產婦更痛`,story:`「老公……羊水破了！」後座的太太緊抓著扶手。產房已經接到電話，正在等你們。快一點，但一定要穩。`,goals:[`依導航開到婦產科醫院`,`按住 Shift 輕踩油門和煞車，轉彎放慢，保持產婦舒適度`,`在時限內抵達，途中照樣遵守號誌`],realWorld:[`真實情況可以撥 119。救護車有專業人員，比自己開車送醫更安全。`,`越緊急越要平穩：急加速、急煞和高速轉彎都會讓孕婦不適。`,`闖紅燈被撞，車上三個人都會受傷。`],trigger:`行駛中隨時可能發生`},{id:`chase`,title:`黑道追殺`,emoji:`🕶️`,tagline:`冷靜開往警察局，不要被逼停，也不能闖紅燈`,story:`剛剛在巷口不小心擦到一台黑色轎車。對方一路跟在後面閃大燈、狂按喇叭，看起來很不好惹。別停車理論，鎖好車門，開到警察局！`,goals:[`依導航開到警察局`,`不要在路邊停下或龜速行駛，以免被逼停`,`紅燈照樣要停，不能闖紅燈或超速逃逸`],realWorld:[`被跟車或挑釁時，不要停車下車理論，鎖好車門、關上車窗。`,`直接開往警察局或人多明亮的地方，同時撥打 110。`,`闖紅燈、超速逃逸反而最容易出事。`],trigger:`行駛中隨時可能發生`},{id:`tsunami`,title:`海嘯警報`,emoji:`🌊`,tagline:`海水從西邊湧來，往東邊高地避難`,story:`手機響起刺耳的國家級警報：「臺灣西部沿海發布海嘯警報，請立即往高處避難！」後照鏡裡，西邊的街道已經開始淹水，海水正往東湧來。`,goals:[`依導航往東開到避難高地`,`別讓海水追上你的車`,`路上再亂也要保持車距，不要闖紅燈`],realWorld:[`海嘯警報發布時，立刻往內陸高處移動，不要到海邊看熱鬧。`,`依避難路線行駛；嚴重塞車時，棄車往高處步行可能更快。`,`海嘯會有好幾波，警報解除前都不要回到低窪地區。`],trigger:`需要一條往東的路線`},{id:`ambulance`,title:`救護車在後面`,emoji:`🚑`,tagline:`聽到警笛，靠右減速，讓出救命通道`,story:`「嗚咿——嗚咿——」後照鏡裡閃起紅藍光，一輛救護車正急著把病患送到醫院，而你剛好擋在它前面。`,goals:[`打右方向燈，靠右減速或停車`,`讓救護車從左側通過`,`救護車通過後，確認安全再繼續前進`],realWorld:[`聽到救護車、消防車的警笛，要立即靠右減速或停車避讓。`,`在路口內不要突然停下，先通過路口再靠邊讓道。`,`緊跟在救護車後面「借道」既違規又危險。`],trigger:`時速 12 公里以上、後方有空間時`},{id:`quake`,title:`大地震`,emoji:`🌏`,tagline:`車身劇烈搖晃，平穩減速、靠右停車`,story:`手機響起地震速報：「強烈搖晃，請保持冷靜！」下一秒整條路左右晃動，招牌和路燈劇烈搖擺，方向盤也不太聽使喚。`,goals:[`握穩方向盤，平穩減速，不要急煞`,`打右方向燈靠右停車，不要停在路口內`,`打開警示燈（O），踩住煞車排入 P 檔（1），等搖晃停止`],realWorld:[`開車遇到地震：握穩方向盤、漸進減速，打警示燈靠路邊停車。`,`避開橋樑、陸橋下、隧道口、電線桿與招牌下方。`,`停車後排 P 檔留在車內收聽廣播，搖晃停止、確認路況後再出發。`],trigger:`時速 12 公里以上、不在路口時`},{id:`blowout`,title:`輪胎爆了！`,emoji:`💥`,tagline:`「砰」一聲後車頭偏向右邊，穩住、別急煞`,story:`「砰！」右前輪突然爆胎，車身一沉，方向盤被往右扯。後面還有車，你得冷靜處理。`,goals:[`輕點 A 往左修正，穩住車頭，不要急煞`,`鬆油門讓車慢慢減速，打右方向燈靠右`,`停妥後打開警示燈（O），排入 P 檔（1）`],realWorld:[`爆胎時雙手握穩方向盤保持直線，不要急踩煞車或猛打方向。`,`先鬆油門讓車速自然下降，再輕踩煞車，打警示燈靠邊。`,`停妥後在車後方擺放三角警示牌，人員到護欄外等待救援。`],trigger:`時速 23 公里以上的直線路段`},{id:`typhoon`,title:`颱風夜接阿嬤`,emoji:`🌀`,tagline:`強風豪雨中，招牌掉在路上`,story:`颱風登陸，風雨越來越大。阿嬤一個人在家，你要開車把她接到避難所。陣風一來，車身就被吹得往旁邊偏，前方好像有東西掉在路上。`,goals:[`開啟頭燈（L）與雨刷（K）`,`車速保持在 40 km/h 以下，穩住被陣風吹偏的車身`,`繞過掉落的招牌，依導航開到避難所`],realWorld:[`颱風天非必要不要開車出門。`,`必須上路時開頭燈、降低車速、拉大車距，遠離招牌、路樹和鷹架。`,`避開積水路段與地下道；水深超過輪胎一半就不要涉水。`],trigger:`白天或黃昏行駛時`},{id:`wrongway`,title:`逆向來車`,emoji:`⚠️`,tagline:`前方有車逆向衝過來`,story:`對向的大燈怎麼會出現在你的車道上？一輛轎車逆向駛來，還左右搖晃，駕駛看起來不太清醒。`,goals:[`立即鬆油門、減速`,`往右靠，絕對不要往左閃到對向車道`,`等逆向車通過，確認安全再前進`],realWorld:[`遇到逆向車：減速並靠右，必要時停車，不要往左閃避。`,`可以按喇叭、閃大燈提醒對方。`,`安全後撥打 110，通報逆向車的位置與車型。`],trigger:`前方 60 公尺內沒有路口，車道淨空時`}],fn=[`labor`,`ambulance`,`chase`,`quake`,`tsunami`,`blowout`,`wrongway`,`typhoon`],pn=(e,t=.5,n=.25)=>e<=n?`danger`:e<=t?`warn`:`good`,mn=(e,t,n=[],r=`caution`,i)=>({key:e,text:t,controls:n,level:r,say:i??t});function hn(e,t){let n=e.sight.nav;if(!n)return;let r=xe(n,t,e.sight.status.lane);if(!r.length||r.at(-1)!==t)return;let i=s(e.car,r[0]);for(let e=1;e<r.length;e++)i+=s(r[e-1],r[e]);let a=i/4.8+r.reduce((e,t)=>e+(t.signal?16:8),0);return{j:t,length:i,time:a}}function gn(e,t,n,r,i=()=>!0){let a=[];for(let r of y){if(!i(r))continue;let o=hn(e,r);o&&o.length>=t&&o.length<=n&&a.push(o)}return a.length?a[Math.floor(r()*a.length)]:void 0}function _n(e){let t=e.sight.status,n=e.car,r=e.traffic.near.some(e=>{if(e.role===`strolling`||e.kind===`person`||e.speed>1)return!1;let r=u(n,e);return r.right>1.4&&r.right<(t.road.lanes===2?5.2:3.4)&&r.forward>-7&&r.forward<9}),i=(t.road.lanes===2?t.lateral>=4.5:t.lateral>=2.45)||r;return{stopped:n.kmh<.3,right:i,blocked:r,clear:!t.inJunction&&e.sight.toStop>-.3}}var vn=(e,t)=>{let n=e.car,r=e.sight.status;return _n(e).blocked?{urgent:!0,hint:mn(t+`Stay`,`右側有車停著，就在原車道平穩停下，避開路口。`,[`Shift`,`S`],`caution`,`右邊有車，原車道停下。`)}:n.indicator===1?{urgent:!0,hint:mn(t+`Right`,r.road.lanes===2?`確認右後方與盲區，慢慢移到外側車道。`:`輕點 D 靠右，停在車道右側，避開路口。`,r.road.lanes===2?[`C`,`D`]:[`D`],`caution`,`慢慢靠右。`)}:{urgent:!0,hint:mn(t+`Signal`,`打右方向燈（E），準備靠右停車。`,[`E`],`caution`,`打右方向燈，準備靠右。`)}},yn=class{info;clock=0;startedAt=0;outcome;quote=``;quoteUntil=-1;sounds=[];noAssist=!1;agents=[];rng;destination;constructor(e,t){this.info=dn.find(t=>t.id===e),this.rng=c(t)}get id(){return this.info.id}begin(e){this.startedAt=e.time,this.destination&&e.setDestination(this.destination)}hint(e){}effects(){}end(e){let t=new Set(this.agents);e.traffic.agents=e.traffic.agents.filter(e=>!t.has(e)),e.traffic.collect(e.car),this.agents=[],this.destination&&e.journey?.to===this.destination&&e.setDestination()}get arrivedTitle(){return this.destination?.title??``}arrived(e){return!!this.destination&&e.journey?.to===this.destination&&e.journey.route.arrived}spawn(e,t,n,r,i){let a=e.traffic.add(t,n,r,i,`mission`);return this.agents.push(a),a}say(e,t,n=3.8){this.quote=t,this.quoteUntil=e.time+n}violations(e){return e.notes.filter(e=>e.time>=this.startedAt)}finish(e,t,r,i,a=t?3:0){if(this.outcome)return;let o=this.violations(e).map(e=>e.title);this.outcome={passed:t,title:r,reason:i,stars:t?n(a-+!!o.length,1,3):0,violations:o}}interrupt(e){e.result&&this.finish(e,!1,e.result.title,e.result.reason)}},bn={labor:class extends yn{comfort=100;limit=90;harsh=-9;nextPain=20;calm=0;near=!1;ready(e){if(e.sight.status.inJunction)return!1;let t=gn(e,340,720,this.rng);return t?(this.destination={title:`婦產科醫院`,goal:t.j},this.limit=Math.round(t.time+30),!0):!1}begin(e){super.begin(e),this.say(e,`「呼……呼……老公，冷靜！但是要快一點！」`,4.5)}get contraction(){return this.clock>this.nextPain&&this.clock<this.nextPain+5}step(e,t){let r=e.car;this.clock>=this.nextPain+5&&(this.nextPain+=21+this.rng()*8),this.contraction&&this.clock-t<=this.nextPain&&this.say(e,`「又來了……宮縮！好痛！開穩一點！」`);let i=Math.abs(r.acceleration),a=r.speed*r.speed*Math.abs(Math.tan(r.steering))/pe,o=(Math.max(0,i-2.4)*6.5+Math.max(0,a-2.3)*6)*(this.contraction?1.8:1);this.comfort=n(this.comfort-o*t+(o===0&&r.kmh>3?.25*t:0),0,100),this.calm=o>0?0:this.calm+t,o>6&&e.time-this.harsh>3?(this.harsh=e.time,this.say(e,a>i?`「轉彎慢一點啦！我快吐了……」`:this.rng()<.5?`「啊——！你是要我在車上生嗎？！」`:`「慢一點！肚子在晃！」`)):this.calm>24&&this.quoteUntil<e.time&&(this.calm=0,this.say(e,`「嗯……很穩，就這樣，繼續。」`));let c=e.journey?.route.nodes.length===1?s(r,e.journey.route.nodes[0]):1/0;if(!this.near&&c<110&&(this.near=!0,this.say(e,`「看到醫院了！再撐一下！」`)),this.comfort<=0)return this.finish(e,!1,`老婆受不了了`,`「你開這麼猛，寶寶都被你嚇到了！」急加速、急煞和高速轉彎都讓產婦更痛苦。按住 Shift 輕踩踏板、提早減速，其實不會慢多少。`);if(this.clock>this.limit)return this.finish(e,!1,`寶寶在車上出生了！`,`幸好母子均安，但車上不是理想的產房。真實狀況請先撥 119，或在安全處停車等候救護車。`);if(this.arrived(e)){let t=this.limit-this.clock;this.finish(e,!0,`平安抵達醫院！`,`護理師推著輪椅衝出來，把太太接進產房。剩 `+Math.round(t)+` 秒，產婦舒適度 `+Math.round(this.comfort)+`%。`,this.comfort>=75?3:this.comfort>=45?2:1)}}view(e){let t=this.comfort/100;return{line:this.contraction?`宮縮中！動作要更輕`:`依導航前往`+this.arrivedTitle,timer:Math.max(0,this.limit-this.clock),meters:[{label:`產婦舒適度`,value:t,tone:pn(t),text:Math.round(this.comfort)+`%`}],alarm:t<.25||this.limit-this.clock<15&&!this.arrived(e)}}hint(e){let t=e.car;if(this.contraction&&t.kmh>3)return{urgent:!1,hint:mn(`laborPain`,`宮縮中，車子晃動會更痛。輕踩踏板、放慢轉彎。`,[`Shift`],`caution`,`宮縮了，動作放輕。`)};if(t.kmh>4)return{urgent:!1,hint:mn(`laborSmooth`,`產婦在後座：按住 Shift 輕踩油門和煞車，提早減速，轉彎放慢。`,[`Shift`],`normal`,`動作放輕，提早減速。`)}}},chase:class extends yn{threat=0;peak=0;gap=40;crumbs=[];at=0;pursuer;nextHonk=2;knocked=-9;excused=0;ready(e){let t=e.sight.status,n=e.car;if(t.inJunction||n.dir<0||oe(n,t.road,-t.dir)<62)return!1;let r=gn(e,380,760,this.rng);return r?(this.destination={title:`警察局`,goal:r.j},!0):!1}begin(e){super.begin(e);let t=e.car;for(let e=72;e>=1;e--){let n=l(t,0,-e);this.crumbs.push({x:n.x,z:n.z,yaw:t.yaw,s:-e})}this.crumbs.push({x:t.x,z:t.z,yaw:t.yaw,s:0}),this.at=-44;let n=this.spawn(e,`sedan`,this.pose(this.at),Math.max(5,t.speed),7);n.beams=!0,n.label=`黑色轎車`,this.pursuer=n,this.sounds.push(`horn`),this.say(e,`後面那台黑色轎車一路閃大燈跟過來了！`,4)}pose(e){let t=this.crumbs,r=1;for(;r<t.length-1&&t[r].s<e;)r++;let i=t[r-1],a=t[r],o=n((e-i.s)/Math.max(.001,a.s-i.s),0,1);return{x:i.x+(a.x-i.x)*o,z:i.z+(a.z-i.z)*o,yaw:Math.atan2(a.x-i.x,-(a.z-i.z))}}step(e,t){let r=e.car,i=this.pursuer,a=this.crumbs.at(-1),o=Math.hypot(r.x-a.x,r.z-a.z);o>=.35&&r.speed>0&&this.crumbs.push({x:r.x,z:r.z,yaw:r.yaw,s:a.s+o});let s=this.crumbs.at(-1).s,c=s-this.at-fe-i.length/2;this.gap=c;let l=P(i).road.limit/3.6,u=n(r.speed+(c-6.5)*.5,0,l+1.6);for(let t of e.traffic.near){if(t===i||t.role===`strolling`||t.role===`parked`)continue;let e=_t(i,t,t.kind===`person`?.7:.25);e<1/0&&(u=Math.min(u,Math.max(0,(e-2.6)*.75)))}for(i.speed=n(u,i.speed-6.2*t,i.speed+2.1*t),i.speed<.05&&u<.05&&(i.speed=0),this.at=Math.min(this.at+i.speed*t,s-fe-i.length/2-2.3),i.dist+=i.speed*t,Object.assign(i,this.pose(this.at)),i.brake=u<i.speed-.05||i.speed<.1;this.crumbs.length>3&&this.crumbs[1].s<this.at-3;)this.crumbs.shift();let d=this.waiting(e),f=e.sight.status;(d||f.inJunction||e.sight.toStop<20&&e.sight.toStop>-3)&&(this.excused=e.time+4);let p=e.time>this.excused;if(c<12&&(this.threat+=t*(p&&r.kmh<3?14:p&&r.kmh<12?4:d?.5:0)),(c>20||r.kmh>=15)&&(this.threat-=t*(c>20?5:2.5)),this.threat=n(this.threat,0,100),this.peak=Math.max(this.peak,this.threat),c<15&&this.clock>this.nextHonk&&(this.nextHonk=this.clock+2.6+this.rng()*2.4,this.sounds.push(`horn`)),c<9&&r.kmh<1&&e.time-this.knocked>9&&(this.knocked=e.time,this.say(e,d?`後車的人下車拍你的車窗！車門鎖好，等綠燈再走。`:`他們下車走過來了！不要停在這裡，快走！`,4.2),this.sounds.push(`knock`)),this.violations(e).some(e=>e.title===`闖紅燈`))return this.finish(e,!1,`闖紅燈了`,`被追的時候闖紅燈，最可能的結果是被橫向來車撞上。保持冷靜，照號誌行駛，直接開往警察局。`);if(this.threat>=100)return this.finish(e,!1,`被逼停了`,`黑色轎車把你攔了下來。被跟車時不要在路邊停車或龜速行駛，持續開往警察局或人多明亮的地方，並撥打 110。`);this.arrived(e)&&this.finish(e,!0,`平安抵達警察局`,`員警走出來，黑色轎車見狀掉頭離開。你全程保持冷靜、遵守號誌，這就是最安全的應變。`,this.peak<35?3:this.peak<70?2:1)}waiting(e){let t=e.sight;return e.car.kmh<1.5&&((t.color===`red`||t.color===`yellow`)&&t.toStop<18&&t.toStop>-1.5||!!t.lead&&t.gap<9||!!t.walker||!!t.conflict||t.color===`stop`&&t.toStop<8)}view(e){let t=1-this.threat/100;return{line:`開往`+this.arrivedTitle+` · 後車相距 `+Math.max(0,Math.round(this.gap))+` m`,meters:[{label:`危險程度`,value:t,tone:pn(t,.55,.3),text:Math.round(this.threat)+`%`}],alarm:this.threat>65||this.gap<8&&e.car.kmh<2}}hint(e){let t=e.car;if(t.gear===`D`){if(t.kmh<6&&this.gap<12&&e.time>this.excused)return{urgent:!0,hint:mn(`chaseGo`,`不要停在這裡！確認前方安全，穩穩開走，繼續往警察局。`,[`W`],`danger`,`不要停，穩穩開走。`)};if(t.kmh>4)return{urgent:!1,hint:mn(`chaseCalm`,`後車緊跟在後。保持冷靜，照號誌和速限，依導航開往警察局。`,[],`caution`,`保持冷靜，照號誌開。`)}}}},tsunami:class extends yn{water=0;speed=5;base=5;margin=200;ready(e){let t=e.car,r;if(e.sight.status.inJunction||t.z<-290||Math.cos(t.yaw)<-.3)return!1;for(let t of y){if(t.south.id!==`yingcai`)continue;let n=hn(e,t);n&&(!r||n.time<r.time)&&(r=n)}return r?(this.destination={title:`東邊避難高地`,goal:r.j},this.water=Math.min(482,t.z+140),this.base=n((this.water-r.j.z)/(r.time+15),3,6),!0):!1}begin(e){super.begin(e),this.sounds.push(`alert`),this.say(e,`【國家級警報】海嘯警報！請立即往高處避難！`,5)}step(e,t){this.speed=n(this.base+(this.margin-130)*.03,2.8,8.5),this.water-=this.speed*t;let r=e.car,i=r.z+Math.abs(Math.cos(r.yaw))*r.length/2+Math.abs(Math.sin(r.yaw))*r.width/2,a=this.margin;if(this.margin=this.water-i,a>=60&&this.margin<60&&this.say(e,`海水就在後面！別慌，順著路線往東開！`),this.margin<=0)return this.finish(e,!1,`海水追上了`,`海嘯的推進比想像中快。聽到警報要立刻往內陸高處移動，不要回頭看海；路上嚴重壅塞時，棄車往高處跑可能更快。`);this.arrived(e)&&this.finish(e,!0,`抵達避難高地`,`你在海水追上之前抵達了高地。和海水相距 `+Math.round(this.margin)+` 公尺。記得：警報解除前都不要回到低窪地區。`,this.margin>105?3:this.margin>55?2:1)}effects(){return{flood:this.water}}view(){let e=n(this.margin/150,0,1);return{line:`往東開到`+this.arrivedTitle,meters:[{label:`與海水距離`,value:e,tone:pn(e,.45,.22),text:Math.max(0,Math.round(this.margin))+` m`}],alarm:this.margin<45}}hint(e){if(e.car.kmh>3)return{urgent:!1,hint:mn(`tsunamiGo`,`海水從西邊湧來。依導航往東開，路口照樣要看號誌和行人。`,[],`caution`,`往東開，注意路口。`)}}},ambulance:class extends yn{amb;road;dir=1;along=0;lateral=0;passLateral=0;phase=`chase`;blocked=0;leftAt=0;yielded=!1;signalled=!1;ready(e){let t=e.car,n=e.sight.status;if(t.kmh<12||n.inJunction||t.dir<0||oe(t,n.road,-n.dir)<80)return!1;for(let n of e.traffic.near){if(n.role===`parked`||n.role===`strolling`||n.kind===`person`)continue;let e=u(t,n);if(e.forward<-2&&e.forward>-82&&Math.abs(e.right)<2.6)return!1}return!0}begin(e){super.begin(e);let t=e.car,n=e.sight.status;this.road=n.road,this.dir=n.dir,this.lateral=n.lateral,this.along=A(t,n.road)-M(n.road,n.dir)*68;let r=this.spawn(e,`compact`,O(this.road,this.along,this.dir,this.lateral),15,0);r.siren=!0,r.label=`救護車`,this.amb=r,this.sounds.push(`siren`),this.say(e,`「嗚咿——嗚咿——」後面有救護車！`,4)}place(){let e=this.amb;Object.assign(e,O(this.road,this.along,this.dir,this.lateral))}end(e){let t=this.amb;t&&this.phase===`leave`&&u(e.car,t).forward>12&&(this.agents=this.agents.filter(e=>e!==t),Object.assign(t,{role:`background`,road:this.road,dir:this.dir,cruise:12.5,siren:!1,stopId:``,stopped:0})),super.end(e)}step(e,t){let r=e.car,i=this.amb,a=e.sight.status,o=M(this.road,this.dir),s=a.road===this.road&&a.dir===this.dir,c=A(r,this.road),l=(c-this.along)*o-fe-i.length/2;(r.indicator===1||r.hazard)&&(this.signalled=!0);let u=a.road.lanes===2?a.lateral>=3.7:a.lateral>=2.4,d=s&&!a.inJunction&&r.kmh<22&&(u||r.kmh<3);d&&(this.yielded=!0);let f=this.phase===`chase`?15:12.5;if(this.phase===`chase`?!s||l>60&&this.clock>20?(this.phase=`leave`,this.leftAt=this.clock):l<26&&(d||Math.abs(a.lateral-this.lateral)>2.75?(this.phase=`pass`,this.passLateral=a.road.lanes===2?a.lateral>=3.7?1.72:-1.9:Math.min(.25,a.lateral-1.9)):(f=Math.max(0,Math.min(f,r.speed+(l-9)*.6)),l<15&&(this.blocked+=t))):this.phase===`pass`&&(this.lateral+=n(this.passLateral-this.lateral,-1.5*t,1.5*t),-l>8+r.length&&(this.phase=`leave`,this.leftAt=this.clock)),this.phase===`leave`&&s){let e=a.road.lanes===2?1.92:2.04;-l>r.length+5&&(this.lateral+=n(e-this.lateral,-1.2*t,1.2*t))}for(let t of e.traffic.near){if(t===i||t.role===`strolling`||t.role===`parked`)continue;let e=_t(i,t,.3);e<1/0&&(f=Math.min(f,Math.max(0,(e-3)*.8)))}if(this.phase===`chase`&&l<4&&(f=Math.min(f,r.speed)),i.speed=n(f,i.speed-6*t,i.speed+2.4*t),this.along+=o*i.speed*t,i.dist+=i.speed*t,i.brake=f<i.speed-.1,this.place(),this.blocked>7)return this.finish(e,!1,`擋住了救護車`,`救護車在你後面鳴笛超過 7 秒。聽到警笛就要打右方向燈、靠右減速或停車，讓它從左側通過。每一秒都可能攸關病患的性命。`);if((this.phase===`leave`||this.clock>50)&&(this.along*o-c*o>30||!s||this.clock-this.leftAt>7||this.clock>50)){let t=this.yielded?this.signalled?3:2:1;this.finish(e,!0,this.yielded?`讓出了救命通道`:`救護車通過了`,this.yielded?`你及時靠右減速，救護車順利通過。`+(this.signalled?`也記得打了右方向燈，讓救護車知道你的意圖。`:`下次記得同時打右方向燈。`):`救護車繞過去了，但你沒有明顯靠右減速。聽到警笛要主動讓道。`,t)}}view(e){let t=this.amb,n=M(this.road,this.dir),r=(A(e.car,this.road)-this.along)*n-fe-t.length/2,i=1-this.blocked/7;return{line:this.phase===`chase`?r>0?`救護車在後方 `+Math.round(r)+` m`:`救護車正在超越`:`救護車已通過`,meters:[{label:`讓道時間`,value:i,tone:pn(i,.6,.3),text:this.blocked>0?Math.ceil(7-this.blocked)+` 秒`:`—`}],alarm:this.blocked>2}}hint(e){if(this.phase!==`chase`)return;let t=e.car,n=e.sight.status,r=n.road.lanes===2?n.lateral>=3.7:n.lateral>=2.4;return n.inJunction?{urgent:!0,hint:mn(`ambJunction`,`先平順通過路口，不要在路口內停下，出路口再靠右讓道。`,[],`caution`)}:t.indicator!==1&&!t.hazard?{urgent:!0,hint:mn(`ambSignal`,`後方救護車！打右方向燈，準備靠右讓道。`,[`E`],`danger`,`救護車！打右燈靠右。`)}:r?t.kmh>20?{urgent:!0,hint:mn(`ambSlow`,`靠右了，再放慢速度，讓救護車超越。`,[`S`],`caution`,`減速讓它過。`)}:{urgent:!0,hint:mn(`ambWait`,`很好，保持靠右慢行，等救護車通過。`,[],`good`)}:{urgent:!0,hint:mn(`ambRight`,n.road.lanes===2?`確認右後方，換到外側車道讓救護車從左邊過。`:`輕點 D 靠右一點，讓出左側空間。`,[`D`],`danger`,`靠右讓道。`)}}},quake:class extends yn{shake=0;duration=17;safe=0;braked=!1;ready(e){let t=e.car,n=e.sight.status;return t.kmh>=12&&!n.inJunction&&t.dir>0&&e.sight.toStop>12}begin(e){super.begin(e),e.traffic.calm=!0,this.sounds.push(`alert`,`rumble`),this.say(e,`【地震速報】強烈搖晃！保持冷靜！`,4.5)}step(e,t){let n=e.car,r=this.clock;this.shake=r<1.4?r/1.4:r<this.duration-3?1:Math.max(0,(this.duration-r)/3),n.gust=this.shake*.085*Math.sin(r*7.3)*Math.sin(r*2.1+1),n.brake>.85&&n.kmh>28&&!this.braked&&(this.braked=!0,e.note(`地震時急煞`,`急煞容易被後車追撞，也可能失去控制。握穩方向盤，漸進減速。`,4,void 0,30));let i=_n(e),a=e.sight.status;if(n.kmh<.3&&a.inJunction)return this.finish(e,!1,`停在路口中央`,`地震時停在路口，會擋住救災車輛，也容易被其他車撞上。先駛離路口，再靠右停車。`);if(r>7&&n.kmh>25)return this.finish(e,!1,`搖晃中還在高速行駛`,`強震時繼續高速行駛很危險，路面、橋樑和號誌都可能受損。立即平穩減速，打警示燈靠右停車。`);let o=i.stopped&&i.right&&i.clear&&n.hazard&&n.gear===`P`;if(this.safe=o?this.safe+t:0,r>=this.duration&&this.safe>.5)return this.finish(e,!0,`安全避難停車`,`搖晃停止了。你平穩減速、打了警示燈，並在路邊停妥排入 P 檔。確認路況、關閉警示燈後再小心出發。`,this.braked?2:3);if(r>this.duration+9){let t=[!i.stopped&&`停車`,!i.right&&`靠右`,!n.hazard&&`警示燈`,n.gear!==`P`&&`排入 P 檔`].filter(Boolean).join(`、`);return this.finish(e,!1,`沒有完成避難停車`,`搖晃結束時還沒做到：`+t+`。地震時要盡快在路邊安全處停車，避免成為下一個事故。`)}}end(e){super.end(e),e.traffic.calm=!1,e.car.gust=0,this.shake=0}effects(){return{shake:this.shake}}view(e){let t=e.car,n=_n(e),r=[t.kmh<.3,n.right&&n.clear,t.hazard,t.gear===`P`],i=r.filter(Boolean).length;return{line:this.shake>.05?`地震中！`+[`平穩減速`,`靠右停車`,`打警示燈`,`排入 P 檔`].filter((e,t)=>!r[t]).join(` · `):`搖晃停止，保持 P 檔`,timer:Math.max(0,this.duration-this.clock),meters:[{label:`避難步驟`,value:i/4,tone:i===4?`good`:i>=2?`warn`:`danger`,text:i+` / 4`}],alarm:this.shake>.5&&t.kmh>10}}hint(e){let t=e.car,n=_n(e);return e.sight.status.inJunction&&t.kmh<8?{urgent:!0,hint:mn(`quakeJunction`,`不要停在路口內！慢慢駛離路口再靠右。`,[`W`],`danger`)}:t.kmh>30?{urgent:!0,hint:mn(`quakeEase`,`地震！握穩方向盤，鬆開油門，平穩減速，不要急煞。`,[`Shift`,`S`],`danger`,`地震！握穩方向盤，慢慢減速。`)}:!n.right&&t.kmh>1?vn(e,`quake`):t.kmh>.3?{urgent:!0,hint:mn(`quakeStop`,`按住 Shift 輕踩煞車，平穩停下。`,[`Shift`,`S`],`caution`,`平穩停車。`)}:t.hazard?t.gear===`P`?{urgent:!0,hint:mn(`quakeWait`,`保持冷靜，留在車內，等搖晃停止。注意掉落物。`,[],`good`)}:{urgent:!0,hint:mn(`quakePark`,`踩住煞車，按 1 排入 P 檔。`,[`S`,`1`],`caution`,`排入 P 檔。`)}:{urgent:!0,hint:mn(`quakeHazard`,`停住了，按 O 打開警示燈，提醒其他車輛。`,[`O`],`caution`,`打開警示燈。`)}}},blowout:class extends yn{hard=!1;safe=0;ready(e){let t=e.car,n=e.sight.status;return t.kmh>=23&&!n.inJunction&&t.dir>0&&e.sight.toStop>42&&Math.abs(Math.sin(t.yaw-n.heading))<.08}begin(e){super.begin(e),this.noAssist=!0,this.sounds.push(`bang`),this.say(e,`「砰！」右前輪爆胎了！`,3.5)}step(e,t){let n=e.car,r=n.brake>.72&&n.kmh>25;r&&!this.hard&&(this.hard=!0,e.note(`爆胎時急煞`,`爆胎後急煞會讓車頭猛偏甚至打滑。先握穩方向，鬆油門讓車慢下來，再輕踩煞車。`,5,void 0,40)),n.pull=n.kmh>.5?.008+3e-4*n.kmh+(r?.02:0):0,n.drag=.85;let i=_n(e);if(this.violations(e).some(e=>e.title===`越過雙黃線`))return this.finish(e,!1,`偏進對向車道`,`爆胎後車頭被拉偏，越過了雙黃線。發生爆胎時要雙手握穩、及早修正，讓車保持在自己的車道。`);let a=i.stopped&&i.right&&i.clear&&n.hazard&&n.gear===`P`;if(this.safe=a?this.safe+t:0,this.safe>1)return this.finish(e,!0,`安全靠邊停車`,`你穩住了車頭、漸進減速，打了警示燈並在路邊停妥。接下來在車後擺放三角警示牌，等待救援或換上備胎。`,this.hard?2:3);if(this.clock>45)return this.finish(e,!1,`沒有及時靠邊`,`爆胎後繼續行駛會傷到輪圈，也讓車子更難控制。穩住方向後要盡快打警示燈，靠右停車。`)}end(e){super.end(e),e.car.pull=0,e.car.drag=0}view(e){let t=e.car,n=_n(e),r=[t.kmh<.3,n.right&&n.clear,t.hazard,t.gear===`P`],i=r.filter(Boolean).length;return{line:`穩住車頭 · `+[`減速停車`,`靠右`,`警示燈`,`P 檔`].filter((e,t)=>!r[t]).join(` · `),meters:[{label:`處理步驟`,value:i/4,tone:i===4?`good`:i>=2?`warn`:`danger`,text:i+` / 4`}],alarm:t.kmh>30}}hint(e){let t=e.car,n=_n(e),r=e.sight.status;if(t.kmh>3&&t.steerInput>-.05&&r.lateral>(r.road.lanes===2?5.9:2.6))return{urgent:!0,hint:mn(`blowSteer`,`車頭往右偏！輕點 A 往左修正，穩住方向，不要急煞。`,[`A`],`danger`,`往左修正，別急煞。`)};if(t.kmh>22)return{urgent:!0,hint:mn(`blowEase`,`鬆開油門，讓車速慢慢降下來。現在不要急踩煞車。`,[],`caution`,`鬆油門，慢慢減速。`)};if(!n.right&&t.kmh>1)return vn(e,`blow`);if(t.kmh>.3)return{urgent:!0,hint:mn(`blowStop`,`按住 Shift 輕踩煞車，在路邊停穩，避開路口。`,[`Shift`,`S`],`caution`,`輕踩煞車，停穩。`)};if(!t.hazard)return{urgent:!0,hint:mn(`blowHazard`,`按 O 打開警示燈，提醒後方來車。`,[`O`],`caution`)};if(t.gear!==`P`)return{urgent:!0,hint:mn(`blowPark`,`停穩了。踩住煞車，按 1 排入 P 檔。`,[`S`,`1`],`caution`,`排入 P 檔。`)}}},typhoon:class extends yn{previous=`sun`;gust=0;nextGust=3;gustDir=1;over=0;fast=!1;lit=!1;ready(e){let t=e.car,n=e.sight.status;if(e.weather===`night`||n.inJunction||t.dir<0||e.sight.toStop<80||t.kmh<4)return!1;let r=gn(e,300,650,this.rng);return r?(this.destination={title:`避難所`,goal:r.j},!0):!1}begin(e){super.begin(e),this.previous=e.weather,e.weather=`rain`;let t=e.car,n=e.sight.status,r=A(t,n.road),i=M(n.road,n.dir),a=n.road.lanes===2?Math.max(4.6,n.lateral):3.62,o=r+i*52;this.spawn(e,`sign`,O(n.road,o,n.dir,a),0,0);for(let[t,r]of[[-9,.3],[-6,.12]])this.spawn(e,`cone`,O(n.road,o+i*t,n.dir,a+r),0,0);this.sounds.push(`wind`),this.say(e,`風雨突然變大了！前面好像有招牌被吹落。`,4.2)}step(t,n){let r=t.car;if(this.clock>this.nextGust&&this.gust<=0&&(this.gust=1.7,this.gustDir=this.rng()<.5?-1:1,this.nextGust=this.clock+4.5+this.rng()*4,r.kmh>5&&this.say(t,`一陣強風！穩住方向。`,2.4),this.sounds.push(`gust`)),r.gust=this.gust>0?this.gustDir*.075*Math.sin(e*(1.7-this.gust)/1.7):0,this.gust=Math.max(0,this.gust-n),r.headlights&&r.wipers&&this.clock<14&&(this.lit=!0),this.over=r.kmh>42?this.over+n:Math.max(0,this.over-n),this.over>4&&!this.fast&&(this.fast=!0,t.note(`風雨中車速過快`,`強風豪雨時視線差、路面濕滑，請把車速降到 40 km/h 以下。`,6,`rain`,30)),r.kmh>56)return this.finish(t,!1,`風雨中開太快`,`颱風天路面濕滑、陣風又強，這個速度很容易失控。請降低車速、雙手握穩方向盤。`);this.arrived(t)&&this.finish(t,!0,`平安抵達避難所`,`阿嬤上車後一直說「好險有你」。你在風雨中放慢車速、繞過掉落物，平安抵達。`,this.lit&&!this.fast?3:2)}end(e){super.end(e),e.weather=this.previous,e.car.gust=0}effects(){return{wind:.45+(this.gust>0?Math.sin(e*(1.7-this.gust)/1.7):0)}}view(e){let t=e.car,r=n(1-(t.kmh-30)/20,0,1);return{line:(t.headlights&&t.wipers?``:`先開頭燈 L 與雨刷 K · `)+`依導航前往`+this.arrivedTitle,meters:[{label:`車速 / 40 限`,value:r,tone:t.kmh>42?`danger`:t.kmh>36?`warn`:`good`,text:Math.round(t.kmh)+` km/h`}],alarm:t.kmh>45}}hint(e){let t=e.car;if(!t.headlights||!t.wipers)return{urgent:!0,hint:mn(`stormLights`,`風雨很大，先開頭燈（L）和雨刷（K）。`,[...t.headlights?[]:[`L`],...t.wipers?[]:[`K`]],`caution`)};if(t.kmh>40)return{urgent:!0,hint:mn(`stormSlow`,`風雨中把車速降到 40 km/h 以下，拉大車距。`,[`S`],`caution`,`放慢，40 以下。`)};let n=this.agents.find(e=>e.kind===`sign`);if(n){let e=u(t,n);if(e.forward>0&&e.forward<45&&Math.abs(e.right)<3)return{urgent:!0,hint:mn(`stormDebris`,`前方路面有掉落的招牌！減速，確認左後方安全後從左側繞過。`,[`S`,`Q`],`caution`,`前面有招牌，減速繞過。`)}}if(this.gust>0&&t.kmh>5)return{urgent:!0,hint:mn(`stormGust`,`陣風把車身吹偏了，輕點方向鍵修正，不要猛打方向。`,[],`caution`)}}},wrongway:class extends yn{other;road;dir=1;along=0;start=0;lateral=0;swerve=-1;slowest=999;ahead=94;ready(e){let t=e.car,n=e.sight.status;if(t.kmh<15||n.inJunction||t.dir<0||e.sight.toStop<60)return!1;this.ahead=Math.min(94,e.sight.toStop-4);for(let n of e.traffic.visible){if(n.role===`parked`||n.role===`strolling`||n.kind===`person`)continue;let e=u(t,n);e.forward>-2&&e.right>-5.6&&e.right<2&&(this.ahead=Math.min(this.ahead,e.forward-12))}return this.ahead>=52}begin(e){super.begin(e);let t=e.car,n=e.sight.status;this.road=n.road,this.dir=n.dir,this.start=this.lateral=n.lateral,this.along=A(t,n.road)+M(n.road,n.dir)*this.ahead;let r=this.spawn(e,`sedan`,this.pose(),8.6,4);r.beams=!0,r.label=`逆向車`,this.other=r,this.say(e,`前面有車逆向衝過來！`,3.5),this.sounds.push(`horn`)}pose(){let t=O(this.road,this.along,this.dir,this.lateral);return{...t,yaw:t.yaw+e}}step(e,t){let r=e.car,i=this.other,a=u(r,i);this.swerve<0&&a.forward<23+r.speed*1.15&&(this.swerve=this.clock);let s=.42*Math.sin(this.clock*1.9);this.lateral=this.swerve<0?this.start+s:this.start+s*(1-o((this.clock-this.swerve)/.6))-3.7*o((this.clock-this.swerve)/1.35);let c=8.6;for(let t of e.traffic.near){if(t===i||t.role===`strolling`||t.role===`parked`||t===e.car)continue;let n=_t(i,t,.3);n<1/0&&(c=Math.min(c,Math.max(0,(n-3)*.8)))}i.speed=n(c,i.speed-6*t,i.speed+2*t),this.along-=M(this.road,this.dir)*i.speed*t,i.dist+=i.speed*t,Object.assign(i,this.pose()),i.brake=i.speed<c-.1,a.forward<32&&(this.slowest=Math.min(this.slowest,r.kmh));let l=e.sight.status;if(a.forward<34&&a.forward>-4&&l.road===this.road&&l.lateral<this.start-1.35)return this.finish(e,!1,`往左閃很危險`,`逆向車最後一刻也會往它的右邊（你的左邊）閃。往左閃等於迎面撞上去。遇到逆向車要減速、靠右，必要時停車。`);if(a.forward<-9){if(this.slowest>32)return this.finish(e,!1,`沒有減速`,`逆向車擦身而過時，你的車速還有 `+Math.round(this.slowest)+` km/h。它隨時可能再偏回來，看到逆向車要立即鬆油門、煞車並靠右。`);let t=this.slowest<=16?3:this.slowest<=25?2:1;this.finish(e,!0,`避開了逆向車`,this.slowest<=16?`你及早減速、守在右側，逆向車從左邊擦身而過。事後記得撥 110 通報。`:`逆向車過去了，但你會車時還有 `+Math.round(this.slowest)+` km/h。看到逆向車要更早鬆油門減速。`,t)}else this.clock>30&&this.finish(e,!0,`逆向車離開了`,`逆向車轉進了其他路口。事後記得撥 110 通報它的位置。`,2)}view(e){let t=u(e.car,this.other),r=n((t.forward-10)/80,0,1);return{line:t.forward>0?`逆向車距離 `+Math.max(0,Math.round(t.forward-fe*2))+` m`:`逆向車已通過`,meters:[{label:`你的車速`,value:n(1-e.car.kmh/45,0,1),tone:e.car.kmh>30?`danger`:e.car.kmh>18?`warn`:`good`,text:Math.round(e.car.kmh)+` km/h`}],alarm:t.forward>0&&r<.5}}hint(e){let t=e.car,n=e.sight.status;if(!(u(t,this.other).forward<0))return n.lateral<this.start-.6?{urgent:!0,hint:mn(`wrongLeft`,`不要往左！逆向車會往你的左邊閃。輕點 D 回到右側。`,[`D`,`S`],`danger`,`不要往左，靠右！`)}:t.kmh>18?{urgent:!0,hint:mn(`wrongSlow`,`逆向車！立刻鬆油門煞車，往右靠。`,[`S`,`D`],`danger`,`逆向車！煞車靠右！`)}:{urgent:!0,hint:mn(`wrongHold`,`保持右側慢行，必要時停車，等逆向車過去。`,[`S`],`caution`)}}}};function xn(e,t){return new bn[e](e,t)}var Sn=class{active;pending;finished;forced;nextAt=5;count=0;seed;turn=0;constructor(e){this.seed=e}get waiting(){return!!this.forced&&!this.pending&&!this.active&&!this.finished}get pendingInfo(){return dn.find(e=>e.id===this.forced)}arm(e,t=4){!this.active&&!this.pending&&(this.nextAt=e.time+t)}force(e,t,n=3){this.forced=t,this.finished=void 0,this.nextAt=e.time+n}step(e,t){let n=this.active;if(n){n.clock+=t,n.step(e,t),n.outcome&&(n.end(e),this.finished=n,this.active=void 0);return}if(this.pending||this.finished||!e.settings.emergency&&!this.forced||!e.started||e.time<this.nextAt||e.car.gear===`P`||e.traffic.opening||e.traffic.agents.some(e=>e.role===`event`||e.role===`pedestrian`))return;let r=this.forced?[this.forced]:fn.map((e,t)=>fn[(this.turn+t)%fn.length]);for(let t of r){let n=xn(t,this.seed+this.count*977+t.length);if(n.ready(e)){this.pending=n,this.turn=(fn.indexOf(t)+1)%fn.length;return}}this.nextAt=e.time+.5}accept(e){let t=this.pending;t&&(this.pending=void 0,this.forced=void 0,this.count++,t.begin(e),this.active=t)}skip(e){this.pending=void 0,this.forced=void 0,this.nextAt=e.time+18}dismiss(e){this.finished=void 0,this.nextAt=e.time+20}interrupt(e){let t=this.active;t&&(t.interrupt(e),t.end(e),this.finished=t,this.active=void 0)}abort(e){this.active?.end(e),this.active=this.pending=this.finished=void 0,this.forced=void 0}},Cn=class{car;traffic;settings;trial;journey;director;weather;time=0;started=!1;result;notes=[];sight;score=100;history=[];lastRecord=-1;lastScan=-1;wait;over=0;wrong=0;tail=0;lastLane=-1;lastRoad=``;recentLight=0;signaledAt=-1;previousIndicator=0;laneBlinkUntil=0;headingSnap;turningStart;constructor(e,t,n=816){this.settings=e;let r=ln(t);this.weather=r?.weather??e.weather,this.car=new he(r?.start??ce[e.area].start),this.car.gear=r?r.gear??`D`:`P`,this.weather!==`sunset`&&(this.weather!==`rain`&&this.weather!==`night`||r)||(this.car.headlights=!0),this.weather===`rain`&&!r&&(this.car.wipers=!0,this.car.lastSweep=0),this.traffic=new vt(this.car,e,t,n),r?this.trial=new tn(r,this.traffic):this.director=new Sn(n),this.traffic.collect(this.car),this.sight=this.scan(),this.record()}lightAt=(e,t,n=this.time)=>this.trial?.light(e,t,n)??te(e,t,n);get completed(){return!!this.result}setDestination(e){this.trial||this.result||(this.journey=e?new Ce(e,this.car,this.sight):void 0)}get stopRequired(){return this.sight.color===`stop`&&!(this.wait&&this.sight.nav?.junction===this.wait.approach.junction&&this.wait.stopped)}get observed(){let e=this.wait?.scanStart??1/0;return{left:this.car.lookLeft>=e,right:this.car.lookRight>=e}}get stopDistance(){let e=Math.abs(this.car.speed);return .9*e+e*e/(this.weather===`rain`?4.8:7.2)+1.5}scan(){let e=this.car,t=P(e),{road:n,dir:r}=t,i=ee(e,n,r),o={nav:i,status:t,color:i?this.lightAt(i.junction,n):void 0,toStop:i?i.stop-fe:1/0,gap:1/0,remaining:oe(e,n,r)-fe};for(let c of this.traffic.near){if(c.role===`strolling`)continue;let l=u(e,c);if(c.kind===`person`){l.forward>0&&l.forward<58&&Math.abs(l.right)<n.half+Math.abs(t.lateral)+.7&&c.dist<c.end-.55&&(o.walker=c);continue}let d=_t(e,c,.045);if(d<o.gap&&Math.abs(a(c.yaw,e.yaw))<1.35&&l.forward>.9&&(o.gap=d,o.lead=c),c.role!==`parked`){if(i&&c.road===n&&c.dir===-r&&e.indicator===-1){let t=u({...i.junction,yaw:i.heading},c),n=i.cross.half+c.length/2;t.forward>-n&&t.forward<n+2+3.5*c.speed&&(c.speed>.3||t.forward<n+1)&&(!o.oncoming||s(c,e)<s(o.oncoming,e))&&(o.oncoming=c)}if(l.forward>-15&&l.forward<6&&Math.cos(c.yaw-e.yaw)>.3&&(l.right>.9&&l.right<4.9&&(o.nearRight=c),l.right<-.9&&l.right>-4.9&&(o.nearLeft=c)),i&&l.forward>0&&s(c,i.junction)<16){let t=Math.sin(c.yaw-e.yaw);Math.abs(t)>.75&&l.right*t<c.length/2+1.2&&(c.speed>.26||Math.abs(l.right)<n.half+1.2)&&(!o.conflict||s(e,c)<s(e,o.conflict))&&(o.conflict=c)}}}return o}get recommended(){if(this.trial)return;let e;for(let t of this.notes)t.practice&&t.cost>=(e?.cost??0)&&(e=t);return ln(e?.practice)}note(e,t,n,r,i=8){this.notes.some(t=>t.title===e&&this.time-t.time<i)||(this.notes.push({title:e,detail:t,cost:n,time:this.time,practice:r}),this.score=Math.max(0,this.score-n),this.notes.length>50&&this.notes.shift())}obstacle(){let e=this.car,t=a(e.yaw,this.sight.status.heading),n=e.indicator||(Math.abs(e.steering)>.025?Math.sign(e.steering):Math.abs(t)>.17?Math.sign(t):0),r=n<0?`left`:n>0?`right`:`light`;if(e.hitCurb)return H(`碰到路緣或路障`,`按「回看」切換俯視，觀察車頭外側與後輪內側的空間。放慢速度，再試一次。`,e.gear===`R`?`reverse`:r);for(let t of this.traffic.near)if(!(Math.abs(e.x-t.x)>9||Math.abs(e.z-t.z)>9||t.role===`strolling`)){if(t.door&&f(e,gt(t)))return H(`碰到打開的車門`,`留意剛停下的車。先減速，必要時停車，確認車門與人都離開行駛範圍再走。`,`door`);if(f(e,t,-.025)){let i=e.gear===`R`?`reverse`:t.kind===`person`?this.weather===`night`?`night`:this.sight.color===`green`?`green`:`pedestrian`:t.role===`parked`?`door`:t.kind===`scooter`?n>0?`right`:`cutin`:t.kind===`cone`?`merge`:this.sight.status.inJunction?n?r:`market`:n?`merge`:this.weather===`rain`?`rain`:`braking`,a=ln(i).tip;return H(`碰到`+(t.role===`parked`?`停放的`:``)+ut[t.kind],a,i)}}}rules(e){let t=this.car,n=this.sight,r=n.status,i=this.trial;if(!i&&(this.weather===`rain`||this.weather===`night`)&&!t.headlights&&t.kmh>3&&this.note(`記得開啟頭燈`,`夜間或雨中行駛要開頭燈，讓其他用路人看見你。`,5,this.weather,17),t.kmh>r.road.limit+.8){if(this.over+=e,this.over>.8&&(this.note(`超過速限`,`目前路段速限 `+r.road.limit+` km/h，請鬆開油門。`,8,`light`),i&&(this.over>2||t.kmh>r.road.limit+7)))return H(`超過練習路段速限`,`注意路旁速限標誌，先放鬆油門再平順煞車。`)}else this.over=0;if(t.indicator&&(t.indicator!==this.previousIndicator&&(this.signaledAt=this.time),this.previousIndicator=t.indicator,this.laneBlinkUntil=this.time+.55),this.time>this.laneBlinkUntil&&(this.previousIndicator=0),r.lateral<.7&&!r.inJunction&&t.speed>.5&&!i?.mayCross){if(this.wrong+=e,this.wrong>.42&&(this.note(`越過雙黃線`,`請靠道路右側順向行駛，避免侵入對向車道。`,14,`merge`),i&&this.wrong>1))return H(`駛入對向車道`,`轉彎後朝正確的順向車道回正。`)}else this.wrong=0;if(r.road.id===this.lastRoad&&this.lastLane!==r.lane&&!r.inJunction&&t.dir>0&&!P({...t.rear,yaw:t.yaw}).inJunction&&!P({...t.nose,yaw:t.yaw}).inJunction){let e=r.lane>this.lastLane?1:-1;this.previousIndicator===e?this.time-(e>0?t.lookRight:t.lookLeft)>7&&this.note(`記得看盲區`,`換車道前除了確認後視鏡，也要轉頭看側邊。`,3,`merge`):this.note(`換道前請先打燈`,`提前顯示方向燈，確認後視鏡與側方盲區。`,6,`merge`,4)}if(this.lastLane=r.lane,this.lastRoad=r.road.id,n.lead&&t.speed>4.5&&n.gap<t.speed*.9&&n.lead.speed>1&&!t.brake?(this.tail+=e,this.tail>1.4&&this.note(`跟車過近`,`前車突然減速時，現在的空間可能來不及停。`,5,this.weather===`rain`?`rain`:`braking`)):this.tail=0,i)return;let o=n.nav;if(o&&!r.inJunction&&t.dir>0&&o.stop-fe<56){let i=o.junction.id+o.road.id+o.direction;this.wait?.key!==i&&(this.wait={key:i,stopped:!1,scanStart:1/0,seen:!1,approach:o,time:0,red:!1,signalling:!1,nearTurn:0});let a=this.wait;t.indicator&&o.distance-o.cross.half-fe>=30&&(a.signalling=!0,a.nearTurn=t.indicator),n.toStop>=-.1&&n.toStop<5.5&&t.kmh<.4?(a.time+=e,a.time>=.52&&!a.stopped&&(a.stopped=!0,a.scanStart=this.time-a.time)):a.time=0,!a.seen&&n.toStop<-.02&&(a.seen=!0,this.turningStart={approach:o,side:r.lane,signedDirection:a.signalling&&a.nearTurn===t.indicator?t.indicator:0,hasTurned:!1},n.color===`red`&&(a.red=!0,this.note(`紅燈越線`,`紅燈時車頭不能伸過停止線，請提早減速。`,15,`light`)),n.color===`stop`&&!a.stopped?this.note(`未停車再開`,`「停」標誌前要先煞停，再確認左右來車。`,12,`market`):n.color!==`stop`||this.observed.left&&this.observed.right||this.note(`停穩後請看兩側`,`通過無號誌路口前，請確認左右都沒有來車。`,3,`market`),n.walker&&s(n.walker,o.junction)<o.cross.half+8&&this.note(`未停讓行人`,`穿越道上還有人，先停車讓行人通過。`,18,n.color===`green`?`green`:`pedestrian`)),a.red&&n.toStop<-3.65&&n.color===`red`&&(this.note(`闖紅燈`,`進入路口前請遵守號誌。`,10,`light`),a.red=!1),n.color===`green`&&(a.red=!1)}if(this.turningStart){let e=this.turningStart,n=a(t.yaw,e.approach.heading);Math.abs(n)>.72&&!e.hasTurned&&(e.hasTurned=!0,(e.signedDirection!==Math.sign(n)||this.signaledAt<0)&&this.note(`轉彎方向燈提醒`,`在距離路口 30 公尺前顯示方向燈，轉彎完成再關閉。`,6,n>0?`right`:`left`),e.approach.road.lanes===2&&(e.side===0&&n>0||e.side===1&&n<0)&&this.note(`轉彎車道不對`,`右轉先到外側，左轉先到內側，依標誌標線行駛。`,8,n>0?`right`:`left`)),s(t,e.approach.junction)>25&&(this.turningStart=void 0)}}get frame(){return{time:this.time,car:this.car,actors:this.traffic.visible,status:this.sight.status,nav:this.sight.nav,color:this.sight.color,gear:this.car.gear,look:this.car.look,route:this.journey?.route,goal:this.trial?.destination(),effects:this.director?.active?.effects()}}record(){this.lastRecord=this.time;let e=Object.assign(new he(this.car.position),this.car),t=this.sight,n=this.trial?.isFollow||this.trial?.id===`door`||this.trial?.id===`cutin`?this.trial.gap:t.gap,r=e.gear===`R`?`倒車中 ・ 查看後方與兩側`:t.walker?`行人在穿越道上`:this.trial?.id===`door`&&this.trial.actor?.door?`車門開啟中 ・ 保持間隔`:isFinite(n)&&n>=0&&n<42?`與前方車輛相隔 `+n.toFixed(1)+` 公尺`:t.toStop>=0&&t.toStop<66?`距停止線 `+t.toStop.toFixed(1)+` 公尺`:t.toStop<0&&t.toStop>-5?`車頭越線 `+Math.abs(t.toStop).toFixed(1)+` 公尺`:t.status.road.name+` ・ `+Math.round(e.kmh)+` km/h`,i={hint:lt(this),fact:r};this.history.push({...this.frame,car:e,observation:i,actors:this.traffic.visible.map(e=>e.role===`parked`?e:{...e})}),this.history.length>91&&this.history.shift()}assist(n,r){if(!this.settings.assist||this.director?.active?.noAssist||r.steer||this.car.dir<0||this.car.speed<.25){this.headingSnap=void 0;return}let i=this.car,o=Math.round(i.yaw/(e/2))*e/2,s=a(o,i.yaw);Math.abs(s)<6*t&&Math.abs(i.steering)<.085&&(this.headingSnap=o),this.headingSnap!==void 0&&Math.abs(s)<8*t&&(i.yaw+=a(this.headingSnap,i.yaw)*(1-Math.exp(-n*4.2)))}step(e,t){if(this.result)return;if(!this.started){if(!t.gas&&!t.brake&&!t.steer&&!t.emergency&&!t.look&&!t.back){this.weather===`rain`&&this.car.advanceGlass(e),this.trial?.beforeStart(this.car);return}this.started=!0}this.time+=e,this.car.step(t,e,this.time,this.weather),this.assist(e,t),this.trial?.tickAgents(this.car,this.traffic,e);let{road:n,dir:r}=this.sight.status,i=this.director?.active||this.director?.pending;this.traffic.surprises(this.car,n,r,this.time,this.lightAt,this.settings.surprises&&!i),this.traffic.step(e,this.car,this.lightAt),this.sight=this.scan(),this.journey?.advance(this.car,this.sight),this.director?.step(this,e),this.sight.color===`green`&&(this.recentLight=this.time);let a=this.obstacle();a&&this.note(a.title,a.reason,25,a.practice),this.result=a??this.rules(e)??this.trial?.judge(this.car,e),this.result&&!this.result.passed&&!a&&this.note(this.result.title,this.result.reason,12),this.result&&this.director?.interrupt(this),this.trial?.listens&&!this.result&&this.trial.hear(lt(this)),(this.result||this.time-this.lastRecord>=.097)&&this.record()}get justGreen(){return this.sight.color!==`green`&&this.time-this.recentLight<.3}get centerDeviation(){let e=this.sight.status;return e.lateral-S(e.road,e.lane)}get location(){return{...l(this.car,0,0),yaw:this.car.yaw}}};function wn(e){return globalThis.driveFiles?.[e]??`./`+e}function Tn(e){let t=[],n=new Map,r=(r,i,a)=>{e[r].time-(n.get(i)??-10)<.65||(n.set(i,e[r].time),t.push({index:r,label:i,kind:a}))},i={openingDoor:`車門開啟`,sudden:`前車急煞`,walker:`行人穿越`,sawWalker:`行人穿越`,secondWalker:`第二位行人`,cutinBrake:`機車切入`,cutIn:`機車靠近`,blind:`查看盲區`,waitRight:`右方來車`,redStop:`紅燈提醒`,marketStop:`停車提醒`,letBy:`左方來車`,waitOpposite:`對向來車`};for(let t=1;t<e.length;t++){let n=e[t],a=e[t-1],o=n.car,s=a.car,c=n.observation?.hint;c&&c.key!==a.observation?.hint.key&&(i[c.key]||c.level===`danger`)&&r(t,i[c.key]??`緊急提示`,`risk`),o.indicator&&o.indicator!==s.indicator&&r(t,o.indicator===1?`右方向燈`:`左方向燈`,`drive`),o.gear!==s.gear&&r(t,de[o.gear],`drive`),n.look>2&&a.look<=2&&r(t,`查看車後`,`look`),n.look<-.91&&a.look>=-.91&&r(t,`查看左側`,`look`),n.look>.91&&n.look<2&&(a.look<=.91||a.look>2)&&r(t,`查看右側`,`look`),o.brake>.075&&s.brake<=.075&&r(t,`開始煞車`,`brake`),!s.hold&&o.hold&&r(t,`停穩`,`stop`),s.hold&&!o.hold&&r(t,`起步`,`drive`)}return t}function En(e,t){let n=Tn(e),r=e.length-1,i=r;if(t){let t=n.findLast(e=>e.kind===`risk`)??n.findLast(e=>e.kind===`brake`),a=t?e[t.index].time-.55:e[r].time-2.5;i=e.findIndex(e=>e.time>=a)}return{index:i,playing:!1,rate:1,events:n}}function er(e){let t=!1,n=!1;for(let r of e.actors){if(r.role===`parked`||r.kind===`person`||r.kind===`cone`||Math.cos(r.yaw-e.car.yaw)<.55)continue;let i=u(e.car,r),a=Math.abs(i.right);if(!(a<.94||a>4.75||i.forward>1.1+r.length/2||i.forward<-5.2-r.length/2)&&(i.right>0?n=!0:t=!0,t&&n))break}return{left:t,right:n}}function tr(e){if(e.car.gear===`R`)return`查看後方`;let t=e.nav?e.nav.stop-fe:1/0;return t>0&&t<58&&(e.color===`red`||e.color===`yellow`||e.color===`stop`)?`距線 `+(t<10?t.toFixed(1):Math.floor(t))+` m`:``}function nr(e){let t=15,n=9,r=6.2;for(let i of e)for(let e of i.actors){if(!e.door&&e.role!==`event`&&e.role!==`pedestrian`)continue;let a=u(i.car,e);if(a.forward<-12||a.forward>23||Math.abs(a.right)>10)continue;let o=Math.min(3,e.length*.5);t=Math.max(t,a.forward+o+2.5),n=Math.max(n,o-a.forward+1.25),r=Math.max(r,Math.abs(a.right)+Math.min(2.6,e.width*.5)+1.1)}return{ahead:t,behind:n,across:r}}function rr(e,t,r,i,a,o){let s=n(i+8,0,r*.44),c=Math.min(22,r*.045),l=r-c-s,u=o?8:e.ahead,d=o?15.5:e.behind,f=Math.max(17.9,(u+d)*.5*r/l,(o?6.5:e.across)*r/t),p=n(f*a,8.5,42);return{halfHeight:p,ahead:((u-d)/2+(c-s)*f/r)*p/f}}function ir(e){let t=e.car,n=t.dir*t.length*.5,r=[];for(let n of e.actors){if(n.role===`strolling`)continue;let e=s(t,n);n.door&&e<=24&&r.push({object:gt(n),actor:n,kind:`door`}),e>16||r.push({object:n,actor:n,kind:`body`})}let i=[],a;for(let e=0;e<=42;e++){let o=e*.16,s={..._e(t,o*t.dir),width:t.width,length:t.length};if(!a){let n=r.find(e=>f(s,e.object,e.kind===`door`?0:-.025));(n||!ae(s,t.width,t.length))&&(a={index:e,pose:s,obstacle:n})}i.push({step:o,left:l(s,-t.width/2,n),right:l(s,t.width/2,n)})}return{samples:i,contact:a,doors:r.filter(e=>e.kind===`door`)}}var ar=1e3,or=1001,sr=1002,cr=1003,lr=1004,ur=1005,dr=1006,fr=1007,pr=1008,mr=1009,hr=1010,gr=1011,_r=1012,vr=1013,yr=1014,br=1015,xr=1016,Sr=1017,Cr=1018,wr=1020,Tr=35902,Er=35899,ei=1021,ti=1022,ni=1023,ri=1026,ii=1027,ai=1028,oi=1029,si=1030,ci=1031,li=1033,ui=33776,di=33777,fi=33778,pi=33779,mi=35840,hi=35841,gi=35842,_i=35843,vi=36196,yi=37492,bi=37496,xi=37488,Si=37489,Ci=37490,wi=37491,Ti=37808,Ei=37809,ea=37810,ta=37811,na=37812,ra=37813,ia=37814,aa=37815,oa=37816,sa=37817,ca=37818,la=37819,ua=37820,da=37821,fa=36492,pa=36494,ma=36495,ha=36283,ga=36284,_a=36285,va=36286,ya=2300,ba=2301,xa=2302,Sa=2303,Ca=2400,wa=2401,Ta=2402,Ea=3200,eo=`srgb`,to=`srgb-linear`,no=`linear`,ro=`srgb`,io=7680,ao=35044,oo=35048,so=2e3;function co(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function lo(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function uo(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function fo(){let e=uo(`canvas`);return e.style.display=`block`,e}var po={};function mo(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ho(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=ho(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=ho(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function go(...e){let t=e.join(` `);t in po||(po[t]=!0,U(...e))}function _o(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var vo={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},yo=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},bo=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),xo=Math.PI/180,So=180/Math.PI;function Co(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(bo[e&255]+bo[e>>8&255]+bo[e>>16&255]+bo[e>>24&255]+`-`+bo[t&255]+bo[t>>8&255]+`-`+bo[t>>16&15|64]+bo[t>>24&255]+`-`+bo[n&63|128]+bo[n>>8&255]+`-`+bo[n>>16&255]+bo[n>>24&255]+bo[r&255]+bo[r>>8&255]+bo[r>>16&255]+bo[r>>24&255]).toLowerCase()}function wo(e,t,n){return Math.max(t,Math.min(n,e))}function To(e,t){return(e%t+t)%t}function Eo(e,t,n){return(1-n)*e+n*t}function es(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ts(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ns(e,t){if(t.constructor===Float32Array)return e;let n=ts(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function rs(e,t){if(t.constructor===Float32Array)return e;let n=ts(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wo(this.x,e.x,t.x),this.y=wo(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wo(this.x,e,t),this.y=wo(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wo(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wo(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},is=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wo(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(os.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(os.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wo(this.x,e.x,t.x),this.y=wo(this.y,e.y,t.y),this.z=wo(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wo(this.x,e,t),this.y=wo(this.y,e,t),this.z=wo(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wo(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return as.copy(this).projectOnVector(e),this.sub(as)}reflect(e){return this.sub(as.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wo(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},as=new K,os=new is,ss=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return go(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(cs.makeScale(e,t)),this}rotate(e){return go(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(cs.makeRotation(-e)),this}translate(e,t){return go(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(cs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cs=new ss,ls=new ss().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),us=new ss().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ds=function(){let e={enabled:!0,workingColorSpace:to,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fs(e.r),e.g=fs(e.g),e.b=fs(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ps(e.r),e.g=ps(e.g),e.b=ps(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?no:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[to]:{primaries:t,whitePoint:r,transfer:no,toXYZ:ls,fromXYZ:us,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:eo},outputColorSpaceConfig:{drawingBufferColorSpace:eo}},[eo]:{primaries:t,whitePoint:r,transfer:ro,toXYZ:ls,fromXYZ:us,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:eo}}}),e}();function fs(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ps(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ms,hs=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ms===void 0&&(ms=uo(`canvas`)),ms.width=e.width,ms.height=e.height;let t=ms.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=uo(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fs(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fs(t[e]/255)*255):t[e]=fs(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},gs=0,_s=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gs++}),this.uuid=Co(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(vs(r[t].image)):e.push(vs(r[t]))}else e=vs(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function vs(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?hs.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var ys=0,bs=new K,xs=class e extends yo{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=or,i=or,a=dr,o=pr,s=ni,c=mr,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ys++}),this.uuid=Co(),this.name=``,this.source=new _s(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ss,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bs).x}get height(){return this.source.getSize(bs).y}get depth(){return this.source.getSize(bs).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ar:e.x-=Math.floor(e.x);break;case or:e.x=e.x<0?0:1;break;case sr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ar:e.y-=Math.floor(e.y);break;case or:e.y=e.y<0?0:1;break;case sr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xs.DEFAULT_IMAGE=null,xs.DEFAULT_MAPPING=300,xs.DEFAULT_ANISOTROPY=1;var Ss=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wo(this.x,e.x,t.x),this.y=wo(this.y,e.y,t.y),this.z=wo(this.z,e.z,t.z),this.w=wo(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wo(this.x,e,t),this.y=wo(this.y,e,t),this.z=wo(this.z,e,t),this.w=wo(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wo(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cs=class extends yo{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dr,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ss(0,0,e,t),this.scissorTest=!1,this.viewport=new Ss(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new xs({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _s(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ws=class extends Cs{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ts=class extends xs{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=cr,this.minFilter=cr,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Es=class extends xs{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=cr,this.minFilter=cr,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ec=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/tc.setFromMatrixColumn(e,0).length(),i=1/tc.setFromMatrixColumn(e,1).length(),a=1/tc.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rc,e,ic)}lookAt(e,t,n){let r=this.elements;return sc.subVectors(e,t),sc.lengthSq()===0&&(sc.z=1),sc.normalize(),ac.crossVectors(n,sc),ac.lengthSq()===0&&(Math.abs(n.z)===1?sc.x+=1e-4:sc.z+=1e-4,sc.normalize(),ac.crossVectors(n,sc)),ac.normalize(),oc.crossVectors(sc,ac),r[0]=ac.x,r[4]=oc.x,r[8]=sc.x,r[1]=ac.y,r[5]=oc.y,r[9]=sc.y,r[2]=ac.z,r[6]=oc.z,r[10]=sc.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=tc.set(r[0],r[1],r[2]).length(),o=tc.set(r[4],r[5],r[6]).length(),s=tc.set(r[8],r[9],r[10]).length();i<0&&(a=-a),nc.copy(this);let c=1/a,l=1/o,u=1/s;return nc.elements[0]*=c,nc.elements[1]*=c,nc.elements[2]*=c,nc.elements[4]*=l,nc.elements[5]*=l,nc.elements[6]*=l,nc.elements[8]*=u,nc.elements[9]*=u,nc.elements[10]*=u,t.setFromRotationMatrix(nc),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=so,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=so,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tc=new K,nc=new ec,rc=new K(0,0,0),ic=new K(1,1,1),ac=new K,oc=new K,sc=new K,cc=new ec,lc=new is,uc=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(wo(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-wo(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(wo(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-wo(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(wo(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-wo(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lc.setFromEuler(this),this.setFromQuaternion(lc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};uc.DEFAULT_ORDER=`XYZ`;var dc=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fc=0,pc=new K,mc=new is,hc=new ec,gc=new K,_c=new K,vc=new K,yc=new is,bc=new K(1,0,0),xc=new K(0,1,0),Sc=new K(0,0,1),Cc={type:`added`},wc={type:`removed`},Tc={type:`childadded`,child:null},Ec={type:`childremoved`,child:null},el=class e extends yo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fc++}),this.uuid=Co(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new uc,r=new is,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ec},normalMatrix:{value:new ss}}),this.matrix=new ec,this.matrixWorld=new ec,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mc.setFromAxisAngle(e,t),this.quaternion.multiply(mc),this}rotateOnWorldAxis(e,t){return mc.setFromAxisAngle(e,t),this.quaternion.premultiply(mc),this}rotateX(e){return this.rotateOnAxis(bc,e)}rotateY(e){return this.rotateOnAxis(xc,e)}rotateZ(e){return this.rotateOnAxis(Sc,e)}translateOnAxis(e,t){return pc.copy(e).applyQuaternion(this.quaternion),this.position.add(pc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bc,e)}translateY(e){return this.translateOnAxis(xc,e)}translateZ(e){return this.translateOnAxis(Sc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hc.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gc.copy(e):gc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_c.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hc.lookAt(_c,gc,this.up):hc.lookAt(gc,_c,this.up),this.quaternion.setFromRotationMatrix(hc),r&&(hc.extractRotation(r.matrixWorld),mc.setFromRotationMatrix(hc),this.quaternion.premultiply(mc.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(W(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cc),Tc.child=e,this.dispatchEvent(Tc),Tc.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wc),Ec.child=e,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hc.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hc.multiply(e.parent.matrixWorld)),e.applyMatrix4(hc),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cc),Tc.child=e,this.dispatchEvent(Tc),Tc.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_c,e,vc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_c,yc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};el.DEFAULT_UP=new K(0,1,0),el.DEFAULT_MATRIX_AUTO_UPDATE=!0,el.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tl=class extends el{constructor(){super(),this.isGroup=!0,this.type=`Group`}},nl={type:`move`},rl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nl)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tl;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},il={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},al={h:0,s:0,l:0},ol={h:0,s:0,l:0};function sl(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=eo){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ds.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ds.workingColorSpace){return this.r=e,this.g=t,this.b=n,ds.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ds.workingColorSpace){if(e=To(e,1),t=wo(t,0,1),n=wo(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=sl(i,r,e+1/3),this.g=sl(i,r,e),this.b=sl(i,r,e-1/3)}return ds.colorSpaceToWorking(this,r),this}setStyle(e,t=eo){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=eo){let n=il[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=eo){return ds.workingToColorSpace(cl.copy(this),e),Math.round(wo(cl.r*255,0,255))*65536+Math.round(wo(cl.g*255,0,255))*256+Math.round(wo(cl.b*255,0,255))}getHexString(e=eo){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ds.workingColorSpace){ds.workingToColorSpace(cl.copy(this),t);let n=cl.r,r=cl.g,i=cl.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ds.workingColorSpace){return ds.workingToColorSpace(cl.copy(this),t),e.r=cl.r,e.g=cl.g,e.b=cl.b,e}getStyle(e=eo){ds.workingToColorSpace(cl.copy(this),e);let t=cl.r,n=cl.g,r=cl.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(al),this.setHSL(al.h+e,al.s+t,al.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(al),e.getHSL(ol);let n=Eo(al.h,ol.h,t),r=Eo(al.s,ol.s,t),i=Eo(al.l,ol.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cl=new q;q.NAMES=il;var ll=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new q(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},ul=class extends el{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new uc,this.environmentIntensity=1,this.environmentRotation=new uc,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},dl=new K,fl=new K,pl=new K,ml=new K,hl=new K,gl=new K,_l=new K,vl=new K,yl=new K,bl=new K,xl=new Ss,Sl=new Ss,Cl=new Ss,wl=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),dl.subVectors(e,t),r.cross(dl);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){dl.subVectors(r,t),fl.subVectors(n,t),pl.subVectors(e,t);let a=dl.dot(dl),o=dl.dot(fl),s=dl.dot(pl),c=fl.dot(fl),l=fl.dot(pl),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ml)!==null&&ml.x>=0&&ml.y>=0&&ml.x+ml.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ml)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ml.x),s.addScaledVector(a,ml.y),s.addScaledVector(o,ml.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return xl.setScalar(0),Sl.setScalar(0),Cl.setScalar(0),xl.fromBufferAttribute(e,t),Sl.fromBufferAttribute(e,n),Cl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xl,i.x),a.addScaledVector(Sl,i.y),a.addScaledVector(Cl,i.z),a}static isFrontFacing(e,t,n,r){return dl.subVectors(n,t),fl.subVectors(e,t),dl.cross(fl).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dl.subVectors(this.c,this.b),fl.subVectors(this.a,this.b),dl.cross(fl).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;hl.subVectors(r,n),gl.subVectors(i,n),vl.subVectors(e,n);let s=hl.dot(vl),c=gl.dot(vl);if(s<=0&&c<=0)return t.copy(n);yl.subVectors(e,r);let l=hl.dot(yl),u=gl.dot(yl);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(hl,a);bl.subVectors(e,i);let f=hl.dot(bl),p=gl.dot(bl);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(gl,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return _l.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(_l,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(hl,a).addScaledVector(gl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tl=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(eu.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(eu.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=eu.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,eu):eu.fromBufferAttribute(r,t),eu.applyMatrix4(e.matrixWorld),this.expandByPoint(eu);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),tu.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),tu.copy(e.boundingBox)),tu.applyMatrix4(e.matrixWorld),this.union(tu)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,eu),eu.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cu),lu.subVectors(this.max,cu),nu.subVectors(e.a,cu),ru.subVectors(e.b,cu),iu.subVectors(e.c,cu),au.subVectors(ru,nu),ou.subVectors(iu,ru),su.subVectors(nu,iu);let t=[0,-au.z,au.y,0,-ou.z,ou.y,0,-su.z,su.y,au.z,0,-au.x,ou.z,0,-ou.x,su.z,0,-su.x,-au.y,au.x,0,-ou.y,ou.x,0,-su.y,su.x,0];return!fu(t,nu,ru,iu,lu)||(t=[1,0,0,0,1,0,0,0,1],!fu(t,nu,ru,iu,lu))?!1:(uu.crossVectors(au,ou),t=[uu.x,uu.y,uu.z],fu(t,nu,ru,iu,lu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,eu).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(eu).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(El[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),El[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),El[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),El[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),El[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),El[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),El[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),El[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(El)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},El=[new K,new K,new K,new K,new K,new K,new K,new K],eu=new K,tu=new Tl,nu=new K,ru=new K,iu=new K,au=new K,ou=new K,su=new K,cu=new K,lu=new K,uu=new K,du=new K;function fu(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){du.fromArray(e,a);let o=i.x*Math.abs(du.x)+i.y*Math.abs(du.y)+i.z*Math.abs(du.z),s=t.dot(du),c=n.dot(du),l=r.dot(du);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var pu=new K,mu=new G,hu=0,gu=class extends yo{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hu++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ao,this.updateRanges=[],this.gpuType=br,this.version=0,this._normalizationScale=e===void 0?void 0:ts(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mu.fromBufferAttribute(this,t),mu.applyMatrix3(e),this.setXY(t,mu.x,mu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pu.fromBufferAttribute(this,t),pu.applyMatrix3(e),this.setXYZ(t,pu.x,pu.y,pu.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pu.fromBufferAttribute(this,t),pu.applyMatrix4(e),this.setXYZ(t,pu.x,pu.y,pu.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pu.fromBufferAttribute(this,t),pu.applyNormalMatrix(e),this.setXYZ(t,pu.x,pu.y,pu.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pu.fromBufferAttribute(this,t),pu.transformDirection(e),this.setXYZ(t,pu.x,pu.y,pu.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ns(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?rs(e,this.array):Math.round(e*t)}},_u=class extends gu{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vu=class extends gu{constructor(e,t,n){super(new Uint32Array(e),t,n)}},yu=class extends gu{constructor(e,t,n){super(new Float32Array(e),t,n)}},bu=new Tl,xu=new K,Su=new K,Cu=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?bu.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xu.subVectors(e,this.center);let t=xu.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xu,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xu.copy(e.center).add(Su)),this.expandByPoint(xu.copy(e.center).sub(Su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wu=0,Tu=new ec,Eu=new el,ed=new K,td=new Tl,nd=new Tl,rd=new K,id=class e extends yo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Co(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(co(e)?vu:_u)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new ss().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tu.makeRotationFromQuaternion(e),this.applyMatrix4(Tu),this}rotateX(e){return Tu.makeRotationX(e),this.applyMatrix4(Tu),this}rotateY(e){return Tu.makeRotationY(e),this.applyMatrix4(Tu),this}rotateZ(e){return Tu.makeRotationZ(e),this.applyMatrix4(Tu),this}translate(e,t,n){return Tu.makeTranslation(e,t,n),this.applyMatrix4(Tu),this}scale(e,t,n){return Tu.makeScale(e,t,n),this.applyMatrix4(Tu),this}lookAt(e){return Eu.lookAt(e),Eu.updateMatrix(),this.applyMatrix4(Eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ed).negate(),this.translate(ed.x,ed.y,ed.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new yu(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];td.setFromBufferAttribute(n),this.morphTargetsRelative?(rd.addVectors(this.boundingBox.min,td.min),this.boundingBox.expandByPoint(rd),rd.addVectors(this.boundingBox.max,td.max),this.boundingBox.expandByPoint(rd)):(this.boundingBox.expandByPoint(td.min),this.boundingBox.expandByPoint(td.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cu);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(td.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];nd.setFromBufferAttribute(n),this.morphTargetsRelative?(rd.addVectors(td.min,nd.min),td.expandByPoint(rd),rd.addVectors(td.max,nd.max),td.expandByPoint(rd)):(td.expandByPoint(nd.min),td.expandByPoint(nd.max))}td.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)rd.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(rd));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)rd.fromBufferAttribute(a,t),o&&(ed.fromBufferAttribute(e,t),rd.add(ed)),r=Math.max(r,n.distanceToSquared(rd))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new gu(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new gu(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rd.fromBufferAttribute(e,t),rd.normalize(),e.setXYZ(t,rd.x,rd.y,rd.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new gu(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ad=new K,od=new K,sd=new ss,cd=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ad.subVectors(n,t).cross(od.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ad),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sd.getNormalMatrix(e),r=this.coplanarPoint(ad).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ld=0,ud=class extends yo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Co(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=io,this.stencilZFail=io,this.stencilZPass=io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new cd().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},dd=new K,fd=new K,pd=new K,md=new K,hd=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dd)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dd.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dd.copy(this.origin).addScaledVector(this.direction,t),dd.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){fd.copy(e).add(t).multiplyScalar(.5),pd.copy(t).sub(e).normalize(),md.copy(this.origin).sub(fd);let i=e.distanceTo(t)*.5,a=-this.direction.dot(pd),o=md.dot(this.direction),s=-md.dot(pd),c=md.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(fd).addScaledVector(pd,d),f}intersectSphere(e,t){if(e.radius<0)return null;dd.subVectors(e.center,this.origin);let n=dd.dot(this.direction),r=dd.dot(dd)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,dd)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,ne=T-P*D,F=E-ee*D,re=O-P*A,ie=k-ee*A,ae=j-P*N,oe=M-ee*N,I=ae*ie-oe*re,se=ne*oe-F*ae,ce=re*F-ie*ne;if(r){if(I<0||se<0||ce<0)return null}else if((I<0||se<0||ce<0)&&(I>0||se>0||ce>0))return null;let le=I+se+ce;if(le===0)return null;let ue=te*(I*D+se*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gd=class extends ud{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new uc,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_d=new ec,vd=new hd,yd=new Cu,bd=new K,xd=new K,Sd=new K,Cd=new K,wd=new K,Td=new K,Ed=new K,ef=new K,tf=class extends el{constructor(e=new id,t=new gd){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Td.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(wd.fromBufferAttribute(s,e),a?Td.addScaledVector(wd,r):Td.addScaledVector(wd.sub(t),r))}t.add(Td)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yd.copy(n.boundingSphere),yd.applyMatrix4(i),vd.copy(e.ray).recast(e.near),yd.containsPoint(vd.origin)===!1&&(vd.intersectSphere(yd,bd)===null||vd.origin.distanceToSquared(bd)>(e.far-e.near)**2)||(_d.copy(i).invert(),vd.copy(e.ray).applyMatrix4(_d),(n.boundingBox===null||vd.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,vd)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=rf(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=rf(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=rf(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=rf(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function nf(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ef.copy(s),ef.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ef);return c<n.near||c>n.far?null:{distance:c,point:ef.clone(),object:e}}function rf(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,xd),e.getVertexPosition(c,Sd),e.getVertexPosition(l,Cd);let u=nf(e,t,n,r,xd,Sd,Cd,Ed);if(u){let e=new K;wl.getBarycoord(Ed,xd,Sd,Cd,e),i&&(u.uv=wl.getInterpolatedAttribute(i,s,c,l,e,new G)),a&&(u.uv1=wl.getInterpolatedAttribute(a,s,c,l,e,new G)),o&&(u.normal=wl.getInterpolatedAttribute(o,s,c,l,e,new K),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new K,materialIndex:0};wl.getNormal(xd,Sd,Cd,t.normal),u.face=t,u.barycoord=e}return u}var af=class extends xs{constructor(e=null,t=1,n=1,r,i,a,o,s,c=cr,l=cr,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},of=class extends gu{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sf=new ec,cf=new ec,lf=[],uf=new Tl,df=new ec,ff=new tf,pf=new Cu,mf=class extends tf{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new of(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,df)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tl),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sf),uf.copy(e.boundingBox).applyMatrix4(sf),this.boundingBox.union(uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cu),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sf),pf.copy(e.boundingSphere).applyMatrix4(sf),this.boundingSphere.union(pf)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ff.geometry=this.geometry,ff.material=this.material,ff.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pf.copy(this.boundingSphere),pf.applyMatrix4(n),e.ray.intersectsSphere(pf)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,sf),cf.multiplyMatrices(n,sf),ff.matrixWorld=cf,ff.raycast(e,lf);for(let e=0,n=lf.length;e<n;e++){let n=lf[e];n.instanceId=i,n.object=this,t.push(n)}lf.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new of(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new af(new Float32Array(r*this.count),r,this.count,ai,br));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hf=new Cu,gf=new G(.5,.5),_f=new K,vf=class{constructor(e=new cd,t=new cd,n=new cd,r=new cd,i=new cd,a=new cd){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=so,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hf.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hf)}intersectsSprite(e){return hf.center.set(0,0,0),hf.radius=.7071067811865476+gf.distanceTo(e.center),hf.applyMatrix4(e.matrixWorld),this.intersectsSphere(hf)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_f.x=r.normal.x>0?e.max.x:e.min.x,_f.y=r.normal.y>0?e.max.y:e.min.y,_f.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_f)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yf=new ec,bf=class e{constructor(){this.coordinateSystem=so,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];yf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new vf),n[e].setFromProjectionMatrix(yf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new vf),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},xf=class extends xs{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sf=class extends xs{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cf=class extends xs{constructor(e,t,n=yr,r,i,a,o=cr,s=cr,c,l=ri,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wf=class extends Cf{constructor(e,t=yr,n=301,r,i,a=cr,o=cr,s,c=ri){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Tf=class extends xs{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ef=class e extends id{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new yu(c,3)),this.setAttribute(`normal`,new yu(l,3)),this.setAttribute(`uv`,new yu(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ep=class e extends id{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new G;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new yu(a,3)),this.setAttribute(`normal`,new yu(o,3)),this.setAttribute(`uv`,new yu(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},tp=class e extends id{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new yu(u,3)),this.setAttribute(`normal`,new yu(d,3)),this.setAttribute(`uv`,new yu(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},np=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){U(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new G:new K);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new ec;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(wo(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(wo(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},rp=class extends np{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new G){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ip=class extends rp{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ap(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var op=new K,sp=new K,cp=new ap,lp=new ap,up=new ap,dp=class extends np{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(sp.subVectors(r[0],r[1]).add(r[0]),c=sp);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(op.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=op),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),cp.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),lp.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),up.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(cp.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),lp.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),up.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(cp.calc(s),lp.calc(s),up.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fp(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function pp(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function mp(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var hp=class extends np{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(mp(e,r.x,i.x,a.x,o.x),mp(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gp=class extends np{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(mp(e,r.x,i.x,a.x,o.x),mp(e,r.y,i.y,a.y,o.y),mp(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_p=class extends np{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vp=class extends np{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yp=class extends np{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(pp(e,r.x,i.x,a.x),pp(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bp=class extends np{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(pp(e,r.x,i.x,a.x),pp(e,r.y,i.y,a.y),pp(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xp=class extends np{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new G){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(fp(o,s.x,c.x,l.x,u.x),fp(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this}},Sp=Object.freeze({__proto__:null,ArcCurve:ip,CatmullRomCurve3:dp,CubicBezierCurve:hp,CubicBezierCurve3:gp,EllipseCurve:rp,LineCurve:_p,LineCurve3:vp,QuadraticBezierCurve:yp,QuadraticBezierCurve3:bp,SplineCurve:xp}),Cp=class extends np{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Sp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Sp[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},wp=class extends Cp{constructor(e){super(),this.type=`Path`,this.currentPoint=new G,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _p(this.currentPoint.clone(),new G(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new yp(this.currentPoint.clone(),new G(e,t),new G(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new hp(this.currentPoint.clone(),new G(e,t),new G(n,r),new G(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new xp([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new rp(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Tp=class extends wp{constructor(e){super(e),this.uuid=Co(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new wp().fromJSON(n))}return this}};function Ep(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=em(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=sm(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return nm(a,o,n,s,c,l,0),o}function em(e,t,n,r,i){let a;if(i===ih(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=th(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=th(i/r|0,e[i],e[i+1],a);return a&&bm(a,a.next)&&(nh(a),a=a.next),a}function tm(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(bm(n,n.next)||ym(n.prev,n,n.next)===0)){if(nh(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function nm(e,t,n,r,i,a,o){if(!e)return;!o&&a&&fm(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?im(e,r,i,a):rm(e))t.push(c.i,e.i,l.i),nh(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=am(tm(e),t),nm(e,t,n,r,i,a,2)):o===2&&om(e,t,n,r,i,a):nm(tm(e),t,n,r,i,a,1);break}}}function rm(e){let t=e.prev,n=e,r=e.next;if(ym(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&_m(i,s,a,c,o,l,m.x,m.y)&&ym(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function im(e,t,n,r){let i=e.prev,a=e,o=e.next;if(ym(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=mm(p,m,t,n,r),v=mm(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&_m(s,u,c,d,l,f,y.x,y.y)&&ym(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&_m(s,u,c,d,l,f,b.x,b.y)&&ym(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&_m(s,u,c,d,l,f,y.x,y.y)&&ym(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&_m(s,u,c,d,l,f,b.x,b.y)&&ym(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function am(e,t){let n=e;do{let r=n.prev,i=n.next.next;!bm(r,i)&&xm(r,n,n.next,i)&&Tm(r,i)&&Tm(i,r)&&(t.push(r.i,n.i,i.i),nh(n),nh(n.next),n=e=i),n=n.next}while(n!==e);return tm(n)}function om(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&vm(o,e)){let s=eh(o,e);o=tm(o,o.next),s=tm(s,s.next),nm(o,t,n,r,i,a,0),nm(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function sm(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=em(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(hm(o))}i.sort(cm);for(let e=0;e<i.length;e++)n=lm(i[e],n);return n}function cm(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function lm(e,t){let n=um(e,t);if(!n)return t;let r=eh(n,e);return tm(r,r.next),tm(n,n.next)}function um(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(bm(e,n))return n;do{if(bm(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&gm(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Tm(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&dm(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function dm(e,t){return ym(e.prev,e,t.prev)<0&&ym(t.next,e,e.next)<0}function fm(e,t,n,r){let i=e;do i.z===0&&(i.z=mm(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,pm(i)}function pm(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function mm(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function hm(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function gm(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function _m(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&gm(e,t,n,r,i,a,o,s)}function vm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!wm(e,t)&&(Tm(e,t)&&Tm(t,e)&&Em(e,t)&&(ym(e.prev,e,t.prev)||ym(e,t.prev,t))||bm(e,t)&&ym(e.prev,e,e.next)>0&&ym(t.prev,t,t.next)>0)}function ym(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function bm(e,t){return e.x===t.x&&e.y===t.y}function xm(e,t,n,r){let i=Cm(ym(e,t,n)),a=Cm(ym(e,t,r)),o=Cm(ym(n,r,e)),s=Cm(ym(n,r,t));return!!(i!==a&&o!==s||i===0&&Sm(e,n,t)||a===0&&Sm(e,r,t)||o===0&&Sm(n,e,r)||s===0&&Sm(n,t,r))}function Sm(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Cm(e){return e>0?1:e<0?-1:0}function wm(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&xm(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Tm(e,t){return ym(e.prev,e,e.next)<0?ym(e,t,e.next)>=0&&ym(e,e.prev,t)>=0:ym(e,t,e.prev)<0||ym(e,e.next,t)<0}function Em(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function eh(e,t){let n=rh(e.i,e.x,e.y),r=rh(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function th(e,t,n,r){let i=rh(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function nh(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function rh(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ih(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var ah=class{static triangulate(e,t,n=2){return Ep(e,t,n)}},oh=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];sh(e),ch(n,e);let a=e.length;t.forEach(sh);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ch(n,t[e]);let o=ah.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function sh(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ch(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var lh=class e extends id{constructor(e=new Tp([new G(.5,.5),new G(-.5,.5),new G(-.5,-.5),new G(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new yu(r,3)),this.setAttribute(`uv`,new yu(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?uh:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new K,b=new K,x=new K}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!oh.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];oh.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||W(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new G(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new G(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let ee;if(p===0)ee=oh.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ee=oh.triangulateShape(e,t)}let te=ee.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=ee[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=ee[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=ee[e];ie(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=ee[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;F(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];F(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function F(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){oe(e),oe(t),oe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);I(o[0]),I(o[1]),I(o[2])}function ae(e,t,i,a){oe(e),oe(t),oe(a),oe(t),oe(i),oe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);I(s[0]),I(s[1]),I(s[3]),I(s[1]),I(s[2]),I(s[3])}function oe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function I(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return dh(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Sp[i.type]().fromJSON(i)),new e(r,t.options)}},uh={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new G(a,o),new G(s,c),new G(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new G(o,1-c),new G(l,1-d),new G(f,1-m),new G(h,1-_)]:[new G(s,1-c),new G(u,1-d),new G(p,1-m),new G(g,1-_)]}};function dh(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var fh=class e extends id{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new yu(p,3)),this.setAttribute(`normal`,new yu(m,3)),this.setAttribute(`uv`,new yu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ph=class e extends id{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new yu(p,3)),this.setAttribute(`normal`,new yu(m,3)),this.setAttribute(`uv`,new yu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},mh=class e extends id{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new K,f=new K,p=new K;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new yu(c,3)),this.setAttribute(`normal`,new yu(l,3)),this.setAttribute(`uv`,new yu(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hh(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(_h(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(_h(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function gh(e){let t={};for(let n=0;n<e.length;n++){let r=hh(e[n]);for(let e in r)t[e]=r[e]}return t}function _h(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vh(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function yh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ds.workingColorSpace}var bh={clone:hh,merge:gh},xh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ch=class extends ud{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xh,this.fragmentShader=Sh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hh(e.uniforms),this.uniformsGroups=vh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Ss().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new ss().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ec().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wh=class extends Ch{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Th=class extends ud{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new uc,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Eh=class extends ud{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new q(0xffffff),this.specular=new q(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new uc,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},eg=class extends ud{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new uc,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tg=class extends ud{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ea,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ng=class extends ud{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rg(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ig(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ag=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},og=class extends ag{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ca,endingEnd:Ca}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case wa:i=e,o=2*t-n;break;case Ta:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case wa:a=e,s=2*n-t;break;case Ta:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},sg=class extends ag{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},cg=class extends ag{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},lg=class extends ag{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=fg(n,t,g,y,r);i[p]=ug(x,o,_,b,m)}return i}};function ug(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function dg(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function fg(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ug(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=dg(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var pg=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=rg(t,this.TimeBufferType),this.values=rg(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rg(e.times,Array),values:rg(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ig(e.settings)&&(n.settings={inTangents:rg(e.settings.inTangents,Array),outTangents:rg(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new og(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case ba:t=this.InterpolantFactoryMethodLinear;break;case xa:t=this.InterpolantFactoryMethodSmooth;break;case Sa:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return xa;case this.InterpolantFactoryMethodBezier:return Sa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ig(this.settings)&&(mg(this.settings.inTangents,e),mg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ig(this.settings)&&(hg(this.settings.inTangents,e),hg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&lo(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===xa,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ig(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function mg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function hg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}pg.prototype.ValueTypeName=``,pg.prototype.TimeBufferType=Float32Array,pg.prototype.ValueBufferType=Float32Array,pg.prototype.DefaultInterpolation=ba;var gg=class extends pg{constructor(e,t,n){super(e,t,n)}};gg.prototype.ValueTypeName=`bool`,gg.prototype.ValueBufferType=Array,gg.prototype.DefaultInterpolation=ya,gg.prototype.InterpolantFactoryMethodLinear=void 0,gg.prototype.InterpolantFactoryMethodSmooth=void 0;var _g=class extends pg{constructor(e,t,n,r){super(e,t,n,r)}};_g.prototype.ValueTypeName=`color`;var vg=class extends pg{constructor(e,t,n,r){super(e,t,n,r)}};vg.prototype.ValueTypeName=`number`;var yg=class extends ag{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)is.slerpFlat(i,0,a,c-o,a,c,s);return i}},bg=class extends pg{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new yg(this.times,this.values,this.getValueSize(),e)}};bg.prototype.ValueTypeName=`quaternion`,bg.prototype.InterpolantFactoryMethodSmooth=void 0;var xg=class extends pg{constructor(e,t,n){super(e,t,n)}};xg.prototype.ValueTypeName=`string`,xg.prototype.ValueBufferType=Array,xg.prototype.DefaultInterpolation=ya,xg.prototype.InterpolantFactoryMethodLinear=void 0,xg.prototype.InterpolantFactoryMethodSmooth=void 0;var Sg=class extends pg{constructor(e,t,n,r){super(e,t,n,r)}};Sg.prototype.ValueTypeName=`vector`;var Cg={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(wg(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!wg(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function wg(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Tg=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Eg=class{constructor(e){this.manager=e===void 0?Tg:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Eg.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var e_=new WeakMap,t_=class extends Eg{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Cg.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=e_.get(a);e===void 0&&(e=[],e_.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=uo(`img`);function s(){l(),t&&t(this);let n=e_.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}e_.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Cg.remove(`image:${e}`);let n=e_.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}e_.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Cg.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},n_=class extends Eg{constructor(e){super(e)}load(e,t,n,r){let i=new xs,a=new t_(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},r_=class extends el{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},i_=class extends r_{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(el.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},a_=new ec,o_=new K,s_=new K,c_=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=mr,this.map=null,this.mapPass=null,this.matrix=new ec,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vf,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new Ss(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;o_.setFromMatrixPosition(e.matrixWorld),t.position.copy(o_),s_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(s_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){a_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(a_,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(a_)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},l_=new K,u_=new is,d_=new K,f_=class extends el{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ec,this.projectionMatrix=new ec,this.projectionMatrixInverse=new ec,this.coordinateSystem=so,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(l_,u_,d_),d_.x===1&&d_.y===1&&d_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(l_,u_,d_.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(l_,u_,d_),d_.x===1&&d_.y===1&&d_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(l_,u_,d_.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},p_=new K,m_=new G,h_=new G,g_=class extends f_{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=So*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return So*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){p_.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(p_.x,p_.y).multiplyScalar(-e/p_.z),p_.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(p_.x,p_.y).multiplyScalar(-e/p_.z)}getViewSize(e,t){return this.getViewBounds(e,m_,h_),t.subVectors(h_,m_)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},__=class extends c_{constructor(){super(new g_(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=So*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},v_=class extends r_{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(el.DEFAULT_UP),this.updateMatrix(),this.target=new el,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new __}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},y_=class extends f_{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},b_=class extends c_{constructor(){super(new y_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},x_=class extends r_{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(el.DEFAULT_UP),this.updateMatrix(),this.target=new el,this.shadow=new b_}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},S_=-90,C_=1,w_=class extends el{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new g_(S_,C_,e,t);r.layers=this.layers,this.add(r);let i=new g_(S_,C_,e,t);i.layers=this.layers,this.add(i);let a=new g_(S_,C_,e,t);a.layers=this.layers,this.add(a);let o=new g_(S_,C_,e,t);o.layers=this.layers,this.add(o);let s=new g_(S_,C_,e,t);s.layers=this.layers,this.add(s);let c=new g_(S_,C_,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},T_=class extends g_{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},E_=RegExp(`[\\[\\]\\.:\\/]`,`g`),e1=`[^\\[\\]\\.:\\/]`,t1=`((?:WC+[\\/:])*)`.replace(`WC`,e1),n1=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,e1),r1=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,e1),i1=RegExp(`^`+t1+`([^\\[\\]:\\/]+)?`+n1+r1+`$`),a1=[`material`,`materials`,`bones`,`map`],o1=class{constructor(e,t,n){let r=n||s1.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},s1=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(E_,``)}static parseTrackName(e){let t=i1.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);a1.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};s1.Composite=o1,s1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},s1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},s1.prototype.GetterByBindingType=[s1.prototype._getValue_direct,s1.prototype._getValue_array,s1.prototype._getValue_arrayElement,s1.prototype._getValue_toArray],s1.prototype.SetterByBindingTypeAndVersioning=[[s1.prototype._setValue_direct,s1.prototype._setValue_direct_setNeedsUpdate,s1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[s1.prototype._setValue_array,s1.prototype._setValue_array_setNeedsUpdate,s1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[s1.prototype._setValue_arrayElement,s1.prototype._setValue_arrayElement_setNeedsUpdate,s1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[s1.prototype._setValue_fromArray,s1.prototype._setValue_fromArray_setNeedsUpdate,s1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function c1(e,t,n,r){let i=l1(r);switch(n){case ei:return e*t;case ai:case oi:return e*t/i.components*i.byteLength;case si:case ci:return e*t*2/i.components*i.byteLength;case ti:return e*t*3/i.components*i.byteLength;case ni:case li:return e*t*4/i.components*i.byteLength;case ui:case di:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fi:case pi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case hi:case _i:return Math.max(e,16)*Math.max(t,8)/4;case mi:case gi:return Math.max(e,8)*Math.max(t,8)/2;case vi:case yi:case xi:case Si:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case bi:case Ci:case wi:case Ti:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ei:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ea:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ta:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case na:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ra:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ia:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case aa:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case oa:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case sa:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ca:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case la:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ua:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case da:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case fa:case pa:case ma:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ha:case ga:return Math.ceil(e/4)*Math.ceil(t/4)*8;case _a:case va:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function l1(e){switch(e){case mr:case hr:return{byteLength:1,components:1};case _r:case gr:case xr:return{byteLength:2,components:1};case Sr:case Cr:return{byteLength:2,components:4};case yr:case vr:case br:return{byteLength:4,components:1};case Tr:case Er:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function u1(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function d1(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var f1={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},J={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new ss},alphaMap:{value:null},alphaMapTransform:{value:new ss},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ss}},envmap:{envMap:{value:null},envMapRotation:{value:new ss},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ss}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ss}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ss},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ss},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ss},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ss}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ss}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ss}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ss},alphaTest:{value:0},uvTransform:{value:new ss}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ss},alphaMap:{value:null},alphaMapTransform:{value:new ss},alphaTest:{value:0}}},p1={basic:{uniforms:gh([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:f1.meshbasic_vert,fragmentShader:f1.meshbasic_frag},lambert:{uniforms:gh([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:f1.meshlambert_vert,fragmentShader:f1.meshlambert_frag},phong:{uniforms:gh([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:f1.meshphong_vert,fragmentShader:f1.meshphong_frag},standard:{uniforms:gh([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:f1.meshphysical_vert,fragmentShader:f1.meshphysical_frag},toon:{uniforms:gh([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new q(0)}}]),vertexShader:f1.meshtoon_vert,fragmentShader:f1.meshtoon_frag},matcap:{uniforms:gh([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:f1.meshmatcap_vert,fragmentShader:f1.meshmatcap_frag},points:{uniforms:gh([J.points,J.fog]),vertexShader:f1.points_vert,fragmentShader:f1.points_frag},dashed:{uniforms:gh([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:f1.linedashed_vert,fragmentShader:f1.linedashed_frag},depth:{uniforms:gh([J.common,J.displacementmap]),vertexShader:f1.depth_vert,fragmentShader:f1.depth_frag},normal:{uniforms:gh([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:f1.meshnormal_vert,fragmentShader:f1.meshnormal_frag},sprite:{uniforms:gh([J.sprite,J.fog]),vertexShader:f1.sprite_vert,fragmentShader:f1.sprite_frag},background:{uniforms:{uvTransform:{value:new ss},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:f1.background_vert,fragmentShader:f1.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ss}},vertexShader:f1.backgroundCube_vert,fragmentShader:f1.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:f1.cube_vert,fragmentShader:f1.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:f1.equirect_vert,fragmentShader:f1.equirect_frag},distance:{uniforms:gh([J.common,J.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:f1.distance_vert,fragmentShader:f1.distance_frag},shadow:{uniforms:gh([J.lights,J.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:f1.shadow_vert,fragmentShader:f1.shadow_frag}};p1.physical={uniforms:gh([p1.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ss},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ss},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ss},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ss},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ss},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ss},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ss},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ss},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ss},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ss},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ss},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ss},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ss}}]),vertexShader:f1.meshphysical_vert,fragmentShader:f1.meshphysical_frag};var m1={r:0,b:0,g:0},h1=new ec,g1=new ss;g1.set(-1,0,0,0,1,0,0,0,1);function _1(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(m1,yh(e)),n.buffers.color.setClear(m1.r,m1.g,m1.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new tf(new Ef(1,1,1),new Ch({name:`BackgroundCubeMaterial`,uniforms:hh(p1.backgroundCube.uniforms),vertexShader:p1.backgroundCube.vertexShader,fragmentShader:p1.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(h1.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(g1),l.material.toneMapped=ds.getTransfer(i.colorSpace)!==ro,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new tf(new fh(2,2),new Ch({name:`BackgroundMaterial`,uniforms:hh(p1.background.uniforms),vertexShader:p1.background.vertexShader,fragmentShader:p1.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ds.getTransfer(i.colorSpace)!==ro,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function v1(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function y1(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function b1(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(U(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function x1(e){let t=this,n=null,r=0,i=!1,a=!1,o=new cd,s=new ss,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var S1=class extends ws{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ef(5,5,5),i=new Ch({name:`CubemapFromEquirect`,uniforms:hh(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new tf(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=dr),new w_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},C1=256,w1=3,T1=20,E1=256,e0=16,t0=3,n0=new K,r0=new q,i0=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new w_(1,10,null),this._boxMesh=new tf(new Ef(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=n0}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(r0));let h=new w_(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=d0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=u0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(C1,es(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?C1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=a0(e,!1,!1),n=Math.log2(e)-w1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=a0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=d0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=u0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=s0(),this._integrationMaterial=c0());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/e0);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-t0)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(E1*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=l0());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function a0(e,t,n){return new S1(e,{minFilter:pr,generateMipmaps:t,type:xr,colorSpace:to,depthBuffer:n})}function o0(e,t,n){return new Ch({name:e,uniforms:t,vertexShader:f1.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function s0(){return o0(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${E1}u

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
	`)}function c0(){return o0(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:e0}},`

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
	`)}function l0(){return o0(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${T1}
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
	`)}function u0(){return o0(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function d0(){return o0(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function f0(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new S1(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new i0(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new i0(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function p0(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&go(`WebGLRenderer: `+e+` extension not supported.`),t}}}function m0(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?vu:_u)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function h0(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function g0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}}}function _0(e,t,n){let r=new WeakMap,i=new Ss;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Ts(h,p,m,u);g.type=br,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new G(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function v0(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var y0={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function b0(e,t,n,r,i,a){let o=new ws(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new id;u.setAttribute(`position`,new yu([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new yu([0,2,0,0,2,0],2));let d=new wh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new tf(u,d),p=new y_(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ws(t,n,{type:xr,depthBuffer:!1,stencilBuffer:!1}),c=new ws(t,n,{type:xr,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Cf(t,n),a===!0&&(l.format=ii,l.type=wr)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ds.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=y0[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var x0=new xs,S0=new Cf(1,1),C0=new wf(1),w0=new Ts,T0=new Es,E0=new xf,ev=[],tv=[],nv=new Float32Array(16),rv=new Float32Array(9),iv=new Float32Array(4);function av(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ev[i];if(a===void 0&&(a=new Float32Array(i),ev[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ov(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function sv(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function cv(e,t){let n=tv[t];n===void 0&&(n=new Int32Array(t),tv[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function lv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function uv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ov(n,t))return;e.uniform2fv(this.addr,t),sv(n,t)}}function dv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ov(n,t))return;e.uniform3fv(this.addr,t),sv(n,t)}}function fv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ov(n,t))return;e.uniform4fv(this.addr,t),sv(n,t)}}function pv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ov(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sv(n,t)}else{if(ov(n,r))return;iv.set(r),e.uniformMatrix2fv(this.addr,!1,iv),sv(n,r)}}function mv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ov(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sv(n,t)}else{if(ov(n,r))return;rv.set(r),e.uniformMatrix3fv(this.addr,!1,rv),sv(n,r)}}function hv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ov(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sv(n,t)}else{if(ov(n,r))return;nv.set(r),e.uniformMatrix4fv(this.addr,!1,nv),sv(n,r)}}function gv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _v(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ov(n,t))return;e.uniform2iv(this.addr,t),sv(n,t)}}function vv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ov(n,t))return;e.uniform3iv(this.addr,t),sv(n,t)}}function yv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ov(n,t))return;e.uniform4iv(this.addr,t),sv(n,t)}}function bv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function xv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ov(n,t))return;e.uniform2uiv(this.addr,t),sv(n,t)}}function Sv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ov(n,t))return;e.uniform3uiv(this.addr,t),sv(n,t)}}function Cv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ov(n,t))return;e.uniform4uiv(this.addr,t),sv(n,t)}}function wv(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Tv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?wv(S0):x0,n.setTexture2D(t||a,i)}function Ev(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||T0,i)}function ey(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?wv(C0):E0,n.setTextureCube(t||a,i)}function ty(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||w0,i)}function ny(e){switch(e){case 5126:return lv;case 35664:return uv;case 35665:return dv;case 35666:return fv;case 35674:return pv;case 35675:return mv;case 35676:return hv;case 5124:case 35670:return gv;case 35667:case 35671:return _v;case 35668:case 35672:return vv;case 35669:case 35673:return yv;case 5125:return bv;case 36294:return xv;case 36295:return Sv;case 36296:return Cv;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ty}}function ry(e,t){e.uniform1fv(this.addr,t)}function iy(e,t){let n=av(t,this.size,2);e.uniform2fv(this.addr,n)}function ay(e,t){let n=av(t,this.size,3);e.uniform3fv(this.addr,n)}function oy(e,t){let n=av(t,this.size,4);e.uniform4fv(this.addr,n)}function sy(e,t){let n=av(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function cy(e,t){let n=av(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ly(e,t){let n=av(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function uy(e,t){e.uniform1iv(this.addr,t)}function dy(e,t){e.uniform2iv(this.addr,t)}function fy(e,t){e.uniform3iv(this.addr,t)}function py(e,t){e.uniform4iv(this.addr,t)}function my(e,t){e.uniform1uiv(this.addr,t)}function hy(e,t){e.uniform2uiv(this.addr,t)}function gy(e,t){e.uniform3uiv(this.addr,t)}function _y(e,t){e.uniform4uiv(this.addr,t)}function vy(e,t,n){let r=this.cache,i=t.length,a=cv(n,i),o;ov(r,a)||(e.uniform1iv(this.addr,a),sv(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?wv(S0):x0;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function yy(e,t,n){let r=this.cache,i=t.length,a=cv(n,i);ov(r,a)||(e.uniform1iv(this.addr,a),sv(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||T0,a[e])}function by(e,t,n){let r=this.cache,i=t.length,a=cv(n,i),o;ov(r,a)||(e.uniform1iv(this.addr,a),sv(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?wv(C0):E0;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function xy(e,t,n){let r=this.cache,i=t.length,a=cv(n,i);ov(r,a)||(e.uniform1iv(this.addr,a),sv(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||w0,a[e])}function Sy(e){switch(e){case 5126:return ry;case 35664:return iy;case 35665:return ay;case 35666:return oy;case 35674:return sy;case 35675:return cy;case 35676:return ly;case 5124:case 35670:return uy;case 35667:case 35671:return dy;case 35668:case 35672:return fy;case 35669:case 35673:return py;case 5125:return my;case 36294:return hy;case 36295:return gy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return xy}}var Cy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ny(t.type)}},wy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sy(t.type)}},Ty=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ey=/(\w+)(\])?(\[|\.)?/g;function e2(e,t){e.seq.push(t),e.map[t.id]=t}function t2(e,t,n){let r=e.name,i=r.length;for(Ey.lastIndex=0;;){let a=Ey.exec(r),o=Ey.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){e2(n,l===void 0?new Cy(s,e,t):new wy(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ty(s),e2(n,e)),n=e}}}var n2=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);t2(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function r2(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var i2=37297,a2=0;function o2(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var s2=new ss;function c2(e){ds._getMatrix(s2,ds.workingColorSpace,e);let t=`mat3( ${s2.elements.map(e=>e.toFixed(4))} )`;switch(ds.getTransfer(e)){case no:return[t,`LinearTransferOETF`];case ro:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function l2(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+o2(e.getShaderSource(t),r)}return i}var u2={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},d2=new K;function f2(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function p2(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function m2(e){return e!==``}function h2(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function g2(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _2=/^[ \t]*#include +<([\w\d./]+)>/gm;function v2(e){return e.replace(_2,y2)}function y2(e,t){let n=f1[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return v2(n)}var b2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x2(e){return e.replace(b2,S2)}function S2(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function C2(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var w2={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},T2={302:`ENVMAP_MODE_REFRACTION`},E2={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function e4(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return w2[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:T2[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:E2[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(m2).join(`
`),p=f2(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m2).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m2).join(`
`)).length>0&&(g+=`
`)):(h=[C2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(m2).join(`
`),g=[C2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:f1.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=u2[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,f1.colorspace_pars_fragment,function(e,t){let n=c2(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ds.getLuminanceCoefficients(d2),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${d2.x.toFixed(4)}, ${d2.y.toFixed(4)}, ${d2.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(m2).join(`
`)),o=v2(o),o=h2(o,n),o=g2(o,n),s=v2(s),s=h2(s,n),s=g2(s,n),o=x2(o),s=x2(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=r2(i,i.VERTEX_SHADER,v),x=r2(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=l2(i,b,`vertex`),n=l2(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new n2(i,m),w=p2(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,i2)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=a2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var t4=0,n4=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new r4(e),t.set(e,n)),n}},r4=class{constructor(e){this.id=t4++,this.code=e,this.usedTimes=0}};function i4(e,t,n,r,i,a){let o=new dc,s=new n4,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=p1[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!x,F=ne&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,I=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,L=fe&&!!i.diffuseRoughnessMap,Se=he&&!!i.iridescenceMap,Ce=he&&!!i.iridescenceThicknessMap,we=ge&&!!i.sheenColorMap,R=ge&&!!i.sheenRoughnessMap,z=!!i.specularMap,B=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=_e&&!!i.transmissionMap,et=_e&&!!i.thicknessMap,tt=!!i.gradientMap,nt=!!i.alphaMap,rt=i.alphaTest>0,it=!!i.alphaHash,at=!!i.extensions,ot=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ot=e.toneMapping);let st=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ct={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ds.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:F,envMapMaxLod:F?st.length-1:null,envMapSize:F?st[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:I,emissiveMap:se,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:L,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:ge,sheenColorMap:we,sheenRoughnessMap:R,specularMap:z,specularColorMap:B,specularIntensityMap:Te,transmission:_e,transmissionMap:Ee,thicknessMap:et,gradientMap:tt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:nt,alphaTest:rt,alphaHash:it,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:I&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:L&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:R&&p(i.sheenRoughnessMap.channel),specularMapUv:z&&p(i.specularMap.channel),specularColorMapUv:B&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:et&&p(i.thicknessMap.channel),alphaMapUv:nt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||nt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&ds.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&ds.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=p1[t];n=bh.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new e4(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function a4(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function o4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function s4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function c4(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||o4),r.length>1&&r.sort(t||s4),i.length>1&&i.sort(t||s4)}}}function l4(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new c4,e.set(t,[i])):n>=r.length?(i=new c4,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function u4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new q};break;case`SpotLight`:n={position:new K,direction:new K,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function d4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var f4=0;function p4(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function m4(e){let t=new u4,n=d4(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new K);let i=new K,a=new ec,o=new ec;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(p4);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=f4++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function h4(e){let t=new m4(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function g4(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new h4(e),t.set(n,[a])):r>=i.length?(a=new h4(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v4=`uniform sampler2D shadow_pass;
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
}`,y4=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],b4=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],x4=new ec,S4=new K,C4=new K;function w4(e,t,n){let r=new vf,i=new G,a=new G,o=new Ss,s=new tg,c=new ng,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Ch({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:_4,fragmentShader:v4}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new id;m.setAttribute(`position`,new gu(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new tf(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){U(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ws(i.x,i.y,{format:si,type:xr,minFilter:dr,magFilter:dr,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Cf(i.x,i.y,br),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ri,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=cr,d.map.depthTexture.magFilter=cr}else l.isPointLight?(d.map=new S1(i.x),d.map.depthTexture=new wf(i.x,yr)):(d.map=new ws(i.x,i.y),d.map.depthTexture=new Cf(i.x,i.y,yr)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ri,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=dr,d.map.depthTexture.magFilter=dr):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=cr,d.map.depthTexture.magFilter=cr);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),S4.setFromMatrixPosition(l.matrixWorld),e.position.copy(S4),C4.copy(e.position),C4.add(y4[t]),e.up.copy(b4[t]),e.lookAt(C4),e.updateMatrixWorld(),n.makeTranslation(-S4.x,-S4.y,-S4.z),x4.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(x4,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ws(i.x,i.y,{format:si,type:xr}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function T4(e,t){let n=new function(){let t=!1,n=new Ss,r=null,i=new Ss(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=vo[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new Ss().fromArray(ee),F=new Ss().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),ae(e.CULL_FACE),ce(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let I={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};I[103]=e.MIN,I[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(I[n],I[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function E4(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new G,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):uo(`canvas`)}function v(e,t,n){let r=1,i=ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?no:ds.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ee(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function te(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ne(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let F={[ar]:e.REPEAT,[or]:e.CLAMP_TO_EDGE,[sr]:e.MIRRORED_REPEAT},re={[cr]:e.NEAREST,[lr]:e.NEAREST_MIPMAP_NEAREST,[ur]:e.NEAREST_MIPMAP_LINEAR,[dr]:e.LINEAR,[fr]:e.LINEAR_MIPMAP_NEAREST,[pr]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&U(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,F[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,F[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,F[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ee(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function I(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=I(n.start,r.width,4),c=I(t.start,r.width,4);n.start<=i+1&&a===c&&I(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ds.getPrimaries(ds.workingColorSpace),r=o.colorSpace===``?null:ds.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=_e(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===ii,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&se(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=c1(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=c1(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=ve(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=ve(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ds.getPrimaries(ds.workingColorSpace),r=o.colorSpace===``?null:ds.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=_e(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ae(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===ii,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ve(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,he(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ne(i.depthTexture,0):te(i.depthTexture,0);let u=c.__webglTexture,d=he(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(i.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ds.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=te,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ne,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ge(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),de(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),ue(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function e3(e,t){return{convert:function(n,r=``){let i,a=ds.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var t3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n3=`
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

}`,r3=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ch({vertexShader:t3,fragmentShader:n3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tf(new fh(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},i3=class extends yo{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new r3,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new G,C=null,w=null,T=new g_;T.viewport=new Ss;let E=new g_;E.viewport=new Ss;let D=[T,E],O=new T_,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new rl,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new rl,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new rl,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ii:ri,a=_.stencil?wr:yr);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ws(d.textureWidth,d.textureHeight,{format:ni,type:mr,depthTexture:new Cf(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ws(f.framebufferWidth,f.framebufferHeight,{format:ni,type:mr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ee(e,O,i)};function ee(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=So*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new u1;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new g_,o.layers.enable(n),o.viewport=new Ss,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Tf,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},a3=new ec,o3=new ss;o3.set(-1,0,0,0,1,0,0,0,1);function s3(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(a3.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(o3),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,yh(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function c3(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var l3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),u3=null;function d3(){return u3===null&&(u3=new af(l3,16,16,si,xr),u3.name=`DFG_LUT`,u3.minFilter=dr,u3.magFilter=dr,u3.wrapS=or,u3.wrapT=or,u3.generateMipmaps=!1,u3.needsUpdate=!0),u3}var f3=class{constructor(e={}){let{canvas:t=fo(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=mr}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([li,ci,oi]),g=new Set([mr,yr,_r,wr,Sr,Cr]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=eo;let j=0,M=0,N=null,P=-1,ee=null,te=new Ss,ne=new Ss,F=null,re=new q(0),ie=0,ae=t.width,oe=t.height,I=1,se=null,ce=null,le=new Ss(0,0,ae,oe),ue=new Ss(0,0,ae,oe),de=!1,fe=new vf,pe=new bf,me=!1,he=!1,ge=new ec,_e=new K,ve=new Ss,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function xe(){return N===null?I:1}let L=n;function Se(e,n){return t.getContext(e,n)}let Ce,we,R,z,B,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,vt,!1),t.addEventListener(`webglcontextrestored`,V,!1),t.addEventListener(`webglcontextcreationerror`,yt,!1),L===null){let t=`webgl2`;if((L=Se(t,e))===null)throw Se(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}gt()}catch(e){throw t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,V,!1),t.removeEventListener(`webglcontextcreationerror`,yt,!1),W(`WebGLRenderer: `+e.message),e}function gt(){Ce=new p0(L),Ce.init(),pt=new e3(L,Ce),we=new b1(L,Ce,e,pt),R=new T4(L,Ce),we.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),A=L.createFramebuffer(),z=new g0(L),B=new a4,Te=new E4(L,Ce,R,B,we,pt,z),Ee=new f0(T),et=new d1(L),mt=new v1(L,et),tt=new m0(L,et,z,mt),nt=new v0(L,tt,et,mt,z),ut=new _0(L,we,Te),st=new x1(B),rt=new i4(T,Ee,Ce,we,mt,st),it=new s3(T,B),at=new l4,ot=new g4(Ce),lt=new _1(T,Ee,R,nt,p,s),ct=new w4(T,nt,we),ht=new c3(L,z,we,R),dt=new y1(L,Ce,z),ft=new h0(L,Ce,z),z.programs=rt.programs,T.capabilities=we,T.extensions=Ce,T.properties=B,T.renderLists=at,T.shadowMap=ct,T.state=R,T.info=z}m!==1009&&(w=new b0(m,t.width,t.height,o,r,i));let _t=new i3(T,L);this.xr=_t,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(e){e!==void 0&&(I=e,this.setSize(ae,oe,!1))},this.getSize=function(e){return e.set(ae,oe)},this.setSize=function(e,n,r=!0){_t.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,oe=n,t.width=Math.floor(e*I),t.height=Math.floor(n*I),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*I,oe*I).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,oe=n,I=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),R.viewport(te.copy(le).multiplyScalar(xe()).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),R.scissor(ne.copy(ue).multiplyScalar(xe()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){R.setScissorTest(de=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=lt.getClearColor(),r=lt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,V,!1),t.removeEventListener(`webglcontextcreationerror`,yt,!1),lt.dispose(),at.dispose(),ot.dispose(),Te.dispose(),B.dispose(),Ee.dispose(),nt.dispose(),tt.dispose(),mt.dispose(),ht.dispose(),rt.dispose(),_t.dispose(),_t.removeEventListener(`sessionstart`,Ct),_t.removeEventListener(`sessionend`,H),wt.stop()};function vt(e){e.preventDefault(),mo(`WebGLRenderer: Context Lost.`),E=!0}function V(){mo(`WebGLRenderer: Context Restored.`),E=!1;let e=z.autoReset,t=ct.enabled,n=ct.autoUpdate,r=ct.needsUpdate,i=ct.type;gt(),z.autoReset=e,ct.enabled=t,ct.autoUpdate=n,ct.needsUpdate=r,ct.type=i}function yt(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function bt(e){let t=e.target;t.removeEventListener(`dispose`,bt),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){rt.releaseProgram(e)}),e.isShaderMaterial&&rt.releaseShaderCache(e))})(e),B.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ye);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ln(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=tt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;mt.setup(i,r,s,n,c);let h,g=dt;if(c!==null&&(h=et.get(c),(g=ft).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*xe()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*xe()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Ce.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?et.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function xt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),me===!0&&st.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,an(e,t,r),e.side=0,e.needsUpdate=!0,an(e,t,r),e.side=2):an(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ot.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),he=this.localClippingEnabled,(me=st.init(this.clippingPlanes,he))===!0&&st.setGlobalState(this.clippingPlanes,t),D!==null&&ct.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];xt(o,n,t,e),r.add(o)}else xt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ce.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let St=null;function Ct(){wt.stop()}function H(){wt.start()}let wt=new u1;wt.setAnimationLoop(function(e){St&&St(e)}),typeof self<`u`&&wt.setContext(self),this.setAnimationLoop=function(e){St=e,_t.setAnimationLoop(e),e===null?wt.stop():wt.start()},_t.addEventListener(`sessionstart`,Ct),_t.addEventListener(`sessionend`,H),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=_t.enabled===!0&&_t.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(t),t=_t.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=ot.get(e,C.length),x.init(t),x.state.textureUnits=Te.getTextureUnits(),C.push(x),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):fe.setFromProjectionMatrix(ge,so,t.reversedDepth),he=this.localClippingEnabled,me=st.init(this.clippingPlanes,he),b=at.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Tt(e,t,-1/0,T.sortObjects)}Tt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(se,ce),(be=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1)&&lt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),me===!0&&st.beginShadows();let i=x.state.shadowsArray;if(ct.render(i,e,t),me===!0&&st.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)en(n,r,e,i[t]);be&&lt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Et(b,e,n,n.viewport)}}else r.length>0&&en(n,r,e,t),be&&lt.render(e),Et(b,e,t)}N!==null&&M===0&&(Te.updateMultisampleRenderTarget(N),Te.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),mt.resetDefaultState(),P=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],Te.setTextureUnits(x.state.textureUnits),me===!0&&st.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function Tt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ve.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=nt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ve.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=nt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ve.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ve.copy(e.boundingSphere.center)),ve.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ve.z,s,t)}}else a.visible&&b.push(e,i,a,n,ve.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Tt(i[e],t,n,r)}function Et(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),me===!0&&st.setGlobalState(T.clippingPlanes,n),r&&R.viewport(te.copy(r)),i.length>0&&tn(i,t,n),a.length>0&&tn(a,t,n),o.length>0&&tn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function en(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ce.has(`EXT_color_buffer_half_float`)||Ce.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ws(1,1,{generateMipmaps:!0,type:e?xr:mr,minFilter:pr,samples:Math.max(4,we.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ds.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),(ie=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),be&&lt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),me===!0&&st.setGlobalState(T.clippingPlanes,r),tn(e,n,r),Te.updateMultisampleRenderTarget(a),Te.updateRenderTargetMipmap(a),Ce.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,nn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Te.updateMultisampleRenderTarget(a),Te.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&nn(o,t,n,s,l,c)}}function nn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function rn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function an(e,t,n){t.isScene!==!0&&(t=ye);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=rt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=rt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ee.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,bt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return cn(e,s),d}else s.uniforms=rt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=rt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=st.uniform),cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=rn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function on(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=an(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=n2.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function cn(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ln(e,t,n,r,i){t.isScene!==!0&&(t=ye),Te.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ds.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ee.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(me===!0&&(he===!0||e!==ee)){let t=e===ee&&r.id===P;st.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==st.numPlanes||v.numIntersection!==st.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===rn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?on(r,t,i,s,h):an(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||ee!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,_e.setFromMatrixPosition(e.matrixWorld)),we.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,b.state.sunShadowMap,Te),b.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,Te),b.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,b.state.spotShadowMap,Te),b.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,b.state.pointShadowMap,Te)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,Te))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,Te),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,Te),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,Te));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&ut.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=d3()),O){if(A.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&un(j,k),a&&r.fog===!0&&it.refreshFogUniforms(j,a),it.refreshMaterialUniforms(j,r,I,oe,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}n2.upload(L,sn(v),j,Te)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(n2.upload(L,sn(v),j,Te),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ht.update(n,w),ht.bind(n,w)}}return w}function un(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),F=e.scissorTest,R.viewport(te),R.scissor(ne),R.setScissorTest(F),P=-1;return}if(o.__webglFramebuffer===void 0)Te.setupRenderTarget(e);else if(o.__hasExternalTextures)Te.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Te.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Te.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),F=e.scissorTest}else te.copy(le).multiplyScalar(I).floor(),ne.copy(ue).multiplyScalar(I).floor(),F=de;if(n!==0&&(r=O),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(te),R.scissor(ne),R.setScissorTest(F),i){let r=B.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}P=-1};function dn(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=we.textureFormatReadable(e.format),t.__typeReadable=we.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=dn(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,pt.convert(c),pt.convert(l),a)}finally{let e=N===null?null:B.get(N).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=dn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,pt.convert(l),pt.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=N===null?null:B.get(N).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await _o(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Te.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=pt.convert(t.format),_=pt.convert(t.type),v;t.isData3DTexture?(Te.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Te.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(Te.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,k),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&Te.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Te.setTextureCube(e,0):e.isData3DTexture?Te.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Te.setTexture2DArray(e,0):Te.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,R.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return so}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ds._getDrawingBufferColorSpace(e),t.unpackColorSpace=ds._getUnpackColorSpace()}},p3=[0,0,1,1],m3=[.978,.988,.98,.99],h3=new Map;function g3(e){if(e instanceof q)return e;let t=h3.get(e);return t||(t=new q(e),h3.set(e,t)),t}function _3(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n.getContext(`2d`)}function v3(e,t=!1){let n=new Sf(e.canvas);return n.colorSpace=eo,n.anisotropy=4,t&&(n.wrapS=n.wrapT=ar),n}function y3(e,t,n,r,i,...a){let o=e.createLinearGradient(t,n,r,i);return a.forEach((e,t)=>o.addColorStop(t/(a.length-1),e)),o}var b3=`"PingFang TC", "Microsoft JhengHei", "Local TC", "Noto Sans TC", Arial, sans-serif`;function Y(e,t,n,r,i,a,o=600,s,c=b3){e.fillStyle=a,e.font=o+` `+i+`px `+c,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,n,r,s??2e3)}function x3(e,t,n,r,i,a,o){e.fillStyle=o,e.beginPath(),e.roundRect(t,n,r,i,a),e.fill()}var S3=class{positions=[];colors=[];normals=[];uvs=[];indices=[];ox=0;oz=0;cos=1;sin=0;frame(e=0,t=0,n=0){return this.ox=e,this.oz=t,this.cos=Math.cos(n),this.sin=Math.sin(n),this}apply(e,t){return{x:this.ox+e*this.cos-t*this.sin,z:this.oz+e*this.sin+t*this.cos}}quad(e,t,n,r,i=0xffffff,a=m3,o=1,s=!1){let c=t[0]-e[0],l=t[1]-e[1],u=t[2]-e[2],d=r[0]-e[0],f=r[1]-e[1],p=r[2]-e[2],m=l*p-u*f,h=u*d-c*p,g=c*f-l*d;s&&(m=0,h=1,g=0);let _=1/(Math.hypot(m,h,g)||1),v=(m*this.cos-g*this.sin)*_,y=(m*this.sin+g*this.cos)*_,b=h*_,x=this.positions.length/3,S=g3(i),C=0;for(let i of[e,t,n,r]){this.positions.push(this.ox+this.cos*i[0]-this.sin*i[2],i[1],this.oz+this.sin*i[0]+this.cos*i[2]),this.normals.push(v,b,y);let e=C++<2?o:1;this.colors.push(S.r*e,S.g*e,S.b*e)}let[w,T,E,D]=a;return this.uvs.push(w,T,E,T,E,D,w,D),this.indices.push(x,x+1,x+2,x,x+2,x+3),this}floor(e,t,n,r,i,a,o=m3){let s=e-r/2,c=e+r/2,l=n+i/2,u=n-i/2;return this.quad([s,t,l],[c,t,l],[c,t,u],[s,t,u],a,o)}wall(e,t,n,r,i,a,o=m3,s=1){let c=e-r/2,l=e+r/2;return this.quad([c,t,n],[l,t,n],[l,t+i,n],[c,t+i,n],a,o,s)}box(e,t,n,r,i,a,o,s=m3,c=.85){let l=e-r/2,u=e+r/2,d=n+a/2,f=n-a/2,p=t+i;return this.quad([l,t,d],[u,t,d],[u,p,d],[l,p,d],o,s,c),this.quad([u,t,f],[l,t,f],[l,p,f],[u,p,f],o,s,c),this.quad([u,t,d],[u,t,f],[u,p,f],[u,p,d],o,s,c),this.quad([l,t,f],[l,t,d],[l,p,d],[l,p,f],o,s,c),this.quad([l,p,d],[u,p,d],[u,p,f],[l,p,f],o),this.quad([l,t,f],[u,t,f],[u,t,d],[l,t,d],o),this}pole(t,n,r,i,a,o,s=i,c=8){for(let l=0;l<c;l++){let u=e*2*l/c,d=e*2*(l+1)/c,f=Math.sin(u),p=Math.cos(u),m=Math.sin(d),h=Math.cos(d);this.quad([t+f*i,n,r+p*i],[t+m*i,n,r+h*i],[t+m*s,n+a,r+h*s],[t+f*s,n+a,r+p*s],o,m3,.77)}return this}rod(t,n,r,i,a=r,o=5){let s=new K(...t),c=new K(...n),l=c.clone().sub(s).normalize(),u=new K().crossVectors(l,Math.abs(l.x)>.8?new K(0,0,1):new K(1,0,0)).normalize(),d=new K().crossVectors(l,u),f=(e,t,n)=>t.clone().addScaledVector(u,Math.cos(e)*n).addScaledVector(d,Math.sin(e)*n).toArray();for(let t=0;t<o;t++){let n=e*2*t/o,l=e*2*(t+1)/o;this.quad(f(n,s,r),f(l,s,r),f(l,c,a),f(n,c,a),i,m3,.82)}return this}make(){let e=new id;return e.setAttribute(`position`,new yu(this.positions,3)),e.setAttribute(`normal`,new yu(this.normals,3)),e.setAttribute(`color`,new yu(this.colors,3)),e.setAttribute(`uv`,new yu(this.uvs,2)),e.setIndex(this.indices),e.computeBoundingSphere(),e}bake(e,t,n=!0,r=!0){if(!this.positions.length)return;let i=new tf(this.make(),t);return i.castShadow=n,i.receiveShadow=r,e.add(i),this.positions=[],this.indices=[],this.normals=[],this.uvs=[],this.colors=[],i}},C3=[[`春水茶坊`,`TEA HOUSE`,`#154635`,`#fff3d3`,4],[`大樹藥局`,`PHARMACY`,`#fdf8e6`,`#067e58`,5],[`日安烘焙`,`BONJOUR BAKERY`,`#644034`,`#ffdfaf`,0],[`小島食堂`,`TAIWAN  KITCHEN`,`#d54d34`,`#fff6d9`,2],[`勝利機車`,`MOTOR SERVICE`,`#144a8b`,`#faf9de`,3],[`暮光咖啡`,`TWILIGHT COFFEE`,`#232b27`,`#fcf7dd`,4],[`綠田超商`,`GREEN MART`,`#f7f6ec`,`#16865f`,1],[`牛肉麵`,`BEEF NOODLES`,`#b21914`,`#ffe39c`,2],[`有光眼鏡`,`OPTICAL`,`#1a5099`,`#ffffff`,5],[`小葉紅茶`,`BLACK TEA`,`#f8ce48`,`#263036`,4],[`大眾銀行`,`TA CHUNG BANK`,`#a51c2f`,`#ffede2`,5],[`公園花店`,`FLOWER SHOP`,`#e8dbca`,`#30492c`,0],[`阿源便當`,`美 味 手 作`,`#f2f0d6`,`#a21b0d`,2],[`立明書局`,`BOOK STORE`,`#04697c`,`#fffef1`,1],[`公正診所`,`家 庭 醫 學 科`,`#e1efee`,`#03335e`,5],[`島嶼咖啡`,`ISLAND COFFEE`,`#482c1f`,`#f7e8d1`,4],[`永春五金`,`家 庭 五 金`,`#b94013`,`#fff4c8`,3],[`福氣飯糰`,`台 中 古 早 味`,`#eca73f`,`#80221c`,0],[`中興通訊`,`MOBILE`,`#19789a`,`#fff7ec`,5],[`青川茶舖`,`QING CHUAN`,`#173946`,`#f8e6b6`,4],[`日日生鮮`,`Fresh Market`,`#387145`,`#ffedc5`,1],[`向上市場`,`生 鮮 蔬 果`,`#cd261a`,`#ffd864`,2],[`新光牙醫`,`DENTAL CLINIC`,`#27645e`,`#fbfbfb`,5],[`向上郵局`,`POST OFFICE`,`#0a704a`,`#fffde2`,5],[`有間超市`,`DAILY MART`,`#f5f5ef`,`#2869a2`,1],[`福來麵館`,`NOODLE SHOP`,`#732521`,`#fbeaaf`,2],[`老地方`,`台 灣 小 吃`,`#fff0d7`,`#261e18`,2],[`青禾書店`,`BOOKS & MORE`,`#323636`,`#f2f1e4`,4]],w3=3584,T3=3584,E3=class{c=_3(w3,T3);houses=[];stores=[];local=[];tower=[];bands=[];blades=[];street={};extra={};tex;x=1540;y=1104;line=0;lower=!1;rng=c(1591);area(e,t,n,r,i=2){return[(e+i)/w3,1-(t+r-i)/T3,(e+n-i)/w3,1-(t+i)/T3]}paint(e,t,n){if(this.x+e>=w3&&(this.y+=this.line+6,this.line=0,this.y>2136&&(this.lower=!0),this.x=this.lower?0:1540),this.y+t>T3)throw Error(`街景材質空間不足`);let r=this.c;r.save(),r.translate(this.x,this.y),r.beginPath(),r.rect(0,0,e,t),r.clip(),n(r),r.restore();let i=this.area(this.x,this.y,e,t,1);return this.x+=e+6,this.line=Math.max(this.line,t),i}constructor(e){let t=this.c;t.fillStyle=`white`,t.fillRect(0,0,w3,T3),t.drawImage(e.shophouses,0,0,1547,1016),t.drawImage(e.tower,1551,0,1448,1086),t.drawImage(e.storefronts,0,1100,1536,1024);for(let e=0;e<4;e++)this.houses.push(this.area(e*387,0,386,1016,4));for(let e=0;e<3;e++)this.tower.push(this.area(1551+e*483,0,481,1086,4));for(let e=0;e<6;e++)this.stores.push(this.area(e%3*512,1100+Math.floor(e/3)*512,510,510,5));for(let[e,t,n,r]of C3)this.bands.push(this.paint(380,86,i=>{i.fillStyle=n,i.fillRect(0,0,380,86);let a=this.rng()>.55?0:14;e.includes(`超商`)||e.includes(`超市`)?(i.fillStyle=`#189362`,i.fillRect(0,0,380,9),i.fillStyle=`#ee6526`,i.fillRect(0,10,380,6),i.fillStyle=`#184993`,i.fillRect(0,79,380,9),Y(i,e,111,48,42,r,900,199),Y(i,t,285,50,23,`#e45529`,900,134)):(a&&(i.fillStyle=r,i.beginPath(),i.arc(43,42,24,0,Math.PI*2),i.fill(),Y(i,e.includes(`藥`)?`✚`:e[0],43,44,35,n,800,44)),Y(i,e.split(``).join(` `),190+a,33,45,r,800,282),Y(i,t,190+a,68,16,r,600,262)),i.fillStyle=y3(i,0,0,0,86,`#0004`,`#fff1`,`#0000`,`#0002`),i.fillRect(0,0,380,86)}));for(let[e,,t,n]of C3)this.blades.push(this.paint(76,282,r=>{r.fillStyle=t,r.fillRect(0,0,76,282),r.strokeStyle=n,r.lineWidth=2,r.strokeRect(4,4,68,274);let i=244/e.length;e.split(``).forEach((e,t)=>Y(r,e,38,20+i*(t+.5),54,n,900,60))}));for(let e of v)this.street[e.id]=this.paint(412,114,t=>{t.fillStyle=`#075e45`,t.fillRect(0,0,412,114),t.strokeStyle=`#fcfcf4`,t.lineWidth=3,t.beginPath(),t.roundRect(5,5,402,104,10),t.stroke(),Y(t,`←`,38,46,45,`#fff`,700,55,`Arial`),Y(t,`→`,374,46,45,`#fff`,700,55,`Arial`),Y(t,e.name,206,44,54,`#ffffff`,700,278),Y(t,e.english,206,87,27,`#ffffff`,600,370,`Arial`)});for(let e of[30,40,50])this.extra[e]=this.paint(134,134,t=>{t.clearRect(0,0,134,134),t.fillStyle=`#ce101e`,t.beginPath(),t.arc(67,67,65,0,Math.PI*2),t.fill(),t.fillStyle=`#fffef8`,t.beginPath(),t.arc(67,67,51,0,Math.PI*2),t.fill(),Y(t,e+``,67,71,72,`#171921`,800,88,`Arial`)});this.extra.stop=this.paint(140,140,e=>{e.clearRect(0,0,140,140),e.beginPath();for(let t=0;t<8;t++){let n=(t+.5)*Math.PI/4;e.lineTo(70+68*Math.cos(n),70+68*Math.sin(n))}e.closePath(),e.fillStyle=`#c51426`,e.fill(),e.strokeStyle=`white`,e.lineWidth=5,e.stroke(),Y(e,`停`,70,73,83,`#fff`,850)});for(let[e,t]of[`慢`,`停`,`公車`,`機車`].entries())this.extra[`word`+e]=this.paint(132,134,e=>{e.clearRect(0,0,132,134),Y(e,t,66,71,123,`#fff`,750,125)});for(let e of[1,-1])this.extra[e===1?`right`:`left`]=this.paint(160,332,t=>{t.clearRect(0,0,160,332),t.fillStyle=`#fff`,e<0&&(t.translate(160,0),t.scale(-1,1)),t.beginPath(),t.moveTo(52,3),t.lineTo(98,128),t.lineTo(62,101),t.lineTo(62,178),t.lineTo(113,178),t.lineTo(99,140),t.lineTo(159,195),t.lineTo(99,248),t.lineTo(113,211),t.lineTo(62,211),t.lineTo(62,330),t.lineTo(42,330),t.lineTo(42,101),t.lineTo(6,128),t.closePath(),t.fill()});this.extra.cover=this.paint(224,224,e=>{e.clearRect(0,0,224,224);for(let[t,n]of[[110,`#292b2a`],[104,`#85847b`],[101,`#363936`],[94,`#1e2224`],[90,`#56595a`]])e.fillStyle=n,e.beginPath(),e.arc(112,112,t,0,Math.PI*2),e.fill();e.save(),e.translate(112,112);for(let t=0;t<5;t++){let n=38+t*11;for(let t=0;t<n*.56;t++)e.rotate(11.22/n),x3(e,n,-3,7,6,1,`#888980`),x3(e,n-1,-4,6,6,1,`#343432`)}e.restore(),Y(e,`臺中`,112,112,21,`#b4afa4`,800);for(let t of[48,176])x3(e,t-9,105,18,14,4,`#252828`)}),this.extra.pavePatch=this.paint(200,372,e=>{let t=c(984);e.clearRect(0,0,200,372),e.fillStyle=`#5a5e62`,e.beginPath(),e.moveTo(10,5),e.lineTo(197,7),e.lineTo(191,364),e.lineTo(4,368),e.closePath(),e.fill(),e.strokeStyle=`#3c4043`,e.lineWidth=4,e.stroke();for(let n=0;n<11e3;n++)e.fillStyle=n%2?`#0002`:`#fff1`,e.fillRect(8+t()*183,8+t()*353,1.45,1.82)}),this.extra.grate=this.paint(134,80,e=>{e.fillStyle=`#555550`,e.fillRect(0,0,134,80);for(let t=0;t<11;t++)x3(e,5+t*11.5,5,7,70,3,`#17191a`)}),this.extra.ac=this.paint(134,92,e=>{e.fillStyle=`#d9d7ce`,e.fillRect(0,0,134,92),e.fillStyle=`#373e3e`,e.beginPath(),e.arc(50,46,40,0,Math.PI*2),e.fill(),e.strokeStyle=`#a5a99f`,e.lineWidth=2;for(let t=3;t<39;t+=4)e.beginPath(),e.arc(50,46,t,0,Math.PI*2),e.stroke();e.fillStyle=`#37637c`,e.fillRect(99,14,21,10);for(let t=97;t<126;t+=4)e.fillStyle=`#888a86`,e.fillRect(t,38,2,38)}),this.extra.barrier=this.paint(204,56,e=>{e.fillStyle=`#ef9b22`,e.fillRect(0,0,204,56),e.fillStyle=`#1e2326`;for(let t=0;t<6;t++)e.beginPath(),e.moveTo(t*44,0),e.lineTo(t*44+22,0),e.lineTo(t*44-6,56),e.lineTo(t*44-28,56),e.fill()}),this.extra.park=this.paint(90,108,e=>{e.fillStyle=`#2065ad`,e.fillRect(0,0,90,108),Y(e,`P`,45,59,80,`white`,700)}),this.extra.noLeft=this.paint(134,134,e=>{e.clearRect(0,0,134,134),e.fillStyle=`#ce101e`,e.beginPath(),e.arc(67,67,65,0,Math.PI*2),e.fill(),e.fillStyle=`#fffef8`,e.beginPath(),e.arc(67,67,51,0,Math.PI*2),e.fill(),e.strokeStyle=`#171921`,e.lineWidth=12,e.lineJoin=`round`,e.beginPath(),e.moveTo(80,112),e.lineTo(80,66),e.quadraticCurveTo(80,50,64,50),e.lineTo(54,50),e.stroke(),e.fillStyle=`#171921`,e.beginPath(),e.moveTo(30,50),e.lineTo(57,30),e.lineTo(57,70),e.closePath(),e.fill(),e.strokeStyle=`#ce101e`,e.lineWidth=12,e.lineCap=`butt`,e.beginPath(),e.moveTo(30,30),e.lineTo(104,104),e.stroke()}),this.extra.bus=this.paint(124,310,e=>{e.fillStyle=`#edece1`,e.fillRect(0,0,124,310),e.fillStyle=`#20706e`,e.fillRect(0,0,124,42),Y(e,`公車站`,62,22,27,`white`),Y(e,`公益路`,62,64,28,`#253638`);for(let t=0;t<6;t++)x3(e,9,90+t*35,106,28,5,t%2?`#ec8929`:`#149660`),Y(e,[`23`,`27`,`72`,`81`,`107`,`290`][t],62,106+t*35,22,`#fff`)}),this.extra.culture=this.paint(456,278,e=>{e.fillStyle=`#135148`,e.fillRect(0,0,456,278);for(let t=0;t<36;t++)e.fillStyle=[`#358b75`,`#2d9a7c`,`#c3d266`,`#428963`,`#a6c847`][t%5],e.beginPath(),e.ellipse(375+this.rng()*90,260-this.rng()*240,26,80,-1+this.rng(),0,7),e.fill();Y(e,`綠意生活`,168,98,63,`#fff`,800),Y(e,`P A R K   L I F E`,167,157,28,`#ffe7b9`,400),Y(e,`台 中   ｜   草 悟 道`,166,223,23,`#e8f9fb`,600)}),this.extra.photo=this.paint(444,260,t=>{t.drawImage(e.storefronts,0,0,505,500,0,0,444,260),t.fillStyle=`rgba(44,15,13,.57)`,t.fillRect(0,0,445,260),Y(t,`每日出爐`,222,107,74,`#fff2d0`,800),Y(t,`PÂTISSERIE   &   BOULANGERIE`,222,181,20,`#f0d9b0`,500,420,`Arial`)}),this.extra.pole=this.paint(136,120,e=>{e.fillStyle=`#383b3a`,e.fillRect(0,0,136,120);for(let t=0;t<=12;t++)e.fillStyle=`#ebb830`,e.beginPath(),e.moveTo(t*24-12,0),e.lineTo(t*24+1,0),e.lineTo(t*24-90,120),e.lineTo(t*24-103,120),e.fill()}),this.extra.paving=this.paint(256,256,e=>{let t=c(12345);e.fillStyle=`#74716a`,e.fillRect(0,0,256,256);for(let n=0;n<8;n++)for(let r=-1;r<5;r++){let i=Math.round(151+t()*40);e.fillStyle=`rgb(`+i+`,`+(i-5)+`,`+(i-14)+`)`,e.fillRect(r*64+n%2*32,n*32,62,30)}}),this.y+=this.line+8,this.x=0,this.line=0;for(let t=0;t<6;t++)this.local.push(this.paint(432,432,n=>{n.drawImage(e.market,t%3*512+4,Math.floor(t/3)*512+3,504,502,0,0,432,432)}));this.extra.goods=this.paint(234,218,t=>{t.drawImage(e.market,0,250,200,253,0,0,234,218)}),this.extra.veg=this.paint(232,222,t=>{t.drawImage(e.market,1340,278,188,225,0,0,232,222)}),this.extra.lawn=this.paint(443,147,e=>{e.scale(.85,.9),e.fillStyle=`#594e44`,e.fillRect(0,0,520,164),Y(e,`臺 中 市 民 廣 場`,260,65,57,`#fcf6e3`,630,460),Y(e,`TAICHUNG  CIVIC  SQUARE`,260,125,24,`#fff7e8`,500,451,`Arial`)});for(let[e,t]of[`草悟道`,`綠園道`,`鮮果`,`蔬菜`,`小吃`].entries())this.extra[`banner`+e]=this.paint(56,172,n=>{n.scale(.78,.755),n.fillStyle=[`#046757`,`#188176`,`#b83c23`,`#37703e`,`#c1491e`][e],n.fillRect(0,0,72,227);let r=t.length;for(let e=0;e<r;e++)Y(n,t[e],36,112+(e-(r-1)*.5)*63,52,`#fffada`,810,60);n.fillStyle=`#f5ce6c`,n.fillRect(0,210,72,17)});this.tex=v3(t),this.tex.anisotropy=8}},e6=[.003,.006,.497,.994],t6=[.504,.506,.746,.994],n6=[.754,.506,.996,.953],r6=[.504,.006,.746,.496],i6=[.754,.006,.996,.496];function a6(){let e=_3(1024,512),t=c(73198);e.fillStyle=`#fff`,e.fillRect(0,0,1024,512);for(let n=0;n<512;n+=64)for(let r=0;r<512;r+=64){e.fillStyle=`#8c8982`,e.fillRect(n,r,64,64);let i=183+Math.floor(t()*24);e.fillStyle=`rgb(`+i+`,`+i+`,`+(i-4)+`)`,e.fillRect(n+1,r+1,63,63)}for(let n=0;n<150;n++){let r=t()*512,i=t()*512,a=t()*88+10,o=e.createRadialGradient(r,i,0,r,i,a);o.addColorStop(0,n%5==1?`#fff3`:`#1e293221`),o.addColorStop(1,`#29313100`),e.fillStyle=o,e.fillRect(r-a,i-a,a*2,a*2)}for(let n=0;n<28e3;n++)e.fillStyle=n%2?`#0002`:`#fff3`,e.fillRect(t()*512,t()*512,t()*2+1,t()*4+.8);for(let t=0;t<32;t++)e.strokeStyle=`rgba(32,42,58,`+(1-t/32)*.034+`)`,e.lineWidth=t+1,e.strokeRect(0,0,512,512);for(let t=512;t<768;t+=8)e.fillStyle=`#abbbbb`,e.fillRect(t,0,8,256),e.fillStyle=`#dfe9ea`,e.fillRect(t,0,2,256),e.fillStyle=`#829399`,e.fillRect(t+6,0,2,256);for(let t=0;t<10;t++)for(let n=0;n<9;n++)e.fillStyle=n%3==0?`#294865`:`#344e69`,e.fillRect(768+25.6*t,17+26*n,24,24.8);e.fillStyle=`#34475b`,e.fillRect(512,256,256,256),e.fillStyle=`#dadfdb`,e.fillRect(519,263,242,242);let n=(t,n,r)=>{e.fillStyle=r,e.beginPath(),e.arc(t,384,n,0,Math.PI*2),e.fill()};n(640,103,`#454e4d`);for(let t=0;t<12;t++)e.save(),e.translate(640,384),e.rotate(t*Math.PI/6),e.fillStyle=`#718081`,e.fillRect(2,17,14,80),e.restore();return n(640,22,`#c7cdcb`),n(896,125,`#afb7bf`),n(896,107,`#dde2e2`),n(896,37,`#828c96`),new eg({map:v3(e),vertexColors:!0})}function o6(e,t,n,r,i,a,o,s){let l=e.apply(t,r),u=c(Math.round(l.x*11239+l.z*8101+n*227+a*9)),d=n+.323,f=r-a*.5,p=[0xbbbeb7,0xadc4b9,0xd2cbb9,0xbcc5cb][Math.floor(u()*4)];e.floor(t,d,f,i+.11,a+.08,p,e6);for(let n of[-1,1])e.box(t+n*(i/2-.055),d,f,.156,.352,a,0xb2b2aa),e.box(t,d,f+n*(a/2-.05),i,.352,.146,0xc5c3bb);if(o){let a=[7049361,0x9b9186,7836581,6911864,0xc0977b,7901328][Math.floor(u()*6)];e.floor(t+.13*i,n+2.535,r-5.1,i*.697,6.107,a,t6),e.box(t+.13*i,n+2.528,r-5.1,.074,.058,6.12,0xa5b0b3)}s&&(e.floor(t-i*.25,n+2.065,r-1.82,.298,.298,0xb5b9b3,i6),e.rod([t-i*.187,d+.053,r-1.82],[t-i*.371,d+.053,r-1.82],.062,7569284),e.rod([t-i*.371,d+.053,r-1.82],[t-i*.371,d+.053,r-a+.81],.062,7569284));let m=r-a+1.23,h=u()<.58?2:1;for(let n=0;n<h;n++){let r=t+i*.32-1.4*n;e.floor(r,d+.008,m,1.34,1.34,6845040,e6),e.box(r,d,m,1.063,.627,1.06,9278093),e.floor(r,d+.636,m,1.047,1.047,0xf1f5f5,r6)}let g=u();if(g<.19){let a=o?n+2.61:d+.45,s=o?t+i*.13:t;e.box(s,a-.09,r-5.27,i*.51,.096,2.83,0x989f9a),e.floor(s,a+.019,r-5.27,i*.504,2.76,0xb5cbdb,n6)}else if(!o&&g<.64){let n=t+i*(u()-.5)*.33,a=2.64+u()*1.57;e.box(n,d,f,a,1.79,3.19,9014663),e.floor(n,d+1.81,f,a+.29,3.36,u()<.4?0x9c856c:9612729,t6),e.floor(t+i*.32,d+.061,r-3.1,1.14,1.14,7565675,e6),e.floor(t+i*.32,d+.071,r-3.1,.85,.85,0xb2c3c5,i6)}else if(g>.81)for(let n=0;n<3;n++){let o=t-i*.34+n*.601;e.box(o,d+.04,r-a+.57,.48,.26,.65,0x9c795e),e.floor(o,d+.31,r-a+.57,.46,.61,4875583,e6)}}function s6(e,t,n,r,i,a){e.frame(t,n);let o=c(Math.floor(t*921+n*415+r)),s=(t,n,r,i,a,o)=>{e.floor(t,n,r,i,a,o,e6),e.floor(t,n+.024,r,i-.31,a-.31,7830649,e6),e.floor(t,n+.035,r,i-.58,a-.58,o,e6)};s(0,r+.08,0,i,i*.89,0xc2bbad);let l=r+(a?7.65:4.9),u=i*(a?.58:.69),d=i*(a?.62:.76);if(a)for(let t of[-1,1]){s(0,r-.54,i*.35*t,i*1.11,4.1,9871006),s(i*.46*t,r+2.05,0,1.57,i*.94,0x9b9f9e),s(0,r+6,i*.25*t,i*.88,i*.38,9742766),e.floor(i*.36*t,r+6.08,0,2.5,i*.65,8557460,t6);for(let n=0;n<4;n++)e.floor(i*.36*t,r+6.12,i*(n-1.5)*.15,1.22,2.27,4936534,e6),e.floor(i*.36*t,r+6.15,i*(n-1.5)*.15,1.08,2,0x9aa8a8,t6)}s(0,l,0,u,d,o()<.5?0xa1aab0:0xbab9ae);let f=Math.max(2,Math.floor((d-3)/2.83)),p=u*.32;for(let t=0;t<f;t++){let n=(t-(f-1)/2)*2.8;e.floor(-p,l+.08,n,2.65,2.59,5463131,e6),e.floor(-p,l+.25,n,2.21,2.22,0xc2c8c4,r6)}for(let t of[-1,1])e.floor(-p+1.62+t*.16,l+.078,0,.21,f*2.8+.19,6450545,e6),e.floor(-p+1.62+t*.16,l+.14,0,.14,f*2.8,0xbcc1ba);let m=a||o()<.52,h=m?Math.max(1,Math.floor((d-1)/4.1)):1;for(let t=0;t<h;t++){let n=(t-(h-1)/2)*4.1;e.floor(u*.14,l+.071,n,u*.51,3.72,5791585,e6),e.floor(u*.14,l+.22,n,u*.49,3.51,0xaebec8,m?n6:t6)}}function c6(e,t,n,r,i){let a=c(Math.floor(t*34457+n*91821)),o=r-33.5,s=i-33.5;if(o<6||s<6)return;e.frame(t,n);let l=Math.max(1,Math.round(o/14.3)),u=Math.max(1,Math.round(s/19.8)),d=o/l,f=s/u;e.floor(0,.174,0,o+5.6,s+5.6,7763056,e6);for(let t=0;t<l;t++)for(let n=0;n<u;n++){let r=(t+.5)*d-o/2,i=(n+.5)*f-s/2,c=d-.29-(t%2?1.5:.64),l=f-2.2-a()*1.35,u=4.6+a()*4.1,p=[0xaaa399,0xa4b8b4,0xbbc1b9,9801091,8030857][Math.floor(a()*5)];e.box(r,.19,i,c,u-.21,l,7433829),e.floor(r,u,i,c+.024,l+.024,p,a()<.29?t6:e6);let m=c*(.26+a()*.32),h=r+(c-m)*(a()-.5);e.box(h,u,i-.11*l,m,1.9,l*.418,0x989e9e),e.floor(h,u+1.92,i-.11*l,m+.27,l*.428,a()<.45?7574436:9537153,t6),a()<.77&&(e.floor(r+c*.33,u+.041,i+l*.338,1.57,1.57,6645092,e6),e.floor(r+c*.33,u+.062,i+l*.338,1.34,1.34,0xcecfbf,a()<.49?i6:r6))}}var l6=[0xf2efdb,0xf8f2ea,0xf1e5d7,0xe6e5d9,0xe5e6e3,0xcdd4d5,0xe8ded5],u6=[0xc6beb0,0xa1978c,0xaaa7a0,0xd5d1c9,0xddd4c6,0xaab2ac],d6=[0xc2d9a9,0xa2c4a5,9681031,0xcfdba3,9945222,0xb4cd78,0xabc792];function f6(e,t,n,r,i){let a=[[e,t,n,r]];for(let e of i){let t=[];for(let[n,r,i,o]of a){if(e.x1<=n||e.x0>=r||e.z1<=i||e.z0>=o){t.push([n,r,i,o]);continue}e.x0>n&&t.push([n,e.x0,i,o]),e.x1<r&&t.push([e.x1,r,i,o]);let a=Math.max(n,e.x0),s=Math.min(r,e.x1);e.z0>i&&t.push([a,s,i,e.z0]),e.z1<o&&t.push([a,s,e.z1,o])}a=t}return a}var p6=class{g=new S3;detail=new S3;roofs=new S3;tree=new S3;leaves=new S3;ao=new S3;pavement=new S3;grass=new S3;rng;env;length;road;x;z;yaw;gap;constructor(e,t,n,r,i,a,o,s){this.env=e,this.rng=t,this.length=n,this.road=r,this.x=i,this.z=a,this.yaw=o,this.gap=s;for(let e of[this.g,this.detail,this.tree,this.leaves,this.ao,this.pavement,this.grass,this.roofs])e.frame(i,a,o)}bush(t,n,r,i,a,o){let s=this.rng;for(let c=0;c<o;c++){let o=s()*e*2,c=Math.cos(o),l=Math.sin(o),u=i*(.44+s()*.39),d=t+(s()-.5)*i*.85,f=r+(s()-.5)*i*.85,p=n+(s()-.48)*a,m=u*(s()-.5);this.leaves.quad([d-c*u,p-a*.62,f-l*u],[d+c*u,p-a*.62,f+l*u],[d+c*u+l*m,p+a*.66,f+l*u-c*m],[d-c*u+l*m,p+a*.66,f-l*u-c*m],d6[Math.floor(s()*d6.length)],p3,.52,!0)}if(o>=3)for(let e=0;e<(o>5?5:3);e++){let s=e*2.4+t*2.1,c=i*(.58+.14*Math.sin(s*1.74)),l=t+.19*i*Math.sin(s),u=r+.21*i*Math.cos(s),d=n+a*(.18+.12*Math.cos(e+1)),f=Math.cos(s)*c,p=Math.sin(s)*c,m=[l-f-p,d-.09*a,u-p+f],h=[l+f-p,d+.06*a,u+p+f],g=[l+f+p,d+.19*a,u+p-f],_=[l-f+p,d+.12*a,u-p-f];this.leaves.quad(m,h,g,_,d6[(o+e)%d6.length],p3,.72,!0)}}plant(t,n,r,i=!1){let a=this.rng,o=this.tree,s=this.detail,l=(3.4+a()*1.7)*r,u=r*(.13+a()*.09);if(!i){s.floor(t,.191,n,1.44,1.44,6448990),s.floor(t,.195,n,1.25,1.25,5588277);for(let e=0;e<3;e++)s.box(t-.73+e*.72,.185,n+.7,.69,.108,.12,9537400)}this.ao.floor(t,.22000000000000003,n,3.3,3.3,0xffffff,p3);let d=[t+(a()-.5)*.34,l*.72,n+(a()-.5)*.46],f=c(Math.round(t*15143+n*14415)),p=[t+(f()-.5)*u*1.5,l*.323,n+(f()-.5)*u*.88];o.rod([t,.17,n],p,u*1.28,7496275,u*.91,9),o.rod(p,d,u*.93,6574148,u*.73,9);for(let r=0;r<5;r++){let i=e*(r*.4+f()*.15),a=u*(1.97+f()*.74),s=[t+a*Math.sin(i),.21200000000000002,n+a*Math.cos(i)];o.rod(s,[t,.44+f()*.46,n],u*.28,6640194,u*.86,4)}let m=i?5:4;for(let i=0;i<m;i++){let s=(i+a()*.5)/m*e*2,c=Math.sin(s)*r,p=Math.cos(s)*r,h=[d[0]+c,l*(.94+a()*.21),d[2]+p],g=[t+c*(1.5+a()),l*(1.28+a()*.3),n+p*1.75],_=[d[0]+c*.43+p*(f()-.5)*.18,d[1]+(h[1]-d[1])*.6,d[2]+p*.37];o.rod(d,_,u*(.49+f()*.34),6707015,u*.49),o.rod(_,h,u*.5,7034954,u*.38),f()<.55&&o.rod(_,[_[0]-p*.51,_[1]+.59,_[2]+c*.61],u*.22,5851712,u*.054,4),o.rod(h,g,u*.39,7561295,u*.12),o.rod(h,[g[0]+p,g[1]-.52,g[2]-c],u*.22,6245948,.028,4),this.bush(g[0],g[1],g[2],2.55*r,2.47*r,4)}this.bush(t,l*1.54,n,3.67*r,2.94*r,7)}shrub(e,t,n){this.detail.box(e,.18,t,n,.48,.91,0x9b9388),this.detail.box(e,.62,t,n+.11,.12,1.02,0xbbb4a8),this.detail.floor(e,.75,t,n-.16,.85,5325621);for(let r=-n/2+.32;r<n/2;r+=.68)this.bush(e+r,.93,t,.94,.73,3);this.ao.floor(e,.195,t,n+1.2,1.9,0xffffff,p3)}light(e){let t=this.detail;t.pole(e,.16,-.57,.18,.59,6844788,.15),t.pole(e,.5,-.57,.097,6.3,8949133,.066),t.rod([e,6.76,-.57],[e,7.42,.25],.067,9081493,.055),t.rod([e,7.41,.24],[e,7.61,1.52],.055,9081493,.048),t.box(e,7.54,1.71,.41,.145,.94,6908264),t.box(e,7.505,1.75,.338,.063,.765,0xfff7d8),this.ao.floor(e,.19,-.57,1.65,1.65,0xffffff,p3)}power(t,n){let r=this.detail,i=-1.23;r.pole(t,0,i,.157,9.27,9473668,.097,8),r.box(t,8.4,i,.144,.14,1.67,5461073),r.box(t,6.6,i,.22,.57,.53,4605252),r.box(t-.17,4.83,i,.42,.71,.49,0xd0cfbf),r.box(t,.15,i,.293,1.22,.29,0xffffff,this.env.atlas.extra.pole);for(let a=-1;a<3;a++){let o=a===2?6.8:8.68,s=i+a*.55;if(r.pole(t,o-.24,s,.073,.25,4408641),n===0)continue;let c=[t,o,s];for(let i=1;i<=7;i++){let l=i/7,u=[t+l*n,o-(a===2?.6:.36)*Math.sin(l*e),s];r.rod(c,u,a===2?.022:.012,2501424,void 0,3),c=u}}}stall(e,t,n,r,i,a){let o=this.env.atlas,s=this.detail,c=e-t*.25,l=n-.84,u=i===1?0xaa3424:0x993322;for(let e of[-1,1]){let i=c+e*t*.162;s.pole(i,.17,r+1.08,.029,l-.24,8420980,.023,6),s.rod([i,l-.07,r+1.08],[i,n-.37,r-.02],.034,8683894,.026,6)}if(i!==1)for(let e=0;e<3;e++){let t=c+(e-1)*.819,n=i===0?4556400:0xb94628;s.box(t,.173,r+.707,.78,.67,.703,n),s.box(t,.64,r+.768,.8,.132,.76,0x9e6e3d),s.quad([t-.384,.698,r+1.12],[t+.384,.698,r+1.12],[t+.384,1.2,r+.442],[t-.384,1.2,r+.442],0xffffff,e===1?o.extra.veg:o.extra.goods),s.wall(t,.18,r+1.063,.754,.54,0xeae3de,i===2?o.extra.veg:o.extra.goods),s.box(t,.698,r+1.129,.796,.069,.058,0x9c7348);for(let e of[-1,1])s.rod([t+.381*e,.704,r+1.129],[t+.381*e,1.205,r+.441],.033,9858376,.026,4)}else{s.box(c,.17,r+.583,1.87,.841,.85,0xa8a9a3),s.box(c,.966,r+.591,1.96,.155,.96,0xc3c4bd);for(let e of[-1,0,1]){let t=c+e*.576;for(let n=0;n<2+(e===1?2:0);n++)s.pole(t,1.115+n*.154,r+.667,.266,.146,0xbc834d,.266,12),s.pole(t,1.225+n*.154,r+.667,.271,.029,9065518,.269,12)}s.wall(c,.386,r+1.026,1.546,.469,0xffffff,o.bands[26])}let d=e+t*.405;s.pole(d,.173,r+1.18,.028,2.28,0xe0dccc,.022,6),s.box(d,.17,r+1.18,.32,.19,.39,5461074),s.rod([d,2.433,r+1.174],[d,2.433,r+1.83],.022,0xf9ece0,.016,5);for(let e of[-1,1]){let t=d+.018*e,n=r+1.52+e*.292,a=r+1.52-e*.292;s.quad([t,.648,n],[t,.652,a],[t,2.42,a],[t,2.42,n],0xffffff,o.extra[`banner`+[2,4,3][i]])}if(a){let i=n+1.32;this.g.box(e,i,r+.523,t*1.38,2.14,.421,u),this.g.wall(e,i+.065,r+.745,t*1.356,2.01,0xffffff,o.bands[21]);for(let t of[-1,1])for(let n=0;n<3;n++){let i=e+t*(1.56+n*.49);s.pole(i,2.003,r+1.56,.119,.15,0xd75b20,.21,8),s.pole(i,2.153,r+1.56,.209,.23,0xd72612,.19,8),s.pole(i,2.383,r+1.56,.189,.119,0xd83213,.077,8),s.pole(i,1.884,r+1.56,.037,.158,0xffb135,.032,6),s.pole(i,2.49,r+1.56,.018,.44,4270100,.017,4)}}}square(e){let t=this.detail,n=this.env.atlas;for(let n of[-1,1]){let r=n*e*.59;for(let e=0;e<3;e++)t.box(r,.159,-4.68-e*.642,12.7,.18*(e+1),.68,0xbcb4a7),t.box(r,.318+e*.179,-4.35-e*.642,12.73,.045,.08,0xd6d3c4)}let r=e*.325;this.g.box(r,.167,-2.64,4.94,1.76,.55,6117454),this.g.box(r,.166,-2.59,5.32,.242,.833,7366747),this.g.wall(r,.431,-2.354,4.76,1.445,0xf7f4df,n.extra.lawn);for(let r=-e+16;r<e-11;r+=32){t.pole(r,.168,-1.16,.052,4.36,5134937,.046,8),t.rod([r,4.423,-1.17],[r,4.423,-.07],.038,5397599);for(let e of[-1,1]){let i=r+e*.025,a=-.629+e*.451,o=-.629-e*.451;t.quad([i,1.69,a],[i,1.69,o],[i,4.405,o],[i,4.405,a],0xffffff,n.extra.banner0)}}}building(e,t,n){let r=this.rng,i=this.g,a=this.detail,o=this.env.atlas,s=this.road.lanes===1,c=this.g.apply(e,0),l=Math.abs(Math.round(e/t+17)),u=c.x>143&&c.x<464&&c.z>34&&c.z<299&&(this.road.id===`zhongmei`||this.road.id===`north`),d=[`xiangshang`,`shengping`,`zhongcheng`,`huamei`,`gongzheng`].includes(this.road.id)&&l%4!=1,f=u&&this.road.id===`zhongmei`&&this.z>148&&Math.abs(c.x-246)<4,p=u&&(l%5!=1||f),m=l%3,h=n??Math.floor(r()*C3.length),g=p?[20,26,17][m]:h===21?3:h,_=d?o.local[3+l%3]:p?o.local[m]:o.stores[C3[g][4]],v=Math.floor(r()*4),y=u6[Math.floor(r()*u6.length)],b=l6[Math.floor(r()*l6.length)],x=10+r()*3.2,S=-(s?2.42:3.06)-r()*.77,C=3.18+r()*.27,w=C+1.12,T=1+Math.floor(r()*(s?4:5)),E=!u&&t>=11&&r()<.54,D=E?8+Math.floor(r()*9):T,O=w+3.17*D,k=S+.22;if(i.box(e,.11,S-x/2-1.35,t-.018,w-.12,x-2.56,8222576),i.wall(e,.17,S-2.57,t-.24,C-.1,0xf7f3e6,_,.62),i.box(e,C-.22,S-1.1,t,1.35,2.9,y),i.box(e-t/2+.16,.16,S-.22,.39,C,.57,y),t>=10.4&&i.box(e+.35,.15,S-.17,.32,C,.48,y),!d)i.wall(e,C-.18,k+.159,t-.18,1.24,0xffffff,o.bands[g]);else{i.box(e,C-.21,k+.121,t-.06,1.273,.194,l%2==1?7430226:6182739);for(let n=0;n<t/.247;n++)a.box(e-t*.49+.245*n,C-.165,k+.232,.057,1.171,.164,4406841);i.box(e-t*.418,.16,k-.411,1.54,3.078,.772,8353387),a.pole(e+t*.34,.16,k+.343,.28,.57,9597027,.335,8),this.bush(e+t*.34,1.32,k+.343,.96,1.59,5)}a.box(e,C+1.04,k+.115,t-.08,.082,.22,4802627),a.box(e,C-.25,k+.19,t-.02,.094,.32,3618617);for(let n of[-1,1])a.box(e+n*(t/2-.12),C-.2,k+.12,.07,1.29,.112,8485489);if(Math.abs(e)>this.length/2-t*1.6){let n=Math.sign(e),r=e+t*.501*n,a=k-x/2,s=a+x*.46*n,c=a-x*.46*n,l=(e,t,n,a)=>i.quad([r,e,s],[r,e,c],[r,e+t,c],[r,e+t,s],0xf3efdf,n,a);l(.14,C-.35,_,.59),d||l(C-.17,1.2,o.bands[g],.92),i.box(r,.13,k-.29,.34,C-.29,.52,y),i.box(r,C-.23,a,.46,.095,x,4867652)}let A=o.houses[v],j=E?o.tower[Math.floor(r()*3)]:A,M=E?7:4;for(let n=0;n<D;n+=M){let r=Math.min(M,D-n),a=j[3]-(j[3]-j[1])*r/M,o=[j[0],a,j[2],j[3]],s=k-x,c=e-t*.5,l=e+t*.5,u=w+n*3.17,d=r*3.17;t>9.66&&!E?(i.wall(e-t*.25,u,k,t*.5,d,b,o,.77),i.wall(e+t*.25,u,k,t*.5,d,b,o,.77)):i.wall(e,u,k,t,d,b,o,.8);for(let e of[-1,1]){let t=e===1?l:c,n=e===1?k:s,r=e===1?s:k;i.quad([t,u,n],[t,u,r],[t,u+d,r],[t,u+d,n],0xc2b9b1,o,.7)}i.wall(e,u,s,-t,d,0xbfbaba,o)}i.box(e,O,k-x/2,t+.23,.31,x+.18,y);let N=!1,P=!1;if(E){for(let n=0;n<3;n++){let r=e-.5*t+n*t*.5;i.box(r,w,k+.16,.36,O-w+.82,.46,y)}for(let n=0;n<D;n+=2)i.box(e,w+n*3.17,k,t,.22,.69,y)}else{r()<.75&&(N=!0,i.box(e+.13*t,O+.23,k-5.1,t*.68,2.23,5.9,0xb6b6ad),i.box(e+.13*t,O+2.4,k-5.1,t*.7,.12,6.12,5404279)),r()<.47&&(P=!0,i.pole(e-t*.25,O+.12,k-1.82,.78,1.7,0xa7adb1,.8,10),i.pole(e-t*.25,O+1.82,k-1.82,.84,.24,0xa7adb1,.18,10));for(let n=0;n<D;n++){if(r()<.24){let i=e+(r()<.5?-.32:.26)*t,s=w+n*3.17+.14;a.box(i,s,k+.19,.97,.68,.48,0xc7c3b6),a.wall(i,s+.02,k+.436,.95,.64,0xffffff,o.extra.ac)}(v===1||v===3||r()<.21)&&a.box(e,w+n*3.17-.03,k,t,.13,.52,y)}a.pole(e-t/2+.08,w,k+.06,.051,O-w,9276545,.048,5)}if(o6(this.roofs,e,O,k,t,x,N,P),!s&&!d&&r()<.14&&(i.box(e,w+.31,k+.34,t*.98,4.75,.29,7829359),i.wall(e,w+.34,k+.495,t*.96,4.67,0xffffff,r()<.5?o.extra.culture:o.extra.photo)),!d&&(s||r()<.53)){let n=[0xb84027,4221018,3361624,0xdad6bb,0xcc8a38][Math.floor(r()*5)],i=C-.41,o=e-t*.49,s=k+.19,c=t*.98;if(a.quad([o,i-.4,s+1.29],[o+c,i-.4,s+1.29],[o+c,i,s],[o,i,s],n),a.wall(e,i-.68,s+1.28,c,.29,n),u)for(let e=0;e<7;e++){let t=o+e*c/7,n=t+c/14;a.quad([t,i-.39,s+1.29],[n,i-.39,s+1.29],[n,i+.01,s],[t,i+.01,s],0xf1e7d4),a.wall((t+n)/2,i-.68,s+1.292,n-t,.29,0xf1e7d4)}}if(!d&&!f&&(r()<(s?.89:.78)||n!==void 0)){let n=e-t/2+.52,s=3.5+r()*1.83,c=k+.42,l=c+1.08+.21*r(),u=w-.63+r()*1.1;i.box(n,u-.038,(c+l)/2,.21,s+.089,l-c+.09,5658456);for(let e of[1,-1]){let t=n+e*.113,r=e===1?l:c,a=e===1?c:l;i.quad([t,u,r],[t,u,a],[t,u+s,a],[t,u+s,r],0xffffff,o.blades[g])}for(let e of[.2,.85])a.box(n,u+s*e,k+.24,.08,.07,.59,6842734)}if(p)this.stall(e,t,C,k,m,f);else if(!d&&(u||r()<.45)){let n=e-.22*t;a.box(n,.16,k+.55,.72,1.22,.28,6509642),a.wall(n,.34,k+.696,.66,1,0xffffff,o.extra.photo),a.box(n+1,.17,k+.64,.61,.5,.63,0xa75837),this.bush(n+1,1,k+.64,.67,1.08,3)}this.ao.floor(e,.2,k-.54,t*1.5,4.8,0xffffff,p3)}open(e,t=0){return!this.gap||e+t/2<this.gap[0]-.3||e-t/2>this.gap[1]+.3}spans(e,t){return!this.gap||this.gap[1]<=e||this.gap[0]>=t?[[e,t]]:[[e,this.gap[0]],[this.gap[1],t]].filter(([e,t])=>t-e>.01)}street(e,t,n){let r=this.length/2,i=this.rng,a=this.g,o=this.env.atlas,s=4.48;for(let[e,t]of this.spans(-r,r))this.pavement.floor((e+t)/2,.166,-2.87,t-e,5.74,0xffffff,[(e+r)/s,0,(t+r)/s,5.74/s]);for(let[e,t]of this.spans(-r,r))a.box((e+t)/2,0,-.11,t-e,.17,.2,0xb5b1aa,m3,.36);for(let e=-r;e<r-.8;e+=1.13)this.open(e+.55,1.1)&&this.detail.box(e+.55,.17,-.1,1.1,.016,.18,0xbebcb3);for(let e of[-1,1]){this.detail.floor(e*(r-2.6),.19,-1.01,3.22,2,0xd5c9b5);for(let t=0;t<9;t++)this.detail.floor(e*(r-4+t*.35),.192,-1.58,.31,.4,0xcf9e41)}if(t){this.square(r);let e=this.length-9,t=17/e;for(let[n,r]of this.spans(-e/2,e/2))this.grass.floor((n+r)/2,.158,-17,r-n,29,0xc9dfbc,[(n+e/2)*t,0,(r+e/2)*t,4]);if(this.gap){let[n,r]=this.gap;this.grass.floor((n+r)/2,.158,-18.9,r-n,25.2,0xc9dfbc,[(n+e/2)*t,15.2/29,(r+e/2)*t,4])}for(let e=-r+9;e<r-8;e+=11+i()*8){let t=-6.9-i()*2,n=1.45+i()*.53;this.open(e,8)&&this.plant(e,t,n,!0),this.plant(e,-16-i()*6,1.66+i()*.3,!0),this.open(e+2.9,5.67)&&this.shrub(e+2.9,-4.8,5.67),this.open(e-1,2.51)&&(this.detail.box(e-1,.17,-2.81,2.3,.4,.54,0x9c8673),this.detail.box(e-1,.49,-2.81,2.51,.09,.67,8801328))}}else{let t=e?15.68:3,n=this.length-2*t,i=Math.max(1,Math.round(n/(this.road.lanes===2?10.3:7.44))),a=n/i;for(let e=0;e<i;e++){let n=-r+t+(e+.5)*a,i=this.road.id===`gongyi`&&this.z>0&&this.z<100?(this.x>0?[1,6,2,3,19,4,11,14,23,9,5,12,13]:[13,4,15,3,14,22,17,5,0,10,7,11,6])[e]:void 0;this.building(n,a,i)}}if(n)for(let e=-r+12;e<r-8;e+=24)this.shrub(e,-1,3.2);for(let e=-r+9;e<r-5;e+=(t||n?8.1:12.8)+i()*6.42){if(this.road.lanes===1&&i()<.57)continue;let n=(t?1.34:.91)+i()*.36;this.open(e,1.5)&&this.plant(e,-1.08,n),i()<.4&&this.open(e+3.04,2.62)&&this.shrub(e+3.04,-.86,2.62)}for(let e=-r+18.4;e<r-7;e+=32.2)this.open(e,1.7)&&this.light(e);if(!t&&(this.road.lanes===1||i()<.69))for(let e=-r+14;e<r-8;e+=32)this.power(e,e+32<r-8?32:0);if(this.road.lanes===2&&r>63){let e=-r*.33;a.pole(e,.16,-.57,.052,3.11,7107954),a.box(e,1.06,-.58,.9,2.08,.13,5334885),a.wall(e,1.1,-.502,.81,2.02,0xffffff,o.extra.bus),this.detail.box(e-1,.16,-.87,.77,.86,.56,8617329)}}bake(e,t){let n=n=>{let r=new tl;return t.push({o:r,x:this.x,z:this.z,radius:this.length/2,reach:n}),e.add(r),r},r=n(209),i=n(69),a=n(127);this.g.bake(r,this.env.facades),this.pavement.bake(r,this.env.paving,!1,!0),this.grass.bake(r,this.env.turf,!1,!0),this.detail.bake(i,this.env.facades),this.roofs.bake(i,this.env.roofs,!1,!0),this.ao.bake(i,this.env.ao,!1,!1),this.tree.bake(a,this.env.bark),this.leaves.bake(a,this.env.leaves)}};function m6(e,t,n,r,i,a,o,s=!1){let c=t.atlas.tower[o];e.frame(n,r);let l=Math.ceil(i/24),u=i/l;for(let t=0;t<l;t++)e.box(0,t*u,0,a,u,a*.89,s?0xb3cbd7:0xe7e9df,c,.87),e.box(0,t*u,0,a+.54,.52,a*.89+.45,0xa19789);if(s){for(let t of[-1,1])e.box(a*.46*t,0,0,1.57,i+2,a*.94,0xddd7c8),e.box(0,i-1.85,a*.35*t,a*1.11,1.27,4.1,0xe3e1dc),e.box(0,i+5,a*.25*t,a*.88,.92,a*.38,0xc8d3d8);e.box(0,i,0,a*.58,7.55,a*.62,9548737,c),e.pole(-a*.38,i,0,.45,17,0xd0ced0,.12)}else e.box(0,i,0,a*.69,4.8,a*.76,0xacafa8)}var h6=class{pieces=[];built=new Set;jobs=[];scene;env;constructor(t,n){this.scene=t,this.env=n;let r=g,i=_,a=new S3,o=new S3,s=c(223),l=(e,t,r,i,s,c=!1)=>{m6(a,n,e,t,r,i,s,c),s6(o,e,t,r,i,c)};l(52,-352,108,35,1,!0),l(-32,-202,67,24,2,!0),l(-51,-239,42,21,0),l(26,-121,34,20,1);for(let a=-1;a<r.length;a++)for(let u=-1;u<i.length;u++){let d=r[a]?r[a].at+r[a].half:r[0].at-108,f=r[a+1]?r[a+1].at-r[a+1].half:r.at(-1).at+108,p=i[u]?i[u].at+i[u].half:i[0].at-108,m=i[u+1]?i[u+1].at-i[u+1].half:i.at(-1).at+108,h=(d+f)/2,g=(p+m)/2,_=f-d,v=m-p,y=a===1&&u===0,b=a===0&&u===0;if(!y){b||c6(o,h,g,_,v);let e=2+Math.floor(s()*4);for(let t=0;t<e;t++)l(h+(s()-.5)*(_-40),g+(s()-.5)*(v-43),21+s()*s()*59,15+s()*14,Math.floor(s()*3))}let x=new S3,S=y?[re]:[];for(let[e,t,n,r]of f6(d,f,p,m,S))x.floor((e+t)/2,.151,(n+r)/2,t-e,r-n,y?0xeeeece:0xa6a098,[(e-d)/6,(m-r)/6,(t-d)/6,(m-n)/6]);x.bake(t,y?n.turf:n.pure,!1,!0);let C=[[d,g,e/2,v,r[a],!1],[f,g,-e/2,v,r[a+1],!1],[h,m,0,_,i[u+1],!0],[h,p,e,_,i[u],!0]];for(let e=0;e<C.length;e++){let[r,i,o,s,l,d]=C[e];if(!l)continue;n.cityLamps.row(r,i,o,s,!y&&![`xiangshang`,`shengping`,`zhongcheng`,`huamei`,`gongzheng`].includes(l.id));let f=(a+2)*78+(u+3)*1703+(e+2)*2773,p=y&&l.id===`zhongxing`?[re.x0-r,re.x1-r]:void 0;this.jobs.push({x:r,z:i,build:()=>{let e=new p6(n,c(f),s,l,r,i,o,p);e.street(d,y,b),e.bake(t,this.pieces)}})}}a.bake(t,n.facades),o.bake(t,n.roofs,!1,!0)}update(e,t=!1){if(this.jobs.length){this.jobs.sort((t,n)=>(e.x-t.x)**2+(e.z-t.z)**2-((e.x-n.x)**2+(e.z-n.z)**2));let n=t?32:1;for(;this.jobs.length&&n--;){let n=this.jobs[0];if((e.x-n.x)**2+(e.z-n.z)**2>(t?241:280)**2)break;n.build(),this.jobs.shift()}}for(let t of this.pieces){let n=Math.abs(t.x-e.x),r=Math.abs(t.z-e.z),i=Math.hypot(n,r)-t.radius;t.o.visible=i<t.reach}}},g6=0xf7f6ec,_6=0xecaf26,v6=0xd3382b,y6=7568253,b6=c(7091),x6=class{items=[];bulbs;halo;matrix=new el;constructor(e){let t=new gd({color:0xffffff,toneMapped:!1,fog:!0});this.bulbs=new mf(new ep(1,24),t,1600),this.halo=new mf(new fh(1,1),new Ch({vertexShader:`varying vec2 v;varying vec3 glow;
      void main(){v=uv;glow=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.0);}`,fragmentShader:`varying vec2 v;varying vec3 glow;
      void main(){float t=length(v-.5)*2.;gl_FragColor=vec4(glow,0.62*exp(-5.4*t)*smoothstep(1.,.2,t));
      #include <colorspace_fragment>
      }`,transparent:!0,blending:2,depthWrite:!1}),500);for(let t of[this.bulbs,this.halo])t.frustumCulled=!1,t.instanceMatrix.setUsage(oo),t.setColorAt(0,new q(`#fff`)),t.count=0,e.add(t);this.halo.renderOrder=2}update(e,t){let n=this.matrix,r=[new q(0xff261c),new q(0xffb307),new q(851858)],i=[new q(4203042),new q(3682849),new q(801072)],a=0,o=0;for(let c of this.items){if(s(e,c)>155||Math.sin(c.yaw)*(c.x-e.x)-Math.cos(c.yaw)*(c.z-e.z)<0)continue;let u=t(c.j,c.road),d=u===`green`?2:+(u===`yellow`),f=c.r;for(let e=0;e<3;e++){let t=l(c,(e-1)*f*2.66,-.003);n.position.set(t.x,c.h,t.z),n.rotation.set(0,-c.yaw,0);let s=e===d,u=f*(s?1.03:.96);n.scale.set(u,u,1),n.updateMatrix(),this.bulbs.setMatrixAt(a,n.matrix),this.bulbs.setColorAt(a++,s?r[e]:i[e]),s&&(n.scale.set(f*9,f*9,1),n.updateMatrix(),this.halo.setMatrixAt(o,n.matrix),this.halo.setColorAt(o++,r[e]))}}this.bulbs.count=a,this.halo.count=o;for(let e of[this.bulbs,this.halo])e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}};function S6(e,t,n,r,i,a,o,s,c){let l=c;e.box(i,o-l*1.53,a,8.8*l,3.06*l,1.02*l,2501681),e.box(i,o-l*1.4,a+.29*l,8.58*l,2.8*l,l*.62,1515040);let u=e.apply(i,a+l*.69);t.items.push({...u,yaw:s,j:n,road:r,h:o,r:l});for(let t=-1;t<=1;t++){let n=i+t*l*2.66;e.box(n,o+l*1.11,a+l*1.04,l*2.25,l*.13,l*1.67,3160636),e.box(n-l*1.06,o-.16*l,a+l*1.13,l*.16,1.3*l,1.4*l,1448992),e.box(n+l*1.06,o-.16*l,a+l*1.13,l*.16,1.3*l,1.4*l,1448992)}}function C6(e,t,n,r){let i=new S3,a=new S3;for(let e of[r.east,r.south])for(let o of[1,-1]){let s=e===r.east?r.south:r.east,c=k(e,o),l=e.half,u=s.half,d=u+E;i.frame(r.x,r.z,c),a.frame(r.x,r.z,c);let f=e.lanes===2?19:11,p=(l*2-.6)/f;for(let e=0;e<f;e++){let t=-l+.3+p*(e+.5);a.floor(t,.019,d,p*.61,3.33,g6)}a.floor(l/2+.03,.02,u+T,l-.43,.38,g6);let m=l+.58;if(r.signal){let a=u+.82,o=e.lanes===2?2.6:1.63;i.pole(m,0,a,.127,6.24,y6,.085,10),i.pole(m,0,a,.21,.46,5264471,.19),i.box(m,1.3,a,.31,.77,.36,3028278),i.rod([m,5.93,a],[o-.77,5.93,a],.072,y6,.047,8),i.rod([m,4.72,a],[m-1.6,5.92,a],.053,7305084),e.lanes===2&&i.rod([m,6.12,a],[o-.42,5.93,a],.026,y6);for(let e of[-.37,.37])i.box(o+e,5.470000000000001,a,.067,.55,.08,y6);S6(i,n,r,e,o,a,5.28,c,.177);let l=e.lanes===2?3.77:2.44,d=l*.277,f=o+l/2+1.03;for(let e of[-.28,.28])i.box(f+e*l,5.45,a,.06,.46,.07,y6);i.box(f,5.73-d,a,l+.055,d+.045,.088,0xbfc1b7),i.wall(f,5.74-d,a+.054,l,d,0xffffff,t.atlas.street[s.id]);let p=e.lanes===2?3.95:2.2;if(i.rod([m,4.68,-a],[p-.58,4.68,-a],.055,y6),i.pole(m,0,-a,.096,4.87,6844788,.068,7),i.box(p,4.22,-a,.065,.48,.085,y6),S6(i,n,r,e,p,-a,4.18,c,.154),e.lanes===2){let n=m+.14;i.pole(n,0,u+13.4,.049,2.74,9344409),i.wall(n,2.25,u+13.46,.88,.88,0xffffff,t.atlas.extra[e.limit])}}else i.pole(m,0,u+4.35,.047,3.54,y6),i.wall(m,2.17,u+4.43,.89,.89,0xffffff,t.atlas.extra.stop),i.wall(m,3.12,u+4.43,1.87,.53,0xffffff,t.atlas.street[s.id]),a.floor(2.05,.022,u+8.34,1.72,3.24,g6,t.atlas.extra.word1),i.pole(m,0,u+20.1,.045,2.48,y6),i.wall(m,2.11,u+20.19,.76,.76,0xffffff,t.atlas.extra[e.limit])}i.bake(e,t.facades),a.bake(e,t.line,!1,!0)}function w6(t,n,r,i,a){let o=a-i,s=(i+a)/2,l=O(r,s,1,0),u=new S3().frame(l.x,l.z,l.yaw),d=new S3().frame(l.x,l.z,l.yaw),f=T-E,p=r.half,m=o-T*2,h=(e,t,n,r,i,a=m3)=>u.floor(e,.017,n,r,t,i,a);for(let t of[-1,1]){if(h(t*.155,m,0,.115,_6),h(t*C(r),o-2*E-3.4,0,.108,0xe8e7de),r.lanes===2){let e=t*3.66;for(let t=-m/2+8;t<m/2-5;t+=7.5){let n=Math.min(3.57,m/2-t-5);n>0&&h(e,n,t+n/2,.116,g6)}for(let t of[-1,1])h(e,5.1,t*(m/2-2.55),.13,g6)}for(let e of[-1,1])h(t*(p-.08),14,e*(o/2-7-f*.22),.14,v6);for(let e=-o/2+5;e<o/2-1;e+=12.2+b6()*2.4)d.floor((p-.25)*t,.025,e,.43,.76,0xcfcfcd,n.atlas.extra.grate);for(let e=-m/2+16;e<m/2-8;e+=8.5){if(r.id===`gongyi`&&t===1&&s+e<-240&&s+e>-284||r.id===`zhongxing`&&t===-1&&s-e>re.x0-1.5&&s-e-5.94<re.x1+1.5)continue;let n=r.lanes===2?1.71:1.5;h(t*(p-n/2),.073,e,n-.1,0xd1cec3),h(t*(p-.085),5.94,e+2.97,.06,0xd1cec3),h(t*(p-n/2),.073,e+5.94,n-.1,0xd1cec3)}if(u.frame(l.x,l.z,l.yaw+(t<0?e:0)),r.lanes===2)for(let e=0;e<2;e++){let t=e===0?-1:1;u.floor(S(r,e)+t*.34,.021,-o/2+T+6.9,2.03,4.68,g6,n.atlas.extra[t>0?`right`:`left`])}else u.floor(2.03,.021,-o/2+T+20.2,1.85,3.76,g6,n.atlas.extra.word0);u.frame(l.x,l.z,l.yaw)}let g=c(800+Math.round(r.at*13+s));for(let e=-m/2+16;e<m/2-3;e+=27+g()*20){let t=(g()>.48?1:-1)*(1.04+g()*.59);g()<.37&&d.floor(t,.006,e-.13,1.08,1.84,0xbbbbb9,n.atlas.extra.pavePatch),d.floor(t,.011,e,.694,.694,0xc6c5c1,n.atlas.extra.cover)}for(let e=-m/2+2;e<m/2;e+=5)d.floor(0,.022,e,.084,.129,0xac7d25),d.floor(0,.023,e+.032,.061,.041,0xffe3a0);u.bake(t,n.line,!1,!0),d.bake(t,n.facades,!1,!0)}function T6(e,t,n){let r=new S3;for(let e of[1,-1]){let i=O(n,(n.axis===`z`?e<0:e>0)?n.max:n.min,e,0);r.frame(i.x,i.z,i.yaw);for(let e=-n.half+.95;e<n.half;e+=2)r.box(e,0,-.12,1.82,.88,.39,0xa8a7a4),r.wall(e,.31,.09,1.8,.5,0xffffff,t.atlas.extra.barrier)}r.bake(e,t.facades)}function E6(e,t){let n=new x6(e),r=new S3;r.floor(0,0,0,1600,1600,0xffffff,[0,0,365,365]),t.surface.ground=r.bake(e,t.asphalt,!1,!0);let i=new tl;e.add(i);for(let e of y)C6(i,t,n,e);for(let n of v){let r=x(n);for(let e=0;e<r.length-1;e++){let a=r[e],o=r[e+1];w6(i,t,n,a.at+a.half,o.at-o.half)}T6(e,t,n)}let a=new S3;a.frame(I.x,I.z);for(let e of[-1,1])a.floor(e*I.width/2,.03,0,.12,I.length,g6),a.floor(0,.03,e*I.length/2,I.width,.12,g6);return a.bake(e,t.line,!1,!0),a.frame(I.x,I.z),a.pole(2,0,0,.046,2.71,y6),a.wall(2,2.01,.055,.72,.86,0xffffff,t.atlas.extra.park),a.bake(e,t.facades),tb(e,t),n}function eb(e,t){let n=new tl,r=y.find(e=>e.east.id===`gongyi`&&e.south.id===`meicun`),i=r.east.half,a=r.south.half,o=new S3().frame(r.x,r.z,k(r.east,1)),s=t.atlas.extra.noLeft,c=i+.42;o.pole(c,0,a+7.4,.046,2.95,y6),o.wall(c,1.98,a+7.46,.82,.82,0xffffff,s);let l=a+.82;for(let e of[-.2,.2])o.box(8.72+e,5.42,l,.05,.5,.06,y6);return o.wall(8.72,4.64,l+.06,.78,.78,0xffffff,s),o.bake(n,t.facades),n.visible=!1,e.add(n),n}function tb(e,t){let n=re,r=F.edge-F.length,i=new S3,a=new S3;for(let e=0;e<=F.bays.length;e++){let t=n.x0+e*F.width+(e===0?.1:e===F.bays.length?-.1:0);i.floor(t,.012,(r+F.edge-.3)/2,.12,F.edge-.3-r,g6)}i.floor(F.x,.012,r+.06,n.x1-n.x0-.08,.12,g6),i.bake(e,t.line,!1,!0);for(let e of F.bays){let t=F.x+e*F.width;a.box(t,0,r+.75,1.62,.12,.24,0xa9a59c);for(let e of[-.5,.5])a.box(t+e,.12,r+.75,.3,.004,.245,_6)}let o=0xb5b1aa,s=(n.z0+n.z1)/2;a.box(n.x0-.1,0,s,.2,.17,n.z1-n.z0,o),a.box(n.x1+.1,0,s,.2,.17,n.z1-n.z0,o),a.box(F.x,0,n.z0-.1,n.x1-n.x0+.4,.17,.2,o),a.pole(n.x1+.5,0,n.z0+.45,.046,2.71,y6),a.wall(n.x1+.5,2.01,n.z0+.505,.72,.86,0xffffff,t.atlas.extra.park),a.bake(e,t.facades)}var nb=class{wash=_3(1024,1024);street=v3(this.wash);signs;state={value:new G};vehicle;sources=[];halos;constructor(e,t,n){this.vehicle=n;let r=this.wash;r.fillStyle=`#000`,r.fillRect(0,0,1024,1024),r.globalCompositeOperation=`lighter`,this.street.generateMipmaps=!1,this.street.minFilter=dr;for(let e of y){this.pool(e,21,`#806850`);for(let t of[-1,1])this.pool({x:e.x+t*e.east.half*.81,z:e.z-t*e.south.half*.9},12,`#78654e`)}let i=_3(768,768);i.fillStyle=`#000`,i.fillRect(0,0,768,768);let a=([e,t,n,r],a)=>{i.fillStyle=a,i.fillRect(768*e,768*(1-r),768*(n-e),768*(r-t))};for(let e of[...t.bands,...t.blades])a(e,`#ff0000`);for(let e of[...t.stores,...t.local.slice(0,3)])a(e,`#dd0000`);for(let e of[...Object.values(t.street),t.extra.stop,t.extra.park,t.extra.bus,t.extra[30],t.extra[40],t.extra[50]])a(e,`#0000ff`);for(let e of[t.extra.culture,t.extra.photo])a(e,`#c70000`);for(let e of[...t.houses,...t.tower])a(e,`#00ff00`);this.signs=v3(i),this.halos=new mf(new fh(1,1),new Ch({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
        varying vec2 disc;
        varying float fade;
        void main(){
          vec4 eye=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
          disc=position.xy*2.;
          fade=1.-smoothstep(65.,142.,-eye.z);
          eye.xy+=position.xy*vec2(3.9,3.16);
          gl_Position=projectionMatrix*eye;
        }`,fragmentShader:`
        varying vec2 disc;
        varying float fade;
        void main(){
          float r=length(disc);
          float lens=length(disc*vec2(.88,1.79));
          vec3 color=vec3(1.,.81,.51)*(.6*exp(-5.4*r)+1.3*exp(-13.8*r));
          color+=vec3(1.,.95,.79)*(1.-smoothstep(.044,.114,lens))*1.65;
          gl_FragColor=vec4(color,(1.-smoothstep(.66,.99,r))*fade);
          #include <colorspace_fragment>
        }`}),950),this.halos.count=0,this.halos.frustumCulled=!1,this.halos.visible=!1,this.halos.renderOrder=1,e.add(this.halos)}pool(e,t,n){let r=this.wash,i=336+e.x,a=504+e.z,o=r.createRadialGradient(i,a,0,i,a,t);o.addColorStop(0,n),o.addColorStop(.29,n+`b7`),o.addColorStop(.68,n+`37`),o.addColorStop(1,n+`00`),r.fillStyle=o,r.fillRect(i-t,a-t,t*2,t*2),this.street.needsUpdate=!0}row(e,t,n,r,i){let a=Math.cos(n),o=Math.sin(n);for(let n=18.4-r/2;n<r/2-7;n+=32.2){let r={x:e+n*a-1.76*o,z:t+n*o+1.76*a};this.sources.push(r),this.pool({x:r.x-1.6*o,z:r.z+1.6*a},15.7,`#cda773`)}if(i)for(let n=9-r/2,i=0;n<r/2-4;n+=11.6,i++){let r={x:e+n*a+2.2*o,z:t+n*o-2.2*a};this.pool(r,9.4,[`#735539`,`#325052`,`#886347`,`#663d30`,`#726d5d`][i%5])}}update(e,t,n){if(this.state.value.set(+!!t,+!!n),this.halos.visible=t,!t)return;let r=new ec;this.halos.count=0;for(let t of this.sources)(t.x-e.x)**2+(t.z-e.z)**2>139**2||this.halos.setMatrixAt(this.halos.count++,r.makeTranslation(t.x,7.47,t.z));this.halos.instanceMatrix.needsUpdate=!0}apply(e,t){let n=e.onBeforeCompile,r=e.customProgramCacheKey();e.customProgramCacheKey=()=>r+`-light-`+t,e.onBeforeCompile=(r,i)=>{n.call(e,r,i),r.uniforms.nightState=this.state,r.uniforms.streetWash={value:this.street},r.uniforms.adsMask={value:this.signs},r.uniforms.lampOrigin=this.vehicle,r.vertexShader=`varying vec3 lightPoint;
`+r.vertexShader.replace(`#include <project_vertex>`,`
        vec4 lampWorld=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          lampWorld=instanceMatrix*lampWorld;
        #endif
        lightPoint=(modelMatrix*lampWorld).xyz;
        #include <project_vertex>
      `);let a=t===`sign`?`
        vec3 mask=texture2D(adsMask,vMapUv).rgb;
        vec3 surface=diffuseColor.rgb;
        float intensity=dot(surface,vec3(.24,.66,.10));
        // Each floor and window bay has a stable, independent occupancy.
        vec3 cell=floor((lightPoint+vec3(.16,1.83,.34))/vec3(2.42,3.17,2.42));
        float unit=fract(sin(dot(cell,vec3(42.717,15.333,73.131)))*24712.4);
        float glazing=(1.-smoothstep(.068,.188,intensity))*smoothstep(.004,.037,intensity);
        float row=1.-smoothstep(.164,.343,abs(fract((lightPoint.y-3.49)/3.17)-.5));
        vec3 warmth=mix(vec3(.14,.19,.245),vec3(.515,.302,.126),smoothstep(.71,.91,unit));
        totalEmissiveRadiance+=mask.g*glazing*row*smoothstep(.67,.74,unit)*warmth;
        float brightness=.685+.16*sin(lightPoint.x*.427+lightPoint.z*.663);
        totalEmissiveRadiance+=surface*vec3(1.25,1.05,.88)*mask.r*brightness;
        totalEmissiveRadiance+=surface*vec3(.41,.45,.50)*mask.b;
      `:``;r.fragmentShader=`
        varying vec3 lightPoint;
        uniform vec2 nightState;
        uniform vec4 lampOrigin;
        uniform sampler2D streetWash;
        uniform sampler2D adsMask;
      `+r.fragmentShader.replace(`#include <emissivemap_fragment>`,`
        #include <emissivemap_fragment>
        if(nightState.x>.5){
          vec2 worldUV=(lightPoint.xz+vec2(336.,504.))/1024.;
          vec3 lightWash=texture2D(streetWash,vec2(worldUV.x,1.-worldUV.y)).rgb;
          lightWash*=1.-smoothstep(2.,10.,lightPoint.y);
          vec2 p=lightPoint.xz-lampOrigin.xy;
          float xSide=dot(p,lampOrigin.zw);
          float along=dot(p,vec2(lampOrigin.w,-lampOrigin.z));
          // Two low-beam lobes have different lateral origins. The cutoff
          // rises towards the passenger side of a right-hand-traffic street.
          float dxL=abs(xSide+.63+.027*along);
          float dxR=abs(xSide-.63-.076*along);
          float lateral=.44+.14*max(along,0.);
          float lobeL=1.-smoothstep(.16*lateral,1.49*lateral,dxL);
          float lobeR=1.-smoothstep(.16*lateral,1.62*lateral,dxR);
          float reach=smoothstep(1.9,5.4,along)*(1.-smoothstep(18.,42.,along));
          float upper=.865-.011*along+.25*smoothstep(-.02,1.77,xSide)-.006*abs(xSide);
          float cutoff=1.-smoothstep(upper-.051,upper+.079,lightPoint.y);
          float foreground=1.-smoothstep(.44,2.81,abs(xSide));
          float cone=reach*(lobeL*.595+lobeR*.64)*(.088+.912*cutoff)+
            smoothstep(1.79,4.6,along)*(1.-smoothstep(5.3,15.,along))*foreground*.235*cutoff;
          lightWash+=nightState.y*cone*vec3(.93,1.03,1.175);
          totalEmissiveRadiance+=diffuseColor.rgb*lightWash*${{street:1.12,sign:.45,leaf:.57,moving:.6,paint:.87}[t].toFixed(3)};
          ${a}
        }
      `)}}},rb=v.map(e=>{let t=e.axis===`z`?`x`:`y`;return`  trace`+t+` = max(trace`+t+`, wheelBands(groundPoint.`+t+` - `+e.at.toFixed(3)+`, `+S(e,0).toFixed(3)+`, `+(e.lanes===2?S(e,1):9999).toFixed(3)+`));`}).join(`
`),ib=`
  varying vec3 groundPoint;
  uniform sampler2D streetImage;
  uniform mat4 reflectedVP;
  uniform float wetLayer;
  float wheelBands(float across, float nearLane, float outerLane){
    float lateral=abs(across);
    float center=min(abs(lateral-nearLane),abs(lateral-outerLane));
    float tread=abs(center-.736);
    return (1.-smoothstep(.03,.51,tread))*.73 +
           (1.-smoothstep(.57,1.51,center))*.27;
  }
`,ab=`
  #include <map_fragment>
  float patchTone=texture2D(map,vMapUv*.154+vec2(.44,.73)).r;
  float field=texture2D(map,vMapUv*.028+vec2(.74,.62)).g;
  float grain=texture2D(map,vMapUv*2.19+vec2(.14,.23)).r;
  float tracex=0.,tracey=0.;
  ${rb}
  float trace=max(tracex,tracey);
  float bands=trace*(.37+.66*smoothstep(.072,.124,patchTone));
  float coarse=dot(diffuseColor.rgb,vec3(.32,.55,.13));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(coarse),.68);
  diffuseColor.rgb*=clamp(.47+2.65*patchTone+1.65*field+1.22*grain,.59,1.68);
  diffuseColor.rgb*=vec3(.894,.958,1.025)*(1.-bands*.173);
  float wetPatch=smoothstep(.064,.109,field*.5+patchTone*.33+grain*.17);
`,ob=`
  if (wetLayer>.0) {
    vec4 q=reflectedVP*vec4(groundPoint.x,0.,groundPoint.y,1.);
    vec2 tc=(q.xy/q.w)*.5+.5;
    float edge=min(min(tc.x,1.-tc.x),min(tc.y,1.-tc.y));
    float visible=smoothstep(.0,.046,edge)*step(0.,q.w);
    float wetness=clamp(.16+wetPatch*.65+.09*bands,.12,.89);
    // Distort only the reflected sample. Real lane lines, tyres and pedestrians
    // are drawn by the ordinary depth-tested street pass.
    vec2 relief=texture2D(normalMap,vMapUv*1.31).rg-.5;
    vec2 wave=vec2(patchTone-.1,field-.08)*vec2(.066,.093);
    vec2 wobble=(relief*vec2(.114,.32)+wave)*(.94-.33*wetness);
    tc=clamp(tc+wobble,.002,.998);
    vec2 smear=vec2(.0012,.007+.018*(1.-wetness));
    vec3 reflected=texture2D(streetImage,tc).rgb*.36;
    reflected+=(texture2D(streetImage,tc+smear).rgb+texture2D(streetImage,tc-smear).rgb)*.22;
    reflected+=(texture2D(streetImage,tc+smear*1.96).rgb+texture2D(streetImage,tc-smear*1.96).rgb)*.1;
    float incidence=clamp(normalize(vViewPosition).z,0.,1.);
    float range=length(vViewPosition);
    float grazing=smoothstep(.6,14.,range)*(.72+.28*incidence);
    float weight=visible*wetLayer*wetness*(.084+.446*grazing);
    // Strong taillights spread more than the neutral grey sky in the film.
    float tail=smoothstep(.03,.49,reflected.r-max(reflected.g,reflected.b));
    reflected+=tail*vec3(.47,.006,.002);
    vec3 tint=vec3(.83,.91,.995);
    outgoingLight=mix(outgoingLight,reflected*tint,weight);
  }
  #include <opaque_fragment>
`,sb=class{ground;camera=new g_;target=new ws(1,1,{generateMipmaps:!1,depthBuffer:!0});projection={value:new ec};wetLayer={value:0};last=-1;captureAt=-1;install(e){e.onBeforeCompile=e=>{e.uniforms.streetImage={value:this.target.texture},e.uniforms.reflectedVP=this.projection,e.uniforms.wetLayer=this.wetLayer,e.vertexShader=`varying vec3 groundPoint;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        groundPoint=(modelMatrix*vec4(position,1.)).xzy;`),e.fragmentShader=ib+e.fragmentShader.replace(`#include <map_fragment>`,ab).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
          roughnessFactor=clamp(roughnessFactor+(field-.08)*1.61-.09*bands-.099*wetPatch*wetLayer,.13,.995);`).replace(`#include <opaque_fragment>`,ob)}}clear(){this.wetLayer.value=0}reflect(e,t,n,r,i,a,o){let s=this.ground;if(s){if(i||a-this.last>=(r?2:3)||a<=this.last||o-this.captureAt>.082||o<this.captureAt){let i=this.camera;i.copy(n),i.position.y=-n.position.y,i.rotation.set(-n.rotation.x,n.rotation.y,-n.rotation.z,`YXZ`),i.projectionMatrix.elements[9]*=-1,i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.updateMatrixWorld(),this.projection.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse);let c=Math.min(1,Math.sqrt((r?35e4:119e3)/(e.domElement.width*e.domElement.height))),l=Math.floor(e.domElement.width*c),u=Math.floor(e.domElement.height*c);this.target.setSize(Math.max(1,l),Math.max(1,u)),s.visible=!1;try{e.setRenderTarget(this.target),e.clear(),e.render(t,i)}finally{s.visible=!0,e.setRenderTarget(null)}this.last=a,this.captureAt=o}this.wetLayer.value=1}}};function cb(e,t=!1,n=!0){let r=new xs(e);return n&&(r.colorSpace=eo),t&&(r.wrapS=r.wrapT=ar),r.anisotropy=8,r.needsUpdate=!0,r}function lb(){let e=_3(128,128),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,`rgba(5,7,11,.95)`),t.addColorStop(.45,`rgba(10,12,17,.76)`),t.addColorStop(.77,`rgba(12,16,24,.33)`),t.addColorStop(1,`rgba(26,28,36,0)`),e.fillStyle=t,e.fillRect(0,0,128,128),v3(e)}function ub(){let e=_3(512,512),t=c(1);e.fillStyle=`#71736e`,e.fillRect(0,0,512,512);for(let n=0;n<512;n+=64)for(let r=0;r<512;r+=128){let i=Math.round(147+t()*41);x3(e,n+1,r+1,62,126,3,`rgb(`+i+`,`+(i-6)+`,`+(i-13)+`)`),e.fillStyle=y3(e,n,r,n+64,r+128,`#ffffff50`,`#00000006`),e.fillRect(n+2,r+2,59,122)}for(let n=0;n<17e3;n++)e.fillStyle=n%2?`#0002`:`#fff3`,e.fillRect(t()*512,t()*512,1.8,1.7);return v3(e,!0)}function db(){let e=_3(512,512),t=c(14);e.fillStyle=`#708440`,e.fillRect(0,0,512,512);for(let n=0;n<52e3;n++)e.fillStyle=[`#bace7866`,`#2c472980`,`#96a75270`,`#c8bb7860`][n%4],e.fillRect(t()*512,t()*512,t()*6,t()*4);return v3(e,!0)}function fb(e){let t=cb(e);return t.mapping=303,t}var pb=[`asphalt`,`asphalt-normal`,`shophouses`,`storefronts`,`tower`,`market`,`camphor`,`hill`,`sky`,`urban_street_02`,`kloppenheim_03_puresky`],mb=class{scene;atlas;asphalt;facades;line;leaves;paving;turf;ao;pure;bark=new eg({vertexColors:!0});shadowMap=lb();hemi=new i_;sun=new x_;sky;day;dusk;rain;env;clearZone={value:new Ss(0,0,0,0)};openSight={value:Array.from({length:6},()=>new K(0,0,-1))};cityLamps;roofs=a6();surface=new sb;weather=`sun`;sunOffset=new K;lamps=new v_(0xfff7e2,0,38,.45,.64,1.35);fog=new ll(0xcddce5,.0084);constructor(e,t){this.scene=e,this.atlas=new E3(t),this.cityLamps=new nb(e,this.atlas,this.clearZone),this.day=cb(t.sky),this.rain=cb(t.kloppenheim_03_puresky),this.dusk=cb(t.hill),this.env=fb(t.urban_street_02),e.environment=this.env,e.environmentIntensity=.57,e.fog=this.fog;let n=cb(t.asphalt,!0),r=cb(t[`asphalt-normal`],!0,!1);this.asphalt=new Th({map:n,roughness:.93,normalMap:r,normalScale:new G(.21,.21),color:0xc0d4e7,vertexColors:!0}),this.surface.install(this.asphalt),this.facades=new eg({vertexColors:!0,map:this.atlas.tex,alphaTest:.38}),this.line=new eg({vertexColors:!0,map:this.atlas.tex,alphaTest:.36,polygonOffset:!0,polygonOffsetUnits:-2,polygonOffsetFactor:-1}),this.line.onBeforeCompile=e=>{e.uniforms.wear={value:n},e.vertexShader=`varying vec2 paintWorld;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        paintWorld = position.xz * 0.39;`),e.fragmentShader=`varying vec2 paintWorld; uniform sampler2D wear;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        float grain = texture2D(wear,paintWorld).r;
        diffuseColor.rgb *= clamp(0.25+4.6*grain,0.20,1.1);`)},this.pure=new eg({vertexColors:!0}),this.bark.onBeforeCompile=e=>{e.uniforms.fibres={value:n},e.uniforms.cut=this.clearZone,e.uniforms.gaps=this.openSight,e.vertexShader=`varying vec3 trunk;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        trunk=position;`),e.fragmentShader=`varying vec3 trunk; uniform sampler2D fibres; uniform vec4 cut; uniform vec3 gaps[6];
`+e.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        if(isOrthographic && trunk.y>1.85) {
          vec2 delta=trunk.xz-cut.xy;
          if(abs(dot(delta,cut.zw))<1.87 && length(delta)<11.1)discard;
          for(int i=0;i<6;i++)if(distance(gaps[i].xy,trunk.xz)<gaps[i].z)discard;
        }
        vec2 uvA=vec2(trunk.x+trunk.z*.757,trunk.y*.092);
        float ridge=texture2D(fibres,uvA*1.04+trunk.y*.02).r;
        float groove=texture2D(fibres,vec2(trunk.z-.633*trunk.x,trunk.y*.093)*.5).g;
        float mottled=texture2D(fibres,uvA*.155+trunk.y*.042).r;
        diffuseColor.rgb*=clamp(.09+ridge*4.8+groove*3.64+(mottled-.092)*6.24,.39,1.79);
        diffuseColor.rgb*=mix(vec3(.55,.62,.57),vec3(.91,.95,1.),smoothstep(.1,1.1,trunk.y));`)},this.leaves=new eg({map:cb(t.camphor),side:2,alphaTest:.44,vertexColors:!0}),this.leaves.shadowSide=2,this.leaves.onBeforeCompile=e=>{e.uniforms.lane=this.clearZone,e.uniforms.openSight=this.openSight,e.vertexShader=`varying vec2 crown;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        crown=position.xz;`),e.fragmentShader=`varying vec2 crown; uniform vec4 lane; uniform vec3 openSight[6];
`+e.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        float luma=dot(diffuseColor.rgb,vec3(.22,.7,.08));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(luma),.24)*vec3(.96,1.,1.13);
        if(isOrthographic){
          vec2 p=crown-lane.xy;
          vec2 delta=vec2(dot(p,lane.zw),dot(p,vec2(lane.w,-lane.z)));
          float clear=smoothstep(1.86,3.44,length(vec2(delta.x,max(abs(delta.y)-10.,0.))));
          for(int i=0;i<6;i++) {
            vec3 area=openSight[i];
            if(area.z>0.)clear=min(clear,smoothstep(area.z,area.z+1.,length(crown-area.xy)));
          }
          if(clear<.99 && clear<fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.0058)))))discard;
        }`).replace(`#include <normal_fragment_begin>`,`
        #include <normal_fragment_begin>
        if(!gl_FrontFacing)normal=-normal;
      `)},this.turf=new eg({map:db(),vertexColors:!0}),this.paving=new eg({map:ub(),vertexColors:!0}),this.cityLamps.apply(this.facades,`sign`),this.cityLamps.apply(this.line,`paint`),this.cityLamps.apply(this.paving,`street`),this.cityLamps.apply(this.asphalt,`street`),this.cityLamps.apply(this.leaves,`leaf`),this.cityLamps.apply(this.pure,`leaf`),this.cityLamps.apply(this.bark,`leaf`),this.ao=new gd({map:this.shadowMap,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,vertexColors:!0,opacity:.58}),this.sky=new tf(new ph(390,48,25),new Ch({depthWrite:!1,side:1,uniforms:{panorama:{value:this.day},sunset:{value:0},wet:{value:0},night:{value:0},haze:{value:new q(0xdeeaf3)}},vertexShader:`varying vec3 ray;
        void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
        varying vec3 ray;
        uniform sampler2D panorama;
        uniform float sunset;
        uniform float wet;
        uniform float night;
        uniform vec3 haze;
        void main(){
          vec3 r=normalize(ray);
          float u=fract(atan(r.z,r.x)/6.2831853+.903-sunset*.541+wet*.025);
          float v=asin(clamp(r.y,-1.,1.))/3.14159+.5;
          vec3 sky=texture2D(panorama,vec2(u,v)).rgb;
          vec3 day=sky*vec3(.8,1.18,1.53)+vec3(.04,.1,.12);
          vec3 gold=sky*vec3(1.95,1.03,.715)+vec3(.155,.045,.025);
          vec3 rayToSun=normalize(vec3(5.75,14.6,76.));
          float alignment=max(0.,dot(rayToSun,r));
          gold+=vec3(.32,.105,.019)*pow(alignment,34.);
          gold+=vec3(1.,.85,.62)*(1.-smoothstep(.011,.016,distance(r,rayToSun)));
          vec3 overcast=vec3(dot(sky,vec3(.21,.65,.14)))*.73+vec3(.16,.2,.26);
          vec3 col=mix(mix(day,gold,sunset),overcast,wet);
          col=mix(col,sky*vec3(.014,.022,.052)+vec3(.002,.004,.014),night);
          gl_FragColor=vec4(mix(haze,col,smoothstep(-.033,.238,r.y)),1.);
          #include <colorspace_fragment>
        }`})),this.sky.frustumCulled=!1,this.sky.renderOrder=-20,e.add(this.sky,this.hemi,this.sun,this.sun.target,this.lamps,this.lamps.target),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.left=-35,this.sun.shadow.camera.right=35,this.sun.shadow.camera.top=35,this.sun.shadow.camera.bottom=-35,this.sun.shadow.camera.far=200,this.sun.shadow.camera.near=5,this.sun.shadow.bias=-2e-4,this.sun.shadow.normalBias=.032,this.sun.shadow.radius=1.65,this.sun.shadow.camera.updateProjectionMatrix(),this.setWeather(`sun`)}setWeather(e){let t=e===`rain`,n=e===`sunset`,r=e===`night`;this.weather=e,this.asphalt.roughness=t?.24:r?.58:.94,this.asphalt.color.set(t?7832470:0xc0cddc),this.asphalt.normalScale.setScalar(t?.09:.25);let i=this.sky.material.uniforms;i.wet.value=+!!t,i.sunset.value=+!!n,i.night.value=+!!r,this.scene.environmentIntensity=r?.048:.57,i.panorama.value=n?this.dusk:t?this.rain:this.day,this.sun.color.set(n?0xffbc7f:t?0xe1ebfa:0xfff0d7),this.sun.intensity=t?.55:n?3.61:3.21,this.hemi.color.set(n?0xffe4d8:t?0xc0d2ec:0xe4f2ff),this.hemi.groundColor.set(n?9995921:0xb2a696),this.hemi.intensity=n?1.13:t?1.86:1.59,this.sunOffset.set(n?5.75:43,n?14.6:76,n?76:-32),this.fog.density=t?.0138:n?.0053:.00352,this.fog.color.set(t?0xa8b6c4:n?0xf8bf97:0xb7cfe4),r&&(this.sun.color.set(0xffeed5),this.sun.intensity=.195,this.hemi.color.set(9616127),this.hemi.groundColor.set(8546933),this.hemi.intensity=.32,this.fog.color.set(3289928),this.fog.density=.0068),i.haze.value.copy(this.fog.color)}update(e,t){this.clearZone.value.set(e.x,e.z,Math.cos(e.yaw),Math.sin(e.yaw));let n=l(e,0,15),r=Math.round(n.x*8)/8,i=Math.round(n.z*8)/8;this.sun.position.set(r,0,i).add(this.sunOffset),this.sun.target.position.set(r,0,i),this.sky.position.set(e.x,0,e.z),this.cityLamps.update(e,this.weather===`night`,t),this.lamps.intensity=t?this.weather===`night`?43:this.weather===`rain`?57:62:0;let a=l(e,0,2.3),o=l(e,0,14);this.lamps.position.set(a.x,.72,a.z),this.lamps.target.position.set(o.x,.1,o.z)}};async function hb(e){return new mb(e,await function(e){return Promise.all(e.map(async e=>{let t=new Image;return t.src=wn(`textures/`+e+`.webp`),await t.decode(),[e,t]})).then(e=>Object.fromEntries(e))}(pb))}function gb(e,t,n,r){let i=new Th({map:t,metalnessMap:n,metalness:.59,roughnessMap:n,roughness:.82,normalMap:r,envMapIntensity:1.36});return i.normalScale.set(.4,-.4),i.onBeforeCompile=t=>{t.uniforms.vehicleKind={value:{sedan:0,compact:1,scooter:2,bus:3}[e]},t.vertexShader=`
      attribute vec4 lightsOn;
      attribute vec2 rolling;
      varying vec2 wheelMotion;
      varying vec4 lampState;
      varying vec3 bodyPoint;
    `+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      lampState=lightsOn;
      wheelMotion=rolling;
      bodyPoint=position;`),t.fragmentShader=`
      uniform float vehicleKind;
      varying vec2 wheelMotion;
      varying vec4 lampState;
      varying vec3 bodyPoint;
      float band(float c,float w,float feather){return 1.-smoothstep(w,w+feather,abs(c));}
      // The tyres and body share a continuous mesh. Work on the outer
      // wheel surface, leaving the forks, contact patch and tyres in place.
      // Coordinates are calibrated on each mesh in metres (front and rear).
      vec4 alloy(vec3 p,float kind,vec2 motion){
        bool front=p.z<0.;
        bool bus=kind>2.5, bike=kind>1.5&&!bus;
        if(p.y>(bus?1.062:bike?.412:.617))return vec4(0.);
        vec2 hub;float radius;float exposed;
        if(bus){
          hub=front?vec2(-2.545,.537):vec2(2.282,.532);
          radius=.536;exposed=smoothstep(.94,1.023,abs(p.x));
        }else if(bike){
          hub=front?vec2(-.676,.234):vec2(.604,.212);
          radius=front?.233:.211;
          exposed=band(p.x,.054,.012);
        }else if(kind>.5){
          hub=front?vec2(-1.405,.346):vec2(1.242,.344);
          radius=.346;exposed=smoothstep(.65,.719,abs(p.x));
        }else{
          hub=front?vec2(-1.467,.342):vec2(1.309,.342);
          radius=.342;exposed=smoothstep(.70,.767,abs(p.x));
        }
        vec2 q=(p.zy-hub)/radius;
        float r=length(q);
        float rim=bus?.621:bike?.638:kind>.5?.636:.699;
        float visible=exposed*(1.-smoothstep(rim+.02,rim+.074,r));
        if(visible<.001)return vec4(0.);
        float a=atan(q.y,q.x+.00001)-motion.x/radius;
        float n=bus?10.:bike?6.:kind>.5?7.:5.;
        float smudge=smoothstep(4.,17.,motion.y);
        float spoke=abs(fract((a+r*.09)*(.159155*n)+.5)-.5);
        float channel=abs(spoke-(kind<.5?.088:.032));
        float width=bus?.245:bike?.052:.058;
        float broad=clamp(.54-r,.0,1.)*.162;
        float metal=1.-smoothstep(width+broad,width+broad+.029,channel);
        float bevel=band(channel-width-broad,.010,.017);
        float ring=band(r-rim,.015,.012);
        float cap=1.-smoothstep(bus?.248:.145,bus?.269:.177,r);
        float studs=band(r-(bus?.212:.116),.013,.009)*band(abs(fract(a*(.159155*n)+.5)-.5),.076,.04);
        float face=.255+.135*clamp(q.y+.47,0.,1.);
        float disc=mix(.034,.065,band(r-.41,.083,.06));
        float tint=mix(disc,face,metal)+bevel*.18;
        tint=mix(tint,bus?.244:bike?.116:.176,smudge);
        tint=mix(tint,.182+.129*ring,cap)-studs*(.141-.1*smudge);
        tint=mix(tint,.037,step(rim,r));
        tint+=ring*.27+band(r-.064,.009,.01)*.28;
        vec3 c=vec3(1.,1.016,1.035)*tint*(bike?.54:1.);
        return vec4(c,visible);
      }
    `+t.fragmentShader.replace(`#include <color_fragment>`,`
      float x=abs(bodyPoint.x),y=bodyPoint.y,z=bodyPoint.z;
      float l=dot(diffuseColor.rgb,vec3(.21,.72,.07));
      float grey=abs(diffuseColor.r-diffuseColor.g)+abs(diffuseColor.b-diffuseColor.g);
      float paint=smoothstep(.047,.275,l)*(1.-smoothstep(.085,.35,grey));
      float glass=0.;
      float stopLamp=0.,tail=0.,headLamp=0.,bulbs=0.,centre=0.;
      float flashing=lampState.y>1.5?1.:step(.5,lampState.y*sign(bodyPoint.x));
      if(vehicleKind<1.5){
        float shortCar=vehicleKind;
        // Preserve the wheel wells, bumpers and chrome.
        vec2 q=vec2(abs(z+0.035)-(1.444-.057*shortCar),y-.336);
        float wheel=(1.-smoothstep(.304,.357,length(q)))*step(.46,x);
        paint*=smoothstep(.18,.32,y)*(1.-wheel);
        float upper=1.368+.043*(1.-smoothstep(.15,.61,x))+.017*shortCar;
        float base=1.005+.035*shortCar+.063*smoothstep(.15,1.35,z);
        float sideWindow=smoothstep(.72,.817,x)*band(z-.21,.90,.07);
        float windshield=(1.-smoothstep(.518,.685,x+.09*(y-1.08)))*smoothstep(.28,.56,-z);
        float rearWindow=(1.-smoothstep(.49,.645,x+.24*(y-1.08)))*smoothstep(.85,1.12,z)*smoothstep(1.103,1.163,y);
        float textureMask=(1.-smoothstep(.27,.5,l))*smoothstep(.6,.72,x);
        glass=max(max(sideWindow,textureMask),max(windshield,rearWindow));
        glass*=smoothstep(base-.02,base+.025,y)*(1.-smoothstep(upper-.03,upper+.02,y));
        // The darker window pillar is part of the glass band.
        glass*=1.-.9*band(z-.273,.032,.009)*smoothstep(.68,.79,x);
        paint*=1.-smoothstep(.93,1.02,y)*(1.-smoothstep(upper-.035,upper+.006,y))*(1.-smoothstep(.32,.51,l));
        float dy=y-(.892+.09*(x-.51)-shortCar*.014);
        float u=x+max(0.,1.97-z)*.65;
        tail=band(dy,.052+.028*smoothstep(.47,.72,u),.014)*smoothstep(.425,.467,u)*(1.-smoothstep(.99,1.06,u))*smoothstep(1.69,1.805,z);
        stopLamp=tail*max(band(dy+.032,.012,.007),max(.8*band(dy-.022,.011,.006),smoothstep(.71,.86,u)));
        centre=band(x,.183,.014)*band(y-1.18,.018,.006)*smoothstep(1.35,1.57,z);
        float yf=y-(.724+.122*(x-.54)+shortCar*.009);
        float frontX=x+max(0.,2.01+z)*.51;
        headLamp=band(yf,.059,.023)*smoothstep(.343,.405,x)*(1.-smoothstep(.944,.996,frontX))*(1.-smoothstep(-1.82,-1.69,z));
        bulbs=headLamp*max(.9*band(yf+.038,.009,.006),max(band(x-.633,.038,.015),band(x-.504,.036,.014)));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.023,.024,.026)+.60*diffuseColor.rgb,wheel*.42);
      }else if(vehicleKind<2.5){
        paint*=smoothstep(.354,.454,y)*(1.-smoothstep(.788,.824,y)*smoothstep(.44,.62,z));
        float dy=y-.62;
        tail=band(dy,.045,.013)*band(x,.092,.011)*smoothstep(.79,.861,z);
        stopLamp=tail*band(dy,.028,.015);
        headLamp=band(length(vec2(x,y-1.101)),.068,.014)*(1.-smoothstep(-.51,-.46,z));
        bulbs=headLamp;
      }else{
        paint=0.;
        float lane=band(x-.993,.093,.014);
        tail=lane*band(y-.866,.228,.014)*step(4.64,z);
        stopLamp=band(y-.882,.072,.01)*tail;
        centre=band(x,.398,.014)*band(y-2.716,.022,.009)*step(4.67,z);
        headLamp=band(y-.632,.09,.02)*lane*step(z,-4.61);
        bulbs=headLamp;
      }
      #ifdef USE_COLOR
        diffuseColor.rgb*=mix(vec3(1.),vColor.rgb,paint);
      #endif
      vec4 rimFace=alloy(bodyPoint,vehicleKind,wheelMotion);
      diffuseColor.rgb=mix(diffuseColor.rgb,rimFace.rgb,rimFace.a);
      vec3 glaze=vec3(.012,.021,.034)+min(l,.58)*vec3(.033,.066,.091);
      diffuseColor.rgb=mix(diffuseColor.rgb,glaze,glass);
      if(lampState.w>.014 && bodyPoint.x<-.56 && y>.265 && y<1.379 && z<.33 && z>-.928+max(0.,y-1.)*.88) {
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.011,.014,.017),smoothstep(.014,.17,lampState.w));
      }
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.26,.003,.007),tail);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.127,.17)+bulbs*vec3(.46,.47,.49),headLamp);
      float lit=lampState.x;
      vec3 brakeGlow=mix(vec3(.13,.003,.003),vec3(1.,.043,.006),lit);
      vec3 lampRGB=mix(brakeGlow,vec3(1.,.37,.015),flashing);
      vec3 emit=vec3(.0);
      emit+=lampState.z*tail*vec3(.39,.006,.005);
      emit+=lampRGB*(tail*(.27+.41*lit)+stopLamp*(1.+lit*2.2));
      emit+=lit*centre*vec3(2.3,.035,.008);
      emit+=max(flashing,lampState.z)*bulbs*mix(vec3(1.76,1.59,1.25),vec3(2.,.64,.032),flashing);
    `).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,.32,paint*.66);
      roughnessFactor=mix(roughnessFactor,.18,max(glass,max(tail,headLamp)));
      roughnessFactor=mix(roughnessFactor,.338,rimFace.a);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
        metalnessFactor=mix(metalnessFactor,.28,glass);
        metalnessFactor=mix(metalnessFactor,.56,rimFace.a);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        totalEmissiveRadiance+=emit;`)},i}var _b=.448,vb=.376,yb=.082,bb=1.2,xb=.092,Sb=.18,Cb=.07,wb=.27,Tb=.26,Eb=.6000000000000001,e8=.26,t8=.8225000000000001,n8=.24,r8=-.55;function i8(e,t){return{y:yb*Math.cos(t)+xb*Math.sin(t),z:e+yb*Math.sin(t)-xb*Math.cos(t)}}function a8(e,t){return{y:yb*Math.cos(t)-Sb*Math.sin(t),z:e+yb*Math.sin(t)+Sb*Math.cos(t)}}function o8(t,n){let r=e=>n*(e-e8),i=r(Cb)+xb-n*Cb,a=r(.34)-Sb,s,c,l;if(t<Cb)l=n8*(1-o(t/Cb)),{y:s,z:c}=i8(i+n*t,l);else if(t<=.34)l=0,s=yb,c=r(t);else if(t<Eb)l=r8*o((t-Cb-wb)/Tb),{y:s,z:c}=a8(a+n*(t-Cb-wb),l);else{let r=(t-Eb)/.3999999999999999,u=a8(a+n*Tb,r8),d=i8(i,n8);l=r8+.79*o(r*1.25-.1),c=u.z+(d.z-u.z)*r*r*r*(r*(6*r-15)+10),s=function(e,t){return Math.max(e,yb*Math.cos(t)+Math.max(-.18*Math.sin(t),xb*Math.sin(t)))}(u.y+(d.y-u.y)*o(r)+.06*Math.sin(e*r)**1.4,l)}return{y:s,z:c,pitch:l,planted:t>=Cb&&t<=.34,stance:t<Eb}}function s8(e){return e.y+Math.sqrt(Math.max(0,t8*t8-e.z*e.z))}function c8(e,t){let{y:r,z:i}=e,a=t-r,o=Math.hypot(a,i),s=_b,c=vb,l=Math.atan2(-i,a),u=l+Math.acos(n((o*o+s*s-c*c)/(2*o*s),-1,1)),d=l-Math.acos(n((o*o+c*c-s*s)/(2*o*c),-1,1));return{...e,thigh:u,calf:d}}function l8(t,n,r=bb){if(!n){let e=o8(.23740000000000003,r),t=o8(.17260000000000003,r),n=Math.min(s8(e),s8(t))-.003;return{hip:n,reach:0,sway:0,pelvisYaw:0,pelvisRoll:0,chestYaw:0,left:c8(e,n),right:c8(t,n)}}let i=(t/r%1+1)%1,a=o8(i,r),o=o8((i+.5)%1,r),s=.004,c=s8(a),l=s8(o),u=Math.min(c,l),d=t=>t>Cb*.5&&t<.23?Math.sin(e*(t-Cb*.5)/.195)**2:0,f=u-s*Math.log(Math.exp((u-c)/s)+Math.exp((u-l)/s))-.002-.007*(d(i)+d((i+.5)%1)),p=Math.sin(2*e*(i-.1));return{hip:f,reach:Math.cos(2*e*(i-.04)),sway:-.017*p,pelvisYaw:-.075*Math.cos(2*e*i),pelvisRoll:-.05*p,chestYaw:.05*Math.cos(2*e*(i-.03)),left:c8(a,f),right:c8(o,f)}}var u8=0,d8=1,f8=2,p8=3,m8=4,h8=5,g8=6,_8=7,v8=8,y8=9,b8=0,x8=1,S8=2,C8=3,w8=4,T8=5,E8=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],ex=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],tx=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],nx=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],rx=e=>tx(e,1/(Math.hypot(...e)||1)),ix=(e,t,n,r,i)=>.5*(2*t+(n-e)*i+(2*e-5*t+4*n-r)*i*i+(3*t-e-3*n+r)*i*i*i),ax=(e,t,n)=>new q().setRGB(e,t,n),ox=(e,t,r)=>e.clone().lerp(t,n(r,0,1)),sx=(e,t)=>Math.exp(-((e/t)**2)),cx=ax(1,1,1),lx=class{positions=[];normals=[];colors=[];kinds=[];indices=[];code=0;as(e,t=b8){return this.code=e+16*t,this}grid(e,t,r,i=0xffffff,a={}){let o=this.positions.length/3,s=4e-4,c=a.flip?-1:1;for(let a=0;a<=r;a++)for(let o=0;o<=t;o++){let l=o/t,u=a/r,d=e(l,u),f=n(u,2*s,1-2*s),p=nx(ex(e(l+s,f),e(l-s,f)),ex(e(l,f+s),e(l,f-s))),m=Math.hypot(...p),h=m<1e-14?[0,u>.5?1:-1,0]:tx(p,c/m);this.positions.push(...d),this.normals.push(...h);let g=g3(typeof i==`function`?i(l,u,d):i);this.colors.push(g.r,g.g,g.b),this.kinds.push(this.code)}for(let e=0;e<r;e++)for(let n=0;n<t;n++){if(a.keep&&!a.keep((n+.5)/t,(e+.5)/r))continue;let i=o+e*(t+1)+n,s=i+1,c=i+t+2,l=i+t+1;a.flip?this.indices.push(i,c,s,i,l,c):this.indices.push(i,s,c,i,c,l)}return this}sheet(e,t,n,r,i=0xffffff,a){return this.grid(e,n,r,i,{keep:a}),this.grid(t,n,r,i,{flip:!0,keep:a})}make(){let e=new id;return e.setAttribute(`position`,new yu(this.positions,3)),e.setAttribute(`normal`,new yu(this.normals,3)),e.setAttribute(`color`,new yu(this.colors,3)),e.setAttribute(`kind`,new yu(this.kinds,1)),e.setIndex(this.indices),e.computeBoundingSphere(),e}};function ux(t,n,r,i=0){let a=Math.cos(i),o=Math.sin(i);return(i,s)=>{let c=2*e*i,l=e*(s-.5),u=n[0]*Math.sin(c)*Math.cos(l),d=n[1]*Math.sin(l),f=n[2]*Math.cos(c)*Math.cos(l),p=u*a-d*o,m=u*o+d*a;if(!r)return[t[0]+p,t[1]+m,t[2]+f];let[h,g,_]=r;return[t[0]+h[0]*p+g[0]*m+_[0]*f,t[1]+h[1]*p+g[1]*m+_[1]*f,t[2]+h[2]*p+g[2]*m+_[2]*f]}}function dx(t,i=2){let a=e=>t[n(e,0,t.length-1)];return(o,s)=>{let c=n(s,0,1)*(t.length-1),l=Math.min(t.length-2,Math.floor(c)),u=c-l,d=e=>ix(a(l-1)[e]??0,a(l)[e]??0,a(l+1)[e]??0,a(l+2)[e]??0,u),f=2*e*o,p=Math.sin(f),m=Math.cos(f),h=2/i;return[d(1)*Math.sign(p)*Math.abs(p)**h,r(t[l][0],t[l+1][0],u),d(3)+d(2)*Math.sign(m)*Math.abs(m)**h]}}function fx(e,t=0,n=0){let r=new ec().makeRotationFromEuler(new uc(e,t,n,`YXZ`)).elements;return[[r[0],r[1],r[2]],[r[4],r[5],r[6]],[r[8],r[9],r[10]]]}function px(t,i){let a=e=>typeof i==`number`?i:i[e];return(i,o)=>{let s=n(o,0,1)*(t.length-1),c=Math.min(t.length-2,Math.floor(s)),l=s-c,u=E8(t[c],tx(ex(t[c+1],t[c]),l)),d=r(a(c),a(c+1),l),f=rx(ex(t[c+1],t[c])),p=rx(nx(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),m=nx(f,p),h=2*e*i;return E8(u,E8(tx(p,Math.cos(h)*d),tx(m,Math.sin(h)*d)))}}var mx={y:.168,z:.006};function hx(e,t,n){let r=Math.sin(e),i=Math.cos(e),a=Math.sin(t),o=Math.cos(t),s=Math.max(0,-i),c=Math.max(0,i),l=Math.max(0,-a),u=n.female?.0712:.0742,d=n.female?.0905:.0935,f=a>0?n.female?.113:.117:n.female?.104:.109;u*=1-(n.female?.3:.22)*l**2+.028*sx(a+.3,.2)*s,d*=1-.34*c*l**1.25,d*=1-.055*s*sx(a-.02,.42);let p=mx.z+d*i*o;return p-=(n.female?.008:.012)*s**2*l**1.7,p-=.0032*s**3*sx(a-.15,.07),p-=.003*s*sx(a+.06,.12)*sx(Math.abs(r)-.55,.2),[u*r*o,mx.y+f*a,p]}var gx=t=>(n,r)=>hx(2*e*n,e*(r-.5),t);function _x(e,t,n){let r=1e-4,i=hx(t,n,e),a=rx(nx(ex(hx(t+r,n,e),hx(t-r,n,e)),ex(hx(t,n+r,e),hx(t,n-r,e)))),o=rx(nx([0,1,0],a));return{p:i,basis:[o,nx(a,o),a]}}function vx(t,r,i){let a=e-Math.asin(n(r/.072,-.99,.99)),o=Math.asin(n((i-mx.y)/.115,-.99,.99));for(let e=0;e<14;e++){let e=hx(a,o,t),n=1e-5,s=hx(a+n,o,t),c=hx(a,o+n,t),l=(s[0]-e[0])/n,u=(c[0]-e[0])/n,d=(s[1]-e[1])/n,f=(c[1]-e[1])/n,p=e[0]-r,m=e[1]-i,h=l*f-u*d;a-=(f*p-u*m)/h,o-=(l*m-d*p)/h}return _x(t,a,o)}var yx=(e,t,n=0,r=0)=>{let[i,a,o]=e.basis;return E8(e.p,E8(tx(o,t),E8(tx(i,n),tx(a,r))))};function bx(t,n){let r=n.female?ax(.93,.6,.62):ax(.9,.7,.68),i=n.female?[.053,.055,.051,.053,.048,.05]:[.06,.062,.058,.06,.054,.056];t.as(p8,S8).grid(dx([[-.05,i[0],i[1],.012],[.03,i[2],i[3],.015],[.085,i[4],i[5],.021],[.125,.035,.039,.026]]),16,4,(e,t)=>ax(.94+.06*t,.92+.08*t,.92+.08*t)),t.grid(gx(n),30,20,(e,t,n)=>{let r=sx(Math.abs(n[0])-.044,.017)*sx(n[1]-.134,.02)*+(n[2]<-.04),i=o((.085-n[1])/.04)*(n[2]>-.07?1:.6);return ax(1-.08*i,1-.1*r-.1*i,1-.12*r-.1*i)});for(let r of[-1,1]){let i=vx(n,r*.0305,.1625),a=e=>{let t=rx(E8(tx(i.basis[2],1-e),[r*.1*e,0,-e])),n=rx(nx([0,1,0],t));return[n,nx(t,n),t]},o=a(.4),s=a(.8),c=o[1],l=yx(i,-.0016),u=n.female?.0132:.0125,d=n.female?.0078:.0068;t.as(u8,T8).grid(ux(l,[u,d,.0048],o),10,6,0xf1ebe4);let f=E8(l,E8(tx(s[2],.0035),tx(c,-4e-4)));t.grid(ux(f,[.0068,.007,.0026],s),8,6,2825237),t.grid(ux(E8(f,E8(tx(s[2],.0019),[-.0022,.0025,0])),[.0015,.0015,8e-4],s),4,3,0xffffff),t.as(u8,b8).grid(ux(E8(l,E8(tx(o[2],.0026),tx(c,d*.9))),[u*1.1,.0014,.0027],o,r*.08),8,3,1511695);let p=vx(n,r*.0335,n.female?.188:.1865);t.as(m8,b8).grid(ux(yx(p,6e-4),n.female?[.0168,.0023,.0027]:[.0172,.003,.0028],p.basis,r*(n.female?.1:.04)),10,4,0xffffff);let m=hx(e/2*(2-r),-.03,n),h=fx(-.12,0,0);t.as(p8,S8).grid(ux(E8(m,[r*.0035,0,.006]),[.0085,.025,.0165],h),10,8,0xf6eeea),t.grid(ux(E8(m,[r*.0112,.001,.006]),[.003,.014,.0075],h),8,6,ax(.82,.74,.72))}let a=vx(n,0,.143),s=vx(n,0,.1265);t.as(p8,S8).grid(ux(yx(a,4e-4),[.006,.016,.005],a.basis),10,8,0xfbf2ee),t.grid(ux(yx(s,.0034),[n.female?.0086:.0096,.0074,.006],s.basis),10,8,ax(.99,.94,.92));for(let e of[-1,1]){let r=vx(n,e*.0072,.1245);t.grid(ux(yx(r,.001),[.0052,.0044,.0036],r.basis),8,6,ax(.97,.9,.88))}let c=vx(n,0,.1036),l=vx(n,0,.0966),u=vx(n,0,.1004);t.grid(ux(yx(c,-4e-4),[.0138,.0027,.0024],c.basis),12,6,r),t.grid(ux(yx(l,-2e-4),[.0125,.0034,.0027],l.basis),12,6,ox(r,cx,.12)),t.as(u8,b8).grid(ux(yx(u,.0014),[.0135,8e-4,.0016],u.basis),10,4,4926249)}function xx(e,t){for(let n=0;n<e.length-1;n++){let[r,i]=e[n],[a,o]=e[n+1];if(t<=a){let s=(t-r)/(a-r);return ix(e[Math.max(0,n-1)][1],i,o,e[Math.min(e.length-1,n+2)][1],s)}}return e[e.length-1][1]}var Sx=t=>Math.abs(Math.atan2(Math.sin(t-e),Math.cos(t-e))),Cx=(e,t)=>{let n=Math.round(e*t);return ax(1,1,1).multiplyScalar(.84+.16*(n*7919%13/12))};function wx(t,n,i,a,s=40,c=12){t.as(m8,C8).grid((t,s)=>{let c=2*e*t,l=Sx(c),u=r(xx(i,l),e/2,s**.85),d=hx(c,u,n);return E8(d,tx(rx(ex(d,[0,mx.y-.012,mx.z])),a(l,u,c)*(.14+.86*o(s/.16))))},s,c,e=>Cx(e,s))}function Tx(t,n,i,a,s,c=.011){let l=t=>(l,u)=>{let d=e+i+l*(2*e-2*i),f=Sx(d),p=.42;if(u>=p){let e=hx(d,r(-.42,1.2,(u-p)/.5800000000000001),n);return E8(e,tx(rx(ex(e,[0,mx.y-.012,mx.z])),c-t))}let m=hx(d,-.42,n),h=E8(m,tx(rx(ex(m,[0,mx.y-.012,mx.z])),c-t)),g=(p-u)/p,_=o(g),v=r(Math.hypot(h[0],h[2]-mx.z),s(f)-t,Math.sqrt(_)),y=r(h[1],a(f),g);return[Math.sin(d)*v,y,mx.z+Math.cos(d)*v]};t.as(m8,C8).sheet(l(0),l(.006),28,14,e=>Cx(e,28))}function Ex(t,n,i=1){let a=t=>(a,o)=>{let s=(a*2-1)*i,c=Math.abs(s)/i,l=.24+.3*c*c+.045*Math.abs(Math.sin(s*6.5))*(1-c),u=hx(e+s,r(l,1.05,o),n);return E8(u,tx(rx(ex(u,[0,mx.y-.012,mx.z])),r(.0098,.0075,o)-t))};t.as(m8,C8).grid(a(0),18,6,e=>Cx(e,18)),t.grid(a(.004),18,6,0xffffff,{flip:!0})}var e5=[[0,.45],[.3,.47],[.5,.5],[.72,.42],[.95,.34],[1.25,.25],[1.45,.17],[1.62,.19],[1.85,.04],[2.2,-.3],[2.7,-.49],[e,-.53]],t5=[[0,.47],[.5,.43],[.95,.32],[1.25,.14],[1.5,.06],[1.75,-.06],[2.2,-.36],[2.7,-.55],[e,-.6]],n5=[`short`,`long`,`bob`,`pony`,`bun`,`elder`,`perm`];function r5(t){let n=new lx,i={female:t!==`short`&&t!==`elder`,elder:t===`elder`||t===`perm`};return bx(n,i),t===`short`?wx(n,i,e5,(e,t)=>.0085+.008*o((t-.1)/1.1)+.008*sx(e,.65)*o((t-.42)/.22)*(1-o((t-.95)/.5))-.003*sx(e-1.6,.4)):t===`elder`?wx(n,i,[[0,.86],[.4,.8],[.8,.58],[1.2,.32],[1.45,.18],[1.65,.17],[1.9,0],[2.3,-.3],[2.8,-.45],[e,-.48]],(e,t)=>.0045+.006*o((e-.9)/.8)*(1-o((t-.6)/.5))):t===`perm`?wx(n,i,[[0,.43],[.5,.41],[.95,.31],[1.3,.1],[1.55,0],[1.8,-.12],[2.3,-.42],[2.8,-.56],[e,-.58]],(e,t,n)=>.019+.008*o(t/1.2)+.0045*Math.sin(11*n)*Math.sin(9*t)**2,48,14):(wx(n,i,t5,(e,t)=>.0095+.005*o((t-.2)/1.1)),t===`long`?(Ex(n,i),Tx(n,i,1.02,e=>r(.03,-.14,o((e-1.65)/.85)),e=>r(.094,.132,o((e-1.55)/1.05)))):t===`bob`?(Ex(n,i),Tx(n,i,1.06,()=>.07,e=>r(.091,.104,o((e-1.3)/1.2)),.012)):t===`pony`?(n.as(m8,C8).grid(px([[0,.212,.094],[0,.19,.138],[0,.12,.162],[0,.03,.15],[0,-.03,.138]],[.025,.027,.022,.015,.006]),10,10),n.as(g8,x8).grid(ux([0,.208,.098],[.02,.012,.016],fx(-.9)),10,6)):(n.as(m8,C8).grid(ux([0,.247,.078],[.043,.038,.04]),14,10),n.as(g8,x8).grid(ux([0,.233,.064],[.03,.012,.024],fx(.55)),10,6))),n.make()}var i5={female:!1,elder:!1};function a5(){let t=new lx,n=i5,i=t=>(i,a)=>{let s=e+(i*2-1)*1.08,c=Sx(s),l=hx(s,r(r(-1.32,-.62,o(c/1.08)),r(-.21,-.05,o((c-.5)/.6)),a),n);return E8(l,tx(rx(ex(l,[0,mx.y-.02,mx.z])),t+.0055*(1-(c/1.08)**2)*Math.sin(e*a)))};t.as(g8,x8).grid(i(.0062),14,8,(e,t)=>Math.floor(t*6)%2?0xf2f2f2:0xffffff),t.grid(i(.0035),14,8,0xd8d8d8,{flip:!0});for(let r of[-1,1]){let i=hx(e+r*1.08,-.2,n),a=hx(e/2*(2-r),.02,n),o=hx(e+r*1.06,-.62,n);t.grid(px([E8(i,[r*.004,0,0]),E8(a,[r*.006,.012,.012]),E8(o,[r*.006,0,0])],.0014),4,6)}return t.make()}function o5(){let t=new lx,n=i5;t.as(u8,w8);for(let r of[-1,1]){let i=vx(n,r*.0305,.1625),a=yx(i,.011);t.grid((t,n)=>{let r=2*e*t,o=.0021,s=2*e*n,c=Math.cos(r)*.0185,l=Math.sin(r)*.0135;return E8(E8(a,E8(tx(i.basis[0],c),tx(i.basis[1],l))),E8(tx(rx(E8(tx(i.basis[0],Math.cos(r)),tx(i.basis[1],Math.sin(r)))),Math.cos(s)*o),tx(i.basis[2],Math.sin(s)*o)))},18,4,2762019);let o=[a[0]+r*.0185,a[1]+.002,a[2]];t.grid(px([o,[r*.077,.168,-.01],[r*.077,.163,.03]],.0017),4,4,2762019)}let r=yx(vx(n,0,.162),.014);return t.grid(px([E8(r,[-.0055,0,0]),E8(r,[0,.003,-.001]),E8(r,[.0055,0,0])],.0016),4,4,2762019),t.make()}function s5(){let t=new lx,n=i5,i=e=>r(.3,-.05,o((Sx(e)-.6)/2)),a=t=>(a,o)=>{let s=2*e*a,c=hx(s,r(i(s),e/2,o**.9),n);return E8(c,tx(rx(ex(c,[0,mx.y-.01,mx.z])),t))};t.as(g8,x8).grid(a(.024),32,10),t.grid((e,t)=>a(.024-.02*t)(e,0),32,1,ax(.7,.7,.7),{flip:!0});let s=t=>(r,i)=>{let a=(r*2-1)*1.15,o=hx(e+a,.3,n),s=rx(ex(o,[0,mx.y,mx.z])),c=E8(o,tx(s,.022)),l=.07*Math.cos(a*.85)*i;return[c[0]+s[0]*l,c[1]-.1*l+t,c[2]+s[2]*l-.012*i]};return t.grid(s(.003),14,4,0xffffff),t.grid(s(0),14,4,0xcccccc,{flip:!0}),t.make()}function c5(t,n){return(r,i)=>{let a=2*e*r,o=e*(i-.5);return[t[0]*Math.sin(a)*Math.cos(o),mx.y+n+t[1]*Math.sin(o),mx.z+.004+t[2]*Math.cos(a)*Math.cos(o)]}}function l5(t){let n=new lx,i=c5(t===`half`?[.112,.12,.128]:[.128,.146,.15],t===`half`?.012:.006),a=(e,n)=>i(e,r(t===`half`?.62:.17,1,n));if(n.as(g8,w8),t===`open`){n.grid(a,40,16,0xffffff,{keep:(t,n)=>{let i=Sx(2*e*t),a=r(.17,1,n);return!(i<.88&&a<.6)}});let t=(t,n)=>{let r=(t*2-1)*.95,a=i(.5+r/(2*e),.6),o=rx([a[0],0,a[2]-mx.z]);return E8(a,[o[0]*.045*n,-.012*n,o[2]*.045*n])};n.as(u8,w8).grid(t,12,3,3160127),n.grid(t,12,3,3160127,{flip:!0})}else n.grid(a,40,t===`half`?8:16);let o=t===`half`?.62:.17;if(n.as(u8,b8).grid((e,t)=>{let n=i(e,o),r=rx([n[0],0,n[2]-mx.z]);return E8(n,[r[0]*.004*(1-t),-.008*t,r[2]*.004*(1-t)])},40,2,1908772,{keep:t===`open`?t=>Sx(2*e*t)>=.88:void 0}),t===`full`)n.as(u8,w8).grid((t,n)=>{let a=e+(t*2-1)*1.02,o=i(a/(2*e),r(.47,.69,n));return E8(o,tx(rx(ex(o,[0,mx.y,mx.z])),.003))},16,5,(e,t)=>ox(ax(.02,.025,.03),ax(.16,.19,.22),t)),n.grid(ux(E8(i(.5,.33),[0,0,-.004]),[.026,.007,.006]),8,4,2500910);else for(let e of[-1,1]){let r=i(.5-e*.13,t===`half`?.62:.36);n.as(u8,b8).grid(px([r,[e*.058,.075,-.02],[e*.012,.047,-.05]],.0032),6,6,1842464)}return n.make()}function u5(e){let t=new lx,n=e?[[-.1,.194,.131,.004],[-.084,.19,.129,.004],[-.03,.172,.121,.004],[.035,.152,.11,.004],[.1,.148,.11,0],[.165,.156,.124,-.013],[.215,.161,.118,-.008],[.262,.157,.1,-.003],[.295,.148,.088,.003],[.318,.112,.072,.007],[.334,.075,.06,.009],[.342,.06,.055,.01]]:[[-.11,.187,.13,.006],[-.094,.185,.129,.006],[-.04,.177,.123,.006],[.02,.168,.118,.004],[.1,.168,.118,0],[.18,.176,.124,-.006],[.245,.178,.12,-.006],[.29,.172,.106,-.002],[.322,.155,.088,.004],[.343,.118,.074,.008],[.358,.078,.064,.01],[.366,.066,.06,.011]];return t.as(d8,x8).grid(dx(n,2.35),28,20,(e,t)=>t<.03?ax(.78,.78,.78):t>.93?ax(.84,.84,.84):cx),t.make()}function d5(){let e=new lx;return e.as(f8,x8).grid(dx([[-.1,.06,.05,.01],[-.088,.12,.084,.008],[-.05,.152,.1,.006],[-.01,.164,.108,.005],[.045,.152,.104,.003],[.085,.138,.098,.002],[.098,.13,.094,.002]],2.2),24,10),e.make()}function f5(){let e=new lx,t=e=>dx([[-.37,.255-e,.222-e,0],[-.3,.24-e,.198-e,.002],[-.14,.21-e,.155-e,.005],[-.04,.19-e,.132-e,.006],[.02,.168-e,.116-e,.005],[.08,.15-e,.104-e,.003],[.09,.146-e,.1-e,.003]],2.1);return e.as(f8,x8).grid(t(0),28,8,e=>Math.floor(e*28)%2?ax(.9,.9,.9):cx),e.grid(t(.004),28,8,ax(.62,.62,.62),{flip:!0}),e.make()}function p5(){let e=new lx;return e.as(d8,x8).grid(ux([0,-.03,0],[.05,.058,.054]),14,10),e.grid(dx([[-.168,.052,.054],[-.15,.0505,.053],[-.08,.052,.054],[-.03,.05,.053]]),14,4,(e,t)=>t<.08?ax(.82,.82,.82):cx),e.as(_8,x8).grid(dx([[-.305,.037,.039],[-.27,.039,.041],[-.22,.042,.045],[-.17,.0455,.047]]),12,4),e.grid(ux([0,-.29,0],[.039,.043,.042]),10,8),e.make()}function m5(){let e=new lx;return e.as(_8,x8).grid(dx([[-.258,.027,.029],[-.22,.029,.031],[-.14,.036,.038],[-.05,.042,.044],[.02,.04,.042]]),12,5),e.as(p8,S8).grid(ux([0,-.262,0],[.022,.016,.026]),8,6),e.grid(ux([0,-.298,-.002],[.019,.044,.036]),10,8),e.grid(ux([0,-.352,.006],[.0165,.035,.031],fx(.12)),10,8),e.grid(ux([0,-.297,-.036],[.012,.027,.012],fx(-.35)),8,6),e.make()}function h5(){let e=new lx;return e.as(f8,x8).grid(dx([[-.2,.08,.0865],[-.1,.0845,.0905],[0,.088,.094],[.06,.083,.089]]),14,6),e.as(v8,x8).grid(dx([[-.46,.0555,.0595],[-.41,.058,.064],[-.33,.066,.072],[-.2,.08,.0865]]),14,6),e.grid(ux([0,-.448,-.003],[.053,.056,.057]),10,8),e.make()}function g5(){let e=new lx;return e.as(v8,x8).grid(dx([[-.392,.035,.04],[-.37,.036,.041,.002],[-.31,.039,.045,.004],[-.22,.047,.054,.008],[-.12,.055,.064,.01],[-.04,.056,.061,.004],[.03,.055,.058]]),14,8),e.make()}function _5(){let t=new lx,n=[[.096,.02],[.084,.037],[.06,.043],[.02,.045],[-.03,.047],[-.08,.049],[-.13,.046],[-.162,.037],[-.18,.022],[-.188,.006]],i=[-.03,.004,.012,.004,-.012,-.032,-.046,-.054,-.06,-.066],a=(e,t)=>{let n=e*(t.length-1),r=Math.min(t.length-2,Math.floor(n)),i=n-r;return ix(t[Math.max(0,r-1)],t[r],t[r+1],t[Math.min(t.length-1,r+2)],i)},o=(t,o)=>{let s=a(o,n.map(e=>e[0])),c=a(o,n.map(e=>e[1])),l=a(o,i),u=2*e*t,d=Math.sin(u),f=Math.cos(u),p=-.066,m=r(p,l,.5)+(l-p)*.5*Math.sign(f)*Math.abs(f)**.7;return[c*Math.sign(d)*Math.abs(d)**.62,m,s]};return t.as(h8,w8).grid((e,t)=>o(e,1-t),14,10),t.as(y8,b8).grid((t,r)=>{let i=a(1-r,n.map(e=>e[0])),o=a(1-r,n.map(e=>e[1]))*1.04+.002,s=2*e*t,c=Math.sin(s),l=Math.cos(s);return[o*Math.sign(c)*Math.abs(c)**.5,-.0735+.0085*Math.sign(l)*Math.abs(l)**.5,i]},14,7),t.make()}function v5(t,r,i){return(a,o)=>{let s=n(o,0,1)*(t.length-1),c=Math.min(t.length-2,Math.floor(s)),l=s-c,u=E8(t[c],tx(ex(t[c+1],t[c]),l)),d=rx(ex(t[c+1],t[c])),f=rx(nx(d,rx(ex(u,i)))),p=nx(f,d),m=2*e*a,h=Math.cos(m)*r/2,g=Math.sin(m)*.004;return E8(u,E8(tx(f,h),tx(p,g)))}}function y5(){let e=new lx;e.as(g8,x8).grid(dx([[-.03,.12,.05,.188],[.01,.146,.063,.19],[.24,.148,.065,.188],[.3,.13,.057,.184],[.325,.08,.04,.182],[.332,.02,.01,.18]],3),20,10),e.grid(dx([[0,.11,.022,.265],[.03,.118,.028,.267],[.13,.114,.027,.265],[.16,.1,.02,.263]],3),16,4,ax(.8,.8,.8));for(let t of[-1,1])e.grid(v5([[t*.1,.3,.13],[t*.105,.347,.03],[t*.11,.3,-.1],[t*.125,.22,-.118],[t*.16,.14,-.072],[t*.172,.1,.02],[t*.15,.04,.12]],.036,[t*.04,.2,0]),8,14,ax(.55,.55,.55));return e.make()}function b5(){let e=new lx;e.as(g8,w8).grid(px([[-.11,.343,.02],[-.04,.3,-.115],[.07,.16,-.135],[.17,0,-.09],[.2,-.05,0],[.15,.12,.12],[.02,.27,.115],[-.11,.343,.02]],.008),4,24,ax(.7,.7,.7));let t=dx([[-.17,.03,.12,0],[-.155,.035,.13,0],[-.04,.033,.128,0],[-.03,.026,.12,0]],4);return e.grid((e,n)=>E8(t(e,n),[.198,0,0]),14,4),e.make()}function x5(){let e=new lx;e.as(g8,x8).grid(dx([[-.42,.065,.14],[-.4,.072,.152],[-.16,.074,.155],[-.145,.068,.148]],5),18,4);for(let t of[-1,1])e.grid(px([[0,-.152,t*.06],[t*.01,-.03,t*.02],[0,0,0]],.007),4,6,ax(.85,.85,.85));return e.make()}function S5(){let e=new lx;return e.as(u8,w8).grid(dx([[-.078,.036,.0048],[-.074,.038,.005],[.074,.038,.005],[.078,.036,.0048]],6),16,4,1842722),e.grid((e,t)=>[(.5-e)*.066,(t-.5)*.138,-.0053],2,2,(e,t)=>ax(.35+.2*e,.5+.25*t,.62+.2*t)),e.make()}function C5(){let t=new lx,n=t=>(n,r)=>{let i=2*e*n,a=Math.abs(Math.cos(4*i)),o=.52*r*(1-.05*(1-a)*r);return[Math.sin(i)*o,.8-.21*r*r-t-.02*(1-a)*r,Math.cos(i)*o]};return t.as(g8,x8).grid((e,t)=>n(0)(1-e,t),48,6),t.grid((e,t)=>n(.004)(1-e,t),48,6,ax(.72,.72,.72),{flip:!0}),t.as(u8,w8).grid(px([[0,-.09,0],[0,.84,0]],.007),6,2,3816770),t.grid(px([[0,-.02,0],[0,-.13,0],[.03,-.16,0],[.055,-.13,0]],.011),6,6,2762018),t.make()}function w5(){let e=new lx;return e.as(g8,w8).grid(dx([[.86,.205,.205,.6],[.87,.215,.215,.6],[1.2,.215,.215,.6],[1.225,.2,.2,.6],[1.232,.12,.12,.6],[1.234,.01,.01,.6]],7),24,8,(e,t,n)=>Math.abs(n[1]-1.16)<.012?ax(.55,.55,.55):cx),e.as(u8,b8).grid(dx([[.83,.13,.17,.6],[.86,.13,.17,.6]],6),12,2,2237222),e.make()}function T5(){let t=new lx,n=(t,n)=>{let r=2*e*t,i=Math.sin(r),a=Math.cos(r),s=Math.max(0,-a),c=Math.max(0,a),l=[.088*i,1.35,-.03+.078*a],u=[.255*i,1.29-.01*Math.abs(a),-.045+.165*c-.13*s],d=[.43*i,.86+.17*s-.05*c,-.15+.52*c-.58*s];if(n>.72){let e=(n-.72)/.28;return E8(tx(u,1-e),tx(l,e))}let f=o(n/.72),p=.045*Math.sin(e*f)*(1-.6*c);return E8(E8(tx(d,1-f),tx(u,f)),[i*p,.5*p,-a*p*.2])};return t.as(g8,w8).sheet(n,(e,t)=>{let r=n(e,t);return[r[0]*.985,r[1]-.004,r[2]*.985]},40,12,(e,t)=>t<.04?ax(.8,.8,.8):cx),t.make()}var E5=[3754329,0xeee4d9,0xcb6438,2253164,4939649,0xffb634,0xa34843,7638112].map(e=>new q(e)),e7=[0xf3f4f1,0xdbe8f3,0xf6efe2,0xe8dbe4].map(e=>new q(e)),t7=0,n7=10,r7=15,i7=21,a7=[3095893,4873596,1974308,4540494,0x9a8762,0xbfae8e,2305351,5922116,7032634,3817308,0xf2ccb0,0xe6b794,0xd6a07a,0xbc8560,9395518,1380622,2432023,3811872,5980204,9209987,0xc6c2bc,0xeceae4,2040101,8016438,0x9aa1a8,0xc23b3f,3031408,0xe597ad,7324336,0xf0c419,0x9ccbe6,5208634,0xd9c3a5,0xe85d2f,3903446].map(e=>new q(e)),X=Object.fromEntries([`white`,`black`,`brown`,`grey`,`red`,`navy`,`pink`,`mint`,`yellow`,`sky`,`green`,`beige`,`orange`,`blue`].map((e,t)=>[e,i7+t])),o7=new Map;function s7(e,t,n){let r=(t*16+e%16)*2+ +!!n,i=o7.get(r);if(i)return i;o7.size>4e3&&o7.clear();let a=c(Math.imul(t+1013,0x9e3779b1)^Math.imul(e+7,40503)^(n?977:0));a(),a();let o=e=>e[Math.floor(a()*e.length)%e.length],s=e=>a()<e,l=a(),u=l<.25?`man`:l<.49?`woman`:l<.62?`student`:l<.74?`office`:l<.87?`elderM`:`elderF`;n&&u===`elderF`&&(u=`woman`);let d=u===`woman`||u===`elderF`||(u===`student`||u===`office`)&&s(.5),f=u===`elderM`||u===`elderF`,p=u===`elderM`?5:u===`elderF`?6:d?o(u===`office`?[4,2,4]:u===`student`?[3,2,3]:[1,1,2,3]):0,m=E5[e%8];u===`student`&&s(.75)?m=e7[+!s(.6)]:u===`office`&&s(.6)&&(m=o(e7));let h=s(u===`office`||f?.85:n?.6:.25),g=!1,_=!1;d&&!n?g=u===`student`?s(.7):u===`office`?s(.5):u===`woman`&&s(.35):d||(_=u===`man`?s(.3):u===`elderM`&&s(.12));let v=o(g?[0,2,6,9,4,7]:f?[3,4,5,2,8]:u===`student`?[6,6,2,4]:u===`office`?[2,3,6,9]:[0,1,1,2,3,4,5,6,7]),y=n7+o([0,0,1,1,1,2,2,2,3,4]),b=r7+o(f?[4,4,5,5,1,4]:[0,0,0,1,1,1,2,2,3]),x=o(u===`office`||f?[X.black,X.black,X.brown,X.grey]:d?[X.white,X.white,X.black,X.beige,X.red,X.pink]:[X.white,X.white,X.black,X.grey,X.navy,X.brown]),S=o([X.white,X.black,X.brown,X.grey,X.red,X.navy,X.pink,X.mint,X.yellow,X.sky,X.green,X.beige,X.orange,X.blue]),C=_||g?2:0,w=f?.92+.06*a():d?.925+.07*a():.97+.08*a();return o7.set(r,{kind:u,female:d,style:p,height:w,shirt:m,skirt:g,build:d?.94+.08*a():f?.99+.1*a():.95+.13*a(),stride:(f||g?1.02:d?1.12:1.2)*(.96+.08*a()),phase:a(),stoop:u===`elderM`?.13:u===`elderF`?.1:0,look:[t7+v+64*(+!!h+C),y,b,S+64*x],mask:s(f?.35:u===`student`?.3:n?.35:.2),glasses:s(f?.4:u===`office`?.35:.1),cap:!d&&s(u===`elderM`?.35:u===`man`?.22:.06),backpack:u===`student`?s(.9):u===`man`?s(.22):n?s(.3):!1,satchel:u===`woman`||u===`office`?s(.5):!1,phone:!f&&s(.2),helmet:o(u===`elderM`?[2,2,1]:[0,1,1,1,2]),box:n&&s(.12),poncho:o([X.yellow,X.sky,X.blue,X.red,X.pink,X.navy,X.green,X.orange]),umbrella:o([X.black,X.navy,X.red,X.sky,X.beige,X.white,X.green,X.pink,X.grey]),maskTone:o([X.white,X.white,X.white,X.sky,X.sky,X.pink,X.black,X.grey])}).get(r)}var c7=[`pelvis`,`skirt`,`chestM`,`chestF`,`arm`,`forearm`,`thigh`,`shin`,`shoe`,...n5,`mask`,`glasses`,`cap`,`full`,`open`,`half`,`backpack`,`satchel`,`tote`,`phone`,`umbrella`,`box`,`poncho`],l7=new Set([`arm`,`forearm`,`thigh`,`shin`,`shoe`]);function u7(e){switch(e){case`pelvis`:return d5();case`skirt`:return f5();case`chestM`:return u5(!1);case`chestF`:return u5(!0);case`arm`:return p5();case`forearm`:return m5();case`thigh`:return h5();case`shin`:return g5();case`shoe`:return _5();case`mask`:return a5();case`glasses`:return o5();case`cap`:return s5();case`full`:case`open`:case`half`:return l5(e);case`backpack`:return y5();case`satchel`:return b5();case`tote`:return x5();case`phone`:return S5();case`umbrella`:return C5();case`box`:return w5();case`poncho`:return T5();default:return r5(e)}}var d7=e=>`#include <common>
attribute float kind;
attribute vec4 look;
uniform vec3 palette[${e}];
varying float vFinish;
varying vec3 vStrand;`,f7=`
  float slot=mod(kind,16.);
  vFinish=floor(kind/16.+.25);
  vec3 tone=color;
  if(slot>.5){
    float flags=floor(look.x/64.+.001);
    vec3 skinTone=palette[int(look.y+.5)];
    vec3 pants=palette[int(mod(look.x,64.)+.5)];
    vec3 shoe=palette[int(floor(look.w/64.+.001)+.5)];
    vec3 accent=palette[int(mod(look.w,64.)+.5)];
    float sleeve=mod(flags,2.),bare=mod(floor(flags/2.+.001),2.);
    vec3 key=slot<1.5?instanceColor:slot<2.5?pants:slot<3.5?skinTone:slot<4.5?palette[int(look.z+.5)]:
      slot<5.5?shoe:slot<6.5?accent:slot<7.5?mix(skinTone,instanceColor,sleeve):slot<8.5?mix(pants,skinTone,bare):
      (dot(shoe,vec3(.3,.59,.11))>.25?vec3(.78,.77,.74):vec3(.035));
    tone=key*color;
  }
  vColor=vec4(tone,1.);
  vStrand=normalize((viewMatrix*modelMatrix*instanceMatrix*vec4(0.,-1.,.45,0.)).xyz);`,p7=`
varying vec3 vViewPosition;
varying float vFinish;
varying vec3 vStrand;
float finish;
vec3 strand;
struct LambertMaterial { vec3 diffuseColor; float specularStrength; };
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  vec3 n=geometryNormal,l=directLight.direction,v=geometryViewDir;
  float nl=dot(n,l),lit=saturate(nl);
  vec3 response=vec3(lit);
  if(abs(finish-2.)<.5){
    vec3 wrap=vec3(.42,.24,.2);
    response=saturate((vec3(nl)+wrap)/(1.+wrap))*.92;
    response+=vec3(.2,.06,.035)*exp(-nl*nl*5.)*smoothstep(-.45,.3,nl);
  }
  reflectedLight.directDiffuse+=directLight.color*response*BRDF_Lambert(material.diffuseColor);
  vec3 h=normalize(l+v);
  float nh=saturate(dot(n,h)),nv=saturate(dot(n,v));
  if(abs(finish-1.)<.5){
    reflectedLight.directDiffuse+=directLight.color*material.diffuseColor*pow(1.-nv,3.)*smoothstep(-.1,.6,nl)*.09;
  }else if(abs(finish-3.)<.5){
    vec3 t=normalize(strand-n*dot(strand,n)+1e-4);
    float a=dot(t,h),b=clamp(a+.2,-1.,1.);
    float first=pow(sqrt(max(0.,1.-a*a)),70.),second=pow(sqrt(max(0.,1.-b*b)),18.);
    reflectedLight.directDiffuse+=directLight.color*smoothstep(0.,.3,nl)*(vec3(first*.04)+material.diffuseColor*second*.2);
  }else if(finish>3.5){
    float shine=finish>4.5?pow(nh,180.)*.9:pow(nh,64.)*.2;
    float edge=.04+.96*pow(1.-nv,5.);
    reflectedLight.directDiffuse+=directLight.color*shine*(.6+edge)*lit;
  }
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  vec3 light=irradiance;
  if(finish>3.5)light*=1.+.5*pow(1.-saturate(dot(geometryNormal,geometryViewDir)),4.);
  reflectedLight.indirectDiffuse+=light*BRDF_Lambert(material.diffuseColor);
}
#define RE_Direct RE_Direct_Lambert
#define RE_IndirectDiffuse RE_IndirectDiffuse_Lambert
`,m7=new K(0,-1,0),h7=class{material=new eg({vertexColors:!0});meshes;all;rain=!1;point=new el;frames=Array.from({length:12},()=>new ec);hand=new K;q=new is;v=[new K,new K,new K,new K,new K];size=new K;profile;constructor(e){this.material.onBeforeCompile=e=>{e.uniforms.palette={value:a7},e.vertexShader=e.vertexShader.replace(`#include <common>`,d7(a7.length)).replace(`#include <color_vertex>`,f7),e.fragmentShader=e.fragmentShader.replace(`#include <lights_lambert_pars_fragment>`,p7).replace(`#include <lights_lambert_fragment>`,`finish=vFinish;strand=normalize(vStrand);
#include <lights_lambert_fragment>`)},this.point.rotation.order=`YXZ`;let t={};for(let n of c7){let r=l7.has(n)?320:170,i=u7(n);i.setAttribute(`look`,new of(new Float32Array(r*4),4).setUsage(oo));let a=new mf(i,this.material,r);a.instanceMatrix.setUsage(oo),a.frustumCulled=!1,a.castShadow=![`glasses`,`mask`,`phone`].includes(n),a.receiveShadow=!0,a.setColorAt(0,E5[0]),a.count=0,e.add(a),t[n]=a}this.meshes=t,this.all=Object.values(t)}place(e,t,n,r,i,a=0,o=0,s=0,c=1,l=1,u=1){let d=this.point;return d.position.set(n,r,i),d.rotation.set(a,o,s),d.scale.set(c,l,u),d.updateMatrix(),e.multiplyMatrices(t,d.matrix)}emit(e,t){let n=this.meshes[e];if(n.count>=n.instanceMatrix.count)return;let r=this.profile,i=n.count++;n.setMatrixAt(i,t),n.setColorAt(i,r.shirt),n.geometry.attributes.look.setXYZW(i,...r.look)}emitScaled(e,t,n,r,i){let a=this.frames[11].copy(t).multiply(this.frames[10].makeScale(n,r,i));this.emit(e,a)}tinted(e,t,n){let r=this.profile.look,i=r[3];r[3]=n+64*Math.floor(i/64),this.emit(e,t),r[3]=i}head(e,t){let n=(this.profile.female?1.05:1.08)*t**-.6;return e.multiply(this.frames[10].makeScale(n,n,n))}headwear(e,t=-1){let n=this.profile;t!==0&&this.emit(n5[n.style],e),t>=0?this.emit([`full`,`open`,`half`][t],e):n.cap&&this.emit(`cap`,e),n.mask&&t!==0&&this.tinted(`mask`,e,n.maskTone),n.glasses&&t!==0&&this.emit(`glasses`,e)}walker(t,r,i,a=0,s=!1,c=0,l=!1){let u=this.profile=s7(t.paint,t.id??0,!1),d=u.height,[f,p,m,h,g,_,v,y,b]=this.frames;this.place(f,this.frames[9].identity(),t.x,a,t.z,0,-t.yaw,0,d,d,d);let x=l8(i/d+u.phase*3.7,r,u.stride),S=c+u.phase*13.7,C=x.sway,w=x.pelvisRoll,T=-.45*x.pelvisRoll,E=0,D=0,O=0;if(!r){E=Math.sin(S*2*e/3.9);let t=Math.sin(S*2*e/(7.3+u.phase*2.4));C=.013*t,w=-.035*t,T=.018*t;let n=S/(6.5+u.phase*2)%1,r=(e,t)=>o((n-e)/.09)-o((n-e-t)/.09);D=.72*r(.18,.2)-.72*r(.55,.2),O=.04*r(.18,.2)}let k=l&&u.phone&&!this.rain;k&&(O=-.45,D*=.15);let A=this.rain&&!k,j=u.stoop+(r?.045:.02),M=u.female?1.06:1;if(this.place(p,f,C,x.hip,0,-.02,x.pelvisYaw,w),this.emitScaled(`pelvis`,p,u.build*M,1,u.build),u.skirt){let e=Math.max(x.left.thigh,x.right.thigh),t=Math.min(x.left.thigh,x.right.thigh),n=.5*Math.max(0,e-.3)-.5*Math.max(0,-.12-t);this.emitScaled(`skirt`,this.place(y,p,0,0,0,n),u.build*M,1,u.build)}this.place(m,f,C*1.15,x.hip+.115+.0018*E,0,-j,x.chestYaw,T),this.emitScaled(u.female?`chestF`:`chestM`,m,u.build,1+.004*E,u.build*(1+.008*E)),u.backpack&&this.emitScaled(`backpack`,m,u.build,1,u.build),u.satchel&&this.emitScaled(`satchel`,m,u.build,1,u.build),this.place(h,m,0,u.female?.316:.326,.006,O+j*.75,D-x.chestYaw,-T*.6),this.headwear(this.head(h,d));let N=(u.female?.148:.165)*u.build,P=u.female?.88:1+(u.build-1)*.6;for(let e of[-1,1]){let n=r?.27*x.reach*e-.04:.03+.012*E,i=r?.24+.3*Math.max(0,e*x.reach):.16,a=(u.female?.075:.1)+(u.build-1)*.7;e===1&&k&&(n=.38,i=1.82,a=-.06),e===1&&A&&(n=.36,i=1.42,a=-.06),e===-1&&A&&s&&(n*=.4,i=.2),this.place(g,m,e*N,(u.female?.268:.275)+.0015*E,0,n,0,e*a),this.emitScaled(`arm`,g,P,1,P),this.place(_,g,0,-.29,0,i,0,0),this.emitScaled(`forearm`,_,P,1,P),this.place(v,_,0,-.3,0),e===1&&k&&this.emit(`phone`,this.place(y,v,.004,.01,-.035,-1.2,0,0));let o=s&&(A?e===-1:e===1);(o||e===1&&A)&&(this.hand.setFromMatrixPosition(v),this.point.position.copy(this.hand),this.point.scale.setScalar(d),o?(this.point.rotation.set(r?-.35*n:0,-t.yaw,0),this.point.updateMatrix(),this.emit(`tote`,this.point.matrix)):(this.point.rotation.set(.2,-t.yaw,.17),this.point.updateMatrix(),this.tinted(`umbrella`,this.point.matrix,u.umbrella)))}for(let e of[-1,1]){let t=e===-1?x.left:x.right,r=e*.089*u.build*M,i=-Math.asin(n(C/.82,-.2,.2));this.place(y,f,r+C,x.hip,0,t.thigh,0,i),this.emitScaled(`thigh`,y,u.build,1,u.build),this.place(b,y,0,-_b,0,t.calf-t.thigh,0,0),this.emitScaled(`shin`,b,u.build,1,u.build),this.emit(`shoe`,this.place(this.frames[10],f,r,t.y,t.z,t.pitch,0,0))}}aim(e,t,n,r=1){return this.q.setFromUnitVectors(m7,this.v[4].subVectors(n,t).normalize()),e.compose(t,this.q,this.size.set(r,1,r))}bend(e,t,r,i,a,o){let s=this.v[3].subVectors(t,e),c=n(s.length(),Math.abs(r-i)+.001,r+i-.001);s.normalize();let l=(r*r-i*i+c*c)/(2*c),u=Math.sqrt(Math.max(0,r*r-l*l)),d=a.addScaledVector(s,-a.dot(s)).normalize();return o.copy(e).addScaledVector(s,l).addScaledVector(d,u)}rider(e,t,n,r,i){let a=this.profile=s7(r,i,!0),[o,s,c,l,u,,,d]=this.frames,[f,p,m]=this.v;this.place(o,this.frames[9].identity(),e,0,t,0,-n,0),this.place(s,o,0,.85,.045,0,0,0),this.emitScaled(`pelvis`,s,a.build*(a.female?1.06:1),1,a.build),this.place(c,o,0,.958,.022,-.22,0,0),this.emitScaled(a.female?`chestF`:`chestM`,c,a.build,1,a.build);let h=this.rain&&a.poncho;a.box?this.emit(`box`,o):a.backpack&&!h&&this.emitScaled(`backpack`,c,a.build,1,a.build),this.place(l,c,0,a.female?.316:.326,.006,.2,0,0),this.headwear(this.head(l,1),a.helmet),h&&this.tinted(`poncho`,o,a.poncho);let g=(a.female?.148:.165)*a.build,_=a.female?.88:1+(a.build-1)*.6;for(let e of[-1,1]){if(!h){f.setFromMatrixPosition(this.place(u,c,e*g,a.female?.268:.275,0)),p.set(e*.305,1.075,-.525).applyMatrix4(o);let t=m.set(e*.75,-.55,.45).transformDirection(o),n=this.bend(f,p,.29,.3,t,this.hand);this.emit(`arm`,this.aim(u,f,n,_)),this.emit(`forearm`,this.aim(d,n,p,_))}f.setFromMatrixPosition(this.place(u,s,e*.089*a.build,0,0)),p.set(e*.2,.298,-.215).applyMatrix4(o);let t=this.bend(f,p,_b,vb,m.set(e*.25,.25,-1).transformDirection(o),this.hand);this.emitScaled(`thigh`,this.aim(u,f,t),a.build,1,a.build),this.emitScaled(`shin`,this.aim(d,t,p),a.build,1,a.build),this.emit(`shoe`,this.place(u,o,e*.2,.298,-.215,0,e*.12,0))}}clear(){for(let e of this.all)e.count=0}commit(){for(let e of this.all)e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0,e.geometry.attributes.look.needsUpdate=!0)}},g7=[0xfffefa,0xffbb15,4806763,0xd8d8d6,9844281,7841963,2723810,1382171].map(e=>new q(e)),_7=new q(0xff2a24),v7=new q(2780671),y7=new q(0xfff1d5),b7=new q(0xff280e),x7=new q(0xb40505),S7=new n_;async function C7(e){let t=`assets/`+e,[n,r,i,a]=await Promise.all([fetch(wn(t+`.mesh`)).then(t=>{if(!t.ok)throw Error(e+` 車輛下載失敗`);return t.arrayBuffer()}),...[`paint`,`arm`,`normal`].map(e=>S7.loadAsync(wn(t+`-`+e+`.webp`)))]);r.colorSpace=eo;for(let e of[r,i,a])e.flipY=!1,e.anisotropy=8;let[o,s,c,l]=new Uint32Array(n,0,4),u=new gu(new Float32Array(n,16,o*3),3),d=new gu(new Float32Array(n,16+12*o,o*3),3),f=new gu(new Float32Array(n,16+24*o,o*2),2),m=new Tl().setFromBufferAttribute(u),h=m.getSize(new K),g=m.getCenter(new K),_=p[e],v=_.width/h.x,y=_.height/h.y,b=_.length/h.z;for(let e=0;e<o;e++)u.setXYZ(e,(u.getX(e)-g.x)*v*-1,(u.getY(e)-m.min.y)*y,(u.getZ(e)-g.z)*b*-1),d.setXYZ(e,d.getX(e)*-1,d.getY(e),d.getZ(e)*-1);let x=gb(e,r,i,a),S=16+32*o;return[s,c,l].map((e,t)=>{let r=new id;return r.setAttribute(`position`,u),r.setAttribute(`normal`,d),r.setAttribute(`uv`,f),r.setAttribute(`lightsOn`,new of(new Float32Array(1280),4).setUsage(oo)),r.setAttribute(`rolling`,new of(new Float32Array(640),2).setUsage(oo)),r.setIndex(new gu(new Uint16Array(n,S,e),1)),S+=e*2,w7(r,x,t===0?28:320,t<2)})}function w7(e,t,n,r=!0){let i=new mf(e,t,n);return i.instanceMatrix.setUsage(oo),i.frustumCulled=!1,i.count=0,i.castShadow=r,i.receiveShadow=r,i}function T7(e,t,n,r=2.8){let i=_3(284,Math.round(284/r)),a=i.canvas.height;return x3(i,0,0,284,a,7,t),Y(i,e,142,a*.535,a*.76,n,780,266),new gd({map:v3(i),toneMapped:!1})}function E7(){let e=new S3,t=0xff00ff;e.box(0,.282,0,.111,.712,1.265,t),e.box(.065,.305,.013,.045,.666,1.169,2237482),e.box(.088,.64,-.025,.025,.16,.946,3619133),e.box(.13,.59,-.06,.083,.112,.562,1579548),e.box(.13,.782,-.224,.048,.035,.164,0xacaead),e.box(.075,.33,.51,.036,.087,.058,0xd52414),e.box(-.064,.84,.407,.057,.054,.201,0xbec0bf),e.box(.012,.981,0,.137,.058,1.27,2303533);for(let t of[1,-1]){let n=.016*t,r=t===1?.609:-.583,i=t===1?-.583:.609,a=t===1?.607:-.203,o=t===1?-.203:.607;e.quad([n,1.004,r],[n,1.004,i],[.077+n,1.371,o],[.077+n,1.371,a],2109755)}e.rod([.005,.986,-.607],[.076,1.377,-.209],.041,t),e.rod([.076,1.377,-.21],[.076,1.377,.61],.031,t),e.rod([.076,1.377,.608],[0,.986,.608],.043,1316890),e.box(-.128,.96,-.497,.215,.107,.128,t),e.box(-.149,.962,-.43,.157,.077,.014,9938093);let n=new Th({vertexColors:!0,roughness:.54,metalness:.29});n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <color_vertex>`,`
      vColor = vec4(color.r>.7 && color.b>.7 && color.g<.01 ? instanceColor : color,1.);
    `)};let r=w7(e.make(),n,4);return r.setColorAt(0,g7[0]),r}function e9(t=!1){let n=_3(192,192);if(t)for(let e=0;e<192;e++){let t=e/192,r=n.createLinearGradient(0,0,192,0),i=.44-.29*t;r.addColorStop(.5-i,`#ffffff00`),r.addColorStop(.5-i*.32,`#ffffffe0`),r.addColorStop(.5+i*.32,`#ffffffe0`),r.addColorStop(.5+i,`#ffffff00`),n.globalAlpha=Math.sin(Math.PI*t)**1.23,n.fillStyle=r,n.fillRect(0,e,192,1)}else{let e=n.createRadialGradient(96,96,0,96,96,96);for(let[t,n]of[[0,1],[.072,1],[.136,.49],[.276,.19],[.57,.05],[1,0]])e.addColorStop(t,`rgba(255,255,255,`+n+`)`);n.fillStyle=e,n.fillRect(0,0,192,192)}let r=new gd({map:v3(n),transparent:!0,depthWrite:!1,blending:2,opacity:t?.048:1,fog:!1}),i=w7(new fh(1,1).rotateX(t?-e/2:0),r,t?160:640,!1);return i.setColorAt(0,y7),i.renderOrder=t?1:2,i}function t9(){let e=_3(266,2304);for(let t=0;t<24;t++){let n=[`BNC`,`BFX`,`AUL`,`ATJ`,`BDZ`,`BBM`,`KAG`,`BHS`][t%8]+`-`+String(1213+1297*t%8709).padStart(4,`0`),r=96*t;x3(e,0,r,266,96,6,`#4e5155`),x3(e,3,r+3,260,90,6,`#f5f3eb`),Y(e,n,133,r+52,68,`#111817`,620,243,`Arial`);for(let t of[41,225])x3(e,t,r+10,8,7,3,`#595b5b`)}let t=new gd({map:v3(e),toneMapped:!1});t.onBeforeCompile=e=>{e.vertexShader=`attribute float plateIndex;
`+e.vertexShader.replace(`#include <uv_vertex>`,`#include <uv_vertex>
      vMapUv.y=(plateIndex+.035+vMapUv.y*.93)/24.;`)};let n=new Ef(1,1,1);return n.setAttribute(`plateIndex`,new of(new Float32Array(160),1)),w7(n,t,160,!1)}function n9(t=!1){let n=_3(128,256),r=(e,t,r,i,a)=>{n.save(),n.translate(e,t),n.scale(r,i);let o=n.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,`rgba(3,5,8,`+a+`)`),o.addColorStop(.5,`rgba(4,6,10,`+a*.8+`)`),o.addColorStop(1,`rgba(8,11,15,0)`),n.fillStyle=o,n.fillRect(-1,-1,2,2),n.restore()};r(64,128,t?41:65,140,.84);for(let e of[67,189])if(t)r(64,e+(e>128?9:-9),29,44,.99);else{r(64,e,61,68,.75);for(let t of[32,96])r(t,e,20,30,.98)}let i=new gd({map:v3(n),transparent:!0,opacity:.91,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});return w7(new fh(1,1).rotateX(-e/2),i,390,!1)}var r9=class{env;vehicles;all=[];people;plate;taxi;taxiSign;shade;contacts=[n9(),n9(!0)];mirrorBody;flares=e9();beams=e9(!0);door=E7();cone;board;ambulanceSign;sign;object=new el;constructor(t,n,r){this.env=n;for(let e of Object.values(r))n.cityLamps.apply(e[0].material,`moving`);this.people=new h7(t),n.cityLamps.apply(this.people.material,`moving`),n.cityLamps.apply(this.door.material,`moving`),this.vehicles=r;let i=r.sedan[0],a=new id;for(let[e,t]of Object.entries(i.geometry.attributes))e!==`lightsOn`&&e!==`rolling`&&a.setAttribute(e,t);a.setIndex(i.geometry.index),a.setAttribute(`lightsOn`,new of(new Float32Array(4),4)),a.setAttribute(`rolling`,new of(new Float32Array(2),2)),this.mirrorBody=w7(a,i.material,1,!1),this.mirrorBody.layers.set(1),this.mirrorBody.setColorAt(0,g7[6]),this.all.push(this.mirrorBody,...this.contacts);for(let e of Object.values(r))for(let t of e)this.all.push(t),t.setColorAt(0,g7[0]);let o=new Ef(1,1,1);this.plate=t9(),this.taxi=w7(o,new eg({color:0xfff8d7}),42),this.taxiSign=w7(o,T7(`TAXI`,`#ffebac`,`#12291e`),42,!1),this.board=w7(o,T7(`  72   公益路  `,`#192121`,`#ffb841`,4.6),20,!1),this.ambulanceSign=w7(o,T7(`救護車`,`#fbfbf7`,`#d6261d`,3.1),4,!1),this.sign=w7(o,T7(`大吉中醫診所`,`#b8262b`,`#fff3d2`,3.2),6),this.shade=w7(new fh(1,1).rotateX(-e/2),new gd({map:n.shadowMap,transparent:!0,opacity:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),440,!1);let s=new S3;s.box(0,0,0,.56,.07,.56,2631461);for(let e=0;e<5;e++)s.pole(0,.065+e*.147,0,.216-e*.036,.147,e%2?0xf0f1de:0xff4817,.18-e*.036,10);this.cone=w7(s.make(),n.pure,30),this.all.push(this.plate,this.taxi,this.taxiSign,this.shade,this.cone,this.board,this.ambulanceSign,this.sign,this.beams,this.flares,this.door),t.add(...this.all)}draw(e,t,n=0,r=0,i=0,a=1,o=1,s=1,c,u=0){if(e.count>=e.instanceMatrix.count)return;let d=this.object,f=l(t,r,-i);d.position.set(f.x,n,f.z),d.rotation.set(0,-t.yaw+u,0),d.scale.set(a,o,s),d.updateMatrix(),c&&e.setColorAt(e.count,c),e.setMatrixAt(e.count++,d.matrix)}car(t,n,r,i,a,o=!1,s=0,c=!1,l=0,u=0){let d=i<16?0:i<40?1:2,f=this.vehicles[n][d];f.geometry.attributes.rolling.setXY(f.count,t.wheelDistance??t.dist??0,Math.abs(t.speed??0)),f.geometry.attributes.lightsOn.setXYZW(f.count,Number(a),s,Number(c),u),this.draw(f,t,0,0,0,1,1,1,g7[n===`bus`?0:r%g7.length]);let m=(Math.abs(l)*11+r*7)%24,{length:h,width:g}=p[n],_=this.env.weather===`rain`;if(c&&(this.env.weather===`night`||_)&&i<(_?58:105)){let r=n===`bus`,o=n===`scooter`,s=r?.997:o?0:.604,c=h/2,l=(o?.72:1)*(_?.64:1);!_&&i>0&&i<46&&this.draw(this.beams,t,.039,0,-c-6,6.44*l,1,11.7,y7);for(let n of o?[0]:[-s,s])this.draw(this.flares,t,o?1.1:r?.64:.734,n,o?-.65:-c-.015,1.51*l,1.16*l,1,y7,e),this.draw(this.flares,t,o?.62:.89,n,o?.923:c+.015,(a?1.14:.76)*l,(a?.895:.5)*l,1,a?b7:x7)}if(i<73&&this.draw(this.contacts[+(n===`scooter`)],t,.031,0,0,g*1.75,1,h*1.28),n===`scooter`){o&&i<90&&this.people.rider(t.x,t.z,t.yaw,r+2,l),i<30&&(this.plate.geometry.attributes.plateIndex.setX(this.plate.count,m),this.draw(this.plate,t,.45,0,.914,.235,.101,.026));return}let v=n===`compact`&&r===1,y=n===`bus`,b=h/2;v&&(this.draw(this.taxi,t,1.533,0,0,.532,.15,.185),this.draw(this.taxiSign,t,1.533,0,0,.529,.143,.194)),y&&this.draw(this.board,t,2.53,0,-b,1.84,.34,.075),i<33&&(this.plate.geometry.attributes.plateIndex.setX(this.plate.count,m),this.draw(this.plate,t,y?.68:.507,0,b+.004,.428,.154,.035),this.plate.geometry.attributes.plateIndex.setX(this.plate.count,m),this.draw(this.plate,t,y?.57:.484,0,-b+.002,.428,.154,.034))}signals(t,n,r,i){let{length:a,height:o}=p[n],s=a/2,c=t;if(c.siren&&i<160){this.draw(this.ambulanceSign,t,o+.11,0,.2,.62,.17,.2);let n=Math.floor(r*5.2)%2;for(let[r,i]of[[-1,_7],[1,v7]]){let a=r<0==(n===0)?1.35:.38;for(let n of[0,e/2])this.draw(this.flares,t,o+.2,r*.36,-.25,a,a,1,i,n)}}if(c.beams&&i<170&&Math.floor(r*3.4)%3!=2)for(let n of[-.6,.6])this.draw(this.flares,t,.76,n,-s-.03,2.1,1.5,1,y7,e)}update(t,n){let r=t.car;for(let e of this.all)e.count=0;this.people.clear(),this.people.rain=this.env.weather===`rain`;for(let n of t.actors){let i=s(r,n);if(n.kind===`person`){if(i>(n.role===`strolling`?56:115))continue;let e=n.role===`strolling`?.167:.167*Math.max(0,1-Math.min(n.dist,n.end-n.dist)/.71);this.people.walker(n,n.speed>0&&!n.paused,n.dist,e,n.bag,t.time,n.role===`strolling`),this.draw(this.shade,n,e+.03,0,0,1.2,1,1.14)}else if(n.kind===`cone`)this.draw(this.cone,n);else if(n.kind===`sign`)this.draw(this.sign,n,.07,0,0,n.length,.14,n.width,void 0,e/2),this.draw(this.shade,n,.03,0,0,n.width*1.3,1,n.length*1.1);else{if(i>(n.role===`parked`?65:145))continue;let e=n.hazard&&Math.floor(t.time*2.8)%2==0?2:0;if(this.car(n,n.kind,n.paint,i,n.brake,n.role!==`parked`,e,this.env.weather!==`sun`&&n.role!==`parked`,n.id,n.door),(n.siren||n.beams)&&this.signals(n,n.kind,t.time,i),n.door&&n.door>.014){let e=gt(n);this.draw(this.door,e,0,0,0,1,1,1,g7[n.paint%g7.length]),this.draw(this.shade,e,.033,0,0,.92,1,1.97)}}}n?this.car(r,`sedan`,6,0,r.brake>.03||r.hold,!1,r.lamps,r.headlights):(this.draw(this.mirrorBody,r),this.mirrorBody.geometry.attributes.rolling.setXY(0,r.wheelDistance,Math.abs(r.speed)),this.mirrorBody.geometry.attributes.lightsOn.setXYZW(0,Number(r.brake>.03||r.hold),r.lamps,Number(r.headlights),0)),this.people.commit();for(let e of this.all)e.geometry.attributes.lightsOn&&(e.geometry.attributes.lightsOn.needsUpdate=!0),e.geometry.attributes.rolling&&(e.geometry.attributes.rolling.needsUpdate=!0),e.geometry.attributes.plateIndex&&(e.geometry.attributes.plateIndex.needsUpdate=!0),e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}};async function i9(e,t){let n=await Promise.all([`sedan`,`compact`,`bus`,`scooter`].map(async e=>[e,await C7(e)]));return new r9(e,t,Object.fromEntries(n))}var a9=class{target=new ws(1,1,{generateMipmaps:!1,depthBuffer:!0});pixels;image;screen;constructor(e){this.screen=e.getContext(`2d`,{alpha:!1}),this.target.texture.colorSpace=eo}draw(e,t,n,r){let i=n.camera,a=n.view===`rear`?1040:690,o=Math.round(a/i.aspect),s=this.screen;this.image&&this.pixels&&s.canvas.width===a||(this.target.setSize(a,o),s.canvas.width=a,s.canvas.height=o,this.image=s.createImageData(a,o),this.pixels=new Uint8Array(this.image.data.buffer)),n.pose(r),e.setRenderTarget(this.target),e.clear(),e.render(t,i),e.readRenderTargetPixels(this.target,0,0,a,o,this.pixels),e.setRenderTarget(null),s.putImageData(this.image,0,0)}};function o9(){let e=_3(1024,320),t=`#e6eef8`,n=`#b1eeff`;x3(e,0,0,1024,320,22,y3(e,0,0,0,308,`#737b83`,`#333a43`,`#0b0e15`,`#141a22`,`#191e25`)),x3(e,14,8,996,299,18,y3(e,0,0,0,302,`#1b1d21`,`#06090f`,`#171a21`)),x3(e,245,29,536,127,18,`#242e36`),x3(e,248,32,530,120,16,y3(e,0,0,0,200,`#111c25`,`#04090e`,`#202b35`));for(let r of[340,684])Y(e,`23.0`,r-10,97,54,t,500),Y(e,`°C`,r+61,88,24,n,500);e.save(),e.translate(472,91),e.fillStyle=n;for(let t=0;t<4;t++)e.beginPath(),e.ellipse(5,-13,8,13,.6,0,Math.PI*2),e.fill(),e.rotate(Math.PI/2);e.restore();for(let t=0;t<5;t++)x3(e,511+t*15,98-7*t,11,15+7*t,3,t<3?n:`#414c57`);for(let[n,r]of[`AUTO`,`A/C`,`OFF`,`SYNC`].entries()){let i=240+n*138;x3(e,i,186,132,90,9,`#06090c`),x3(e,i+2,188,128,84,9,y3(e,0,188,0,275,`#444950`,`#292d35`,`#1c2228`,`#080c12`)),Y(e,r,i+66,234,25,t,600),x3(e,i+43,195,44,5,2,n===2?`#15181c`:`#4dffc7`)}for(let n of[122,902]){for(let[t,r]of[`#42adff`,`#ff6352`].entries())e.strokeStyle=r,e.lineWidth=7,e.beginPath(),e.arc(n,143,110,Math.PI*(.83+t*.7),Math.PI*(1.47+t*.7)),e.stroke();Y(e,n<400?`TEMP`:`DUAL`,n,277,23,t,500)}return v3(e)}function s9(){let e=_3(256,256),t=e.createRadialGradient(80,59,3,127,129,144);return t.addColorStop(0,`#454f5a`),t.addColorStop(.82,`#25292d`),t.addColorStop(.88,`#12161c`),t.addColorStop(1,`#45494f`),e.fillStyle=t,e.fillRect(0,0,256,256),x3(e,122,10,12,56,4,`#dceaff`),v3(e)}function c9(){let e=_3(256,512);x3(e,0,0,256,512,20,y3(e,0,0,256,150,`#343741`,`#060910`,`#292e36`,`#080c14`));for(let[t,n]of[`P`,`R`,`N`,`D`].entries())Y(e,n,59,64+123*t,54,`#e5edf8`,600),x3(e,126,43+123*t,60,42,11,`#0d1821`);return v3(e)}var l9=580,u9=237,d9=290,f9=124,p9=456,m9=131,h9=86,g9=e*.78,_9=e*1.44,v9=`"SF Pro Display", "Segoe UI", "Helvetica Neue", Arial, sans-serif`,y9=`#12161B`,b9=`#F2F5F7`,x9=`#E1E9F0`,S9=`#8E9CA9`,C9=`#758494`,w9=`#24BF71`,T9=`#6AF0AB`,E9=`#E03930`,eS=`#FF6452`,tS=`#F0A43B`,nS=`#7BC0EA`;function rS(e,t,n){return e<t?t:e>n?n:e}function iS(e,t,n,r,i,a,o,s){e.beginPath(),e.arc(t,n,r,i,a),e.strokeStyle=o,e.lineWidth=s,e.stroke()}function aS(e,t,n,r,i,a){let o=Math.min(a,r*.5,i*.5);e.beginPath(),e.moveTo(t+o,n),e.arcTo(t+r,n,t+r,n+i,o),e.arcTo(t+r,n+i,t,n+i,o),e.arcTo(t,n+i,t,n,o),e.arcTo(t,n,t+r,n,o),e.closePath()}function oS(t,n,r,i,a){t.save(),t.translate(n,r);let o=t.createRadialGradient(0,2,82,0,2,91.5);o.addColorStop(0,`rgba(3, 5, 8, 0.85)`),o.addColorStop(.65,`rgba(4, 7, 11, 0.45)`),o.addColorStop(1,`rgba(4, 7, 11, 0)`),t.fillStyle=o,t.beginPath(),t.arc(0,2,91.5,0,e*2),t.fill();let s=t.createLinearGradient(-60,-64,60,64);a?(s.addColorStop(0,`#3D4652`),s.addColorStop(.18,`#232A33`),s.addColorStop(.45,`#13171D`),s.addColorStop(.7,`#2A323C`),s.addColorStop(.88,`#46505D`),s.addColorStop(1,`#1A1F26`)):(s.addColorStop(0,`#6B7785`),s.addColorStop(.18,`#3B444F`),s.addColorStop(.45,`#1B2027`),s.addColorStop(.7,`#3D4753`),s.addColorStop(.88,`#7A8795`),s.addColorStop(1,`#262C35`)),t.fillStyle=s,t.beginPath(),t.arc(0,0,h9,0,e*2),t.fill(),iS(t,0,0,85.5,e*.95,e*1.85,a?`rgba(180, 198, 218, 0.16)`:`rgba(220, 232, 244, 0.34)`,.8);let c=81.8,l=t.createLinearGradient(-22,-81.8,22,c);a?(l.addColorStop(0,`#090C10`),l.addColorStop(.32,`#151B22`),l.addColorStop(.68,`#2B3440`),l.addColorStop(1,`#444F5D`)):(l.addColorStop(0,`#0D1117`),l.addColorStop(.32,`#212832`),l.addColorStop(.68,`#485463`),l.addColorStop(1,`#6E7C8B`)),t.fillStyle=l,t.beginPath(),t.arc(0,0,c,0,e*2),t.fill(),iS(t,0,0,c,0,e*2,`rgba(5, 8, 12, 0.72)`,.9);let u=75.4,d=t.createRadialGradient(0,4,6,0,0,u);a?(d.addColorStop(0,`#101722`),d.addColorStop(.62,`#0A0F17`),d.addColorStop(.9,`#0D141E`),d.addColorStop(1,`#04070B`)):(d.addColorStop(0,`#18212C`),d.addColorStop(.62,`#101720`),d.addColorStop(.9,`#151E2A`),d.addColorStop(1,`#080C12`)),t.fillStyle=d,t.beginPath(),t.arc(0,0,u,0,e*2),t.fill();let f=t.createRadialGradient(0,0,u*.62,0,0,u),p=a?.11:.065;if(f.addColorStop(0,`rgba(205, 226, 248, 0)`),f.addColorStop(.68,`rgba(205, 226, 248, ${p})`),f.addColorStop(.92,`rgba(195, 218, 242, ${p*.55})`),f.addColorStop(1,`rgba(6, 10, 16, 0.55)`),t.fillStyle=f,t.beginPath(),t.arc(0,0,u,0,e*2),t.fill(),iS(t,0,0,62.5,0,e*2,`rgba(190, 210, 230, 0.055)`,.7),iS(t,0,0,42,0,e*2,`rgba(190, 210, 230, 0.045)`,.7),iS(t,0,0,24,0,e*2,`rgba(190, 210, 230, 0.04)`,.7),iS(t,0,0,75.7,0,e*2,a?`rgba(170, 192, 214, 0.16)`:`rgba(204, 220, 236, 0.24)`,.85),iS(t,0,0,69.8,g9,g9+_9,a?`rgba(200, 220, 240, 0.04)`:`rgba(215, 230, 245, 0.055)`,9.2),iS(t,0,0,74.4,g9,g9+_9,a?`rgba(182, 202, 222, 0.28)`:`rgba(198, 214, 230, 0.36)`,.9),iS(t,0,0,64.2,g9,g9+_9,`rgba(155, 178, 200, 0.14)`,.75),i){let e=g9+_9*.8125,n=g9+_9;iS(t,0,0,70.6,e,n,`rgba(224, 57, 48, 0.24)`,7.4),iS(t,0,0,74.4,e,n,E9,2)}let m=i?32:40,h=a?x9:b9,g=a?`#99A9BA`:`#B6C4D2`,_=a?`#566474`:`#6A7989`;for(let e=0;e<=m;e++){let n=g9+e/m*_9,r=e%4==0,a=!r&&e%2==0,o=i&&e>=26;if(r){t.save(),t.rotate(n),t.beginPath(),t.moveTo(74.4,-1.15),t.lineTo(64.2,-.72),t.lineTo(64.2,.72),t.lineTo(74.4,1.15),t.closePath(),t.fillStyle=o?`#EC4840`:h,t.fill(),t.restore();let r=i?e/4:e*5,a=i?51.8:51.2;Y(t,String(r),a*Math.cos(n),a*Math.sin(n)+.6,i?13.6:10.6,o?`#F25A52`:h,600,28,v9)}else{let e=a?67.8:70.6;t.beginPath(),t.moveTo(74.2*Math.cos(n),74.2*Math.sin(n)),t.lineTo(e*Math.cos(n),e*Math.sin(n)),t.lineWidth=a?1.25:.85,t.strokeStyle=o?a?`#E0443C`:`#A83630`:a?g:_,t.stroke()}}Y(t,i?`×1000 r/min`:`km/h`,0,51,i?8.2:9.2,a?C9:S9,500,78,v9),t.restore()}function sS(t,n,r,i,a){let o=g9+_9*rS(i,0,1);t.save(),t.translate(n+1.2,r+2),t.rotate(o),t.beginPath(),t.moveTo(-14,-2.5),t.lineTo(68,-.75),t.lineTo(71.5,0),t.lineTo(68,.75),t.lineTo(-14,2.5),t.closePath(),t.fillStyle=`rgba(0, 0, 0, 0.48)`,t.fill(),t.restore(),t.save(),t.translate(n,r),t.rotate(o),t.beginPath(),t.moveTo(-15,-2.4),t.lineTo(-2,-2.1),t.lineTo(-2,2.1),t.lineTo(-15,2.4),t.closePath(),t.fillStyle=`#181E25`,t.fill(),t.beginPath(),t.moveTo(-3,-2.15),t.lineTo(67.5,-.65),t.lineTo(71.5,0),t.lineTo(67.5,.65),t.lineTo(-3,2.15),t.closePath(),t.fillStyle=a?`#EC3C32`:`#E0342B`,t.shadowColor=a?`rgba(240, 56, 46, 0.52)`:`rgba(224, 52, 43, 0.34)`,t.shadowBlur=a?6:3.5,t.fill(),t.shadowBlur=0,t.beginPath(),t.moveTo(8,0),t.lineTo(66,0),t.strokeStyle=a?`rgba(255, 190, 178, 0.85)`:`rgba(255, 182, 170, 0.72)`,t.lineWidth=.75,t.stroke(),t.restore(),t.beginPath(),t.arc(n,r,11.4,0,e*2),t.fillStyle=`#080B0F`,t.fill();let s=t.createLinearGradient(n-9,r-9,n+9,r+9);a?(s.addColorStop(0,`#5E6A78`),s.addColorStop(.5,`#2A323C`),s.addColorStop(1,`#12171D`)):(s.addColorStop(0,`#8A96A4`),s.addColorStop(.5,`#3E4854`),s.addColorStop(1,`#1B2129`)),t.beginPath(),t.arc(n,r,9.6,0,e*2),t.fillStyle=s,t.fill(),iS(t,n,r,9,o-.32,o+.32,`rgba(240, 68, 56, 0.42)`,1.2);let c=t.createRadialGradient(n-2,r-2,1,n,r,7.4);c.addColorStop(0,a?`#202730`:`#2A323D`),c.addColorStop(1,`#0C1015`),t.beginPath(),t.arc(n,r,7.3,0,e*2),t.fillStyle=c,t.fill()}function cS(e,t,n,r){if(r<=0||r>200)return;let i=g9+r/200*_9;e.save(),e.translate(t,n),e.rotate(i),e.beginPath(),e.moveTo(77.4,-2.2),e.lineTo(72.6,0),e.lineTo(77.4,2.2),e.closePath(),e.fillStyle=`#E85346`,e.fill(),e.restore()}function lS(e,t,n,r,i,a){e.save(),e.translate(t,n),e.scale(r,1),e.beginPath(),e.moveTo(-8.5,-2.7),e.lineTo(-.5,-2.7),e.lineTo(-.5,-6.4),e.lineTo(8.5,0),e.lineTo(-.5,6.4),e.lineTo(-.5,2.7),e.lineTo(-8.5,2.7),e.closePath(),i?(e.fillStyle=w9,e.shadowColor=a?`rgba(36, 191, 113, 0.65)`:`rgba(36, 191, 113, 0.42)`,e.shadowBlur=a?7:4,e.fill(),e.shadowBlur=0,e.beginPath(),e.moveTo(-6,0),e.lineTo(4.2,0),e.strokeStyle=`rgba(165, 250, 206, 0.65)`,e.lineWidth=1.1,e.stroke()):(e.fillStyle=a?`#141D27`:`#1B2632`,e.fill(),e.strokeStyle=`rgba(130, 154, 178, 0.14)`,e.lineWidth=.7,e.stroke()),e.restore()}function uS(e,t,n,r){e.save(),e.translate(t,n),e.strokeStyle=w9,e.fillStyle=w9,e.lineWidth=1.55,e.lineCap=`round`,e.lineJoin=`round`,e.shadowColor=r?`rgba(36, 191, 113, 0.55)`:`rgba(36, 191, 113, 0.35)`,e.shadowBlur=r?5:2.5,e.beginPath(),e.moveTo(.4,-4.8),e.bezierCurveTo(6.6,-4.8,6.6,4.8,.4,4.8),e.quadraticCurveTo(-1.3,0,.4,-4.8),e.closePath(),e.stroke();for(let t=-1;t<=1;t++){let n=t*3.4;e.beginPath(),e.moveTo(-2.4,n-.5),e.lineTo(-7.6,n+1.5),e.stroke()}e.restore()}function dS(t,n,r,i){t.save(),t.translate(n,r+1.2),t.strokeStyle=nS,t.fillStyle=nS,t.lineWidth=1.45,t.lineCap=`round`,t.lineJoin=`round`,t.shadowColor=i?`rgba(123, 192, 234, 0.45)`:`rgba(123, 192, 234, 0.25)`,t.shadowBlur=i?4:2;let a=-e*.74,o=-e*.26,s=5.2;t.beginPath(),t.arc(0,s,12.2,a,o),t.arc(0,s,5.2,o,a,!0),t.closePath(),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(4.2,-4.6000000000000005),t.stroke(),t.beginPath(),t.arc(0,s,1.35,0,e*2),t.fill(),t.restore()}function fS(e,t,n,r,i){let a=t-18,o=n-11.5,s=r===`R`,c=r===`P`||r===`N`;x3(e,a,o,36,23,5.5,s?i?`rgba(240, 164, 59, 0.16)`:`rgba(240, 164, 59, 0.14)`:c?i?`rgba(120, 136, 152, 0.18)`:`rgba(132, 148, 166, 0.2)`:i?`#152333`:`#1A2B3D`),aS(e,a+.5,o+.5,35,22,5),e.strokeStyle=s?`rgba(240, 164, 59, 0.62)`:c?`rgba(206, 218, 230, 0.5)`:i?`rgba(126, 164, 200, 0.36)`:`rgba(148, 184, 218, 0.42)`,e.lineWidth=1,e.stroke(),Y(e,r,t,n+.6,17,s?tS:i?x9:b9,700,28,v9)}function pS(e,t,n,r){let i=t-23,a=n-7.5;x3(e,i,a,46,15,4,r?`rgba(24, 146, 88, 0.24)`:`rgba(24, 146, 88, 0.20)`),aS(e,i+.5,a+.5,45,14,3.6),e.strokeStyle=`rgba(42, 198, 120, 0.65)`,e.lineWidth=.9,e.stroke(),Y(e,`HOLD`,t,n+.4,9.2,T9,700,40,v9)}function mS(e,t,n){x3(e,211,174,158,23,5,n?`rgba(22, 134, 82, 0.28)`:`rgba(22, 138, 84, 0.23)`),aS(e,211.5,174.5,157,22,4.6),e.strokeStyle=`rgba(40, 194, 118, 0.52)`,e.lineWidth=.9,e.stroke(),x3(e,213.5,177.5,2.6,16,1.3,w9),Y(e,t,291.5,186,13,n?x9:b9,600,144)}function hS(e,t){e.save(),e.scale(2,2),x3(e,0,0,l9,u9,0,y9),x3(e,3,3,574,231,10,t?y3(e,0,3,0,234,`#090C11`,`#0F141B`,`#0B0F15`):y3(e,0,3,0,234,`#0D1117`,`#131820`,`#0F141B`)),e.beginPath(),e.moveTo(188,28),e.lineTo(392,28),e.strokeStyle=t?`rgba(130, 152, 174, 0.10)`:`rgba(165, 185, 205, 0.14)`,e.lineWidth=1,e.stroke(),e.beginPath(),e.moveTo(188,211),e.lineTo(392,211),e.strokeStyle=t?`rgba(120, 142, 165, 0.08)`:`rgba(155, 175, 195, 0.12)`,e.lineWidth=1,e.stroke(),x3(e,198,22,184,190,12,t?y3(e,198,22,382,212,`#27313D`,`#10161E`,`#212A35`):y3(e,198,22,382,212,`#465260`,`#18202A`,`#36414E`));let n=24.5;x3(e,200.5,n,179,185,10,t?y3(e,0,n,0,209.5,`#0D1521`,`#080D15`,`#0B131E`):y3(e,0,n,0,209.5,`#131E2D`,`#0C1420`,`#101B29`)),aS(e,201,25,178,184,9.5),e.strokeStyle=t?`rgba(135, 168, 202, 0.12)`:`rgba(165, 195, 224, 0.16)`,e.lineWidth=.85,e.stroke();for(let n of[60,169]){let r=e.createLinearGradient(210,n,370,n);r.addColorStop(0,`rgba(148, 176, 204, 0)`),r.addColorStop(.18,t?`rgba(148, 176, 204, 0.18)`:`rgba(166, 194, 222, 0.24)`),r.addColorStop(.82,t?`rgba(148, 176, 204, 0.18)`:`rgba(166, 194, 222, 0.24)`),r.addColorStop(1,`rgba(148, 176, 204, 0)`),x3(e,210,n,160,1,0,r)}Y(e,`km/h`,d9,139,11.5,t?C9:S9,500,56,v9),oS(e,f9,m9,!0,t),oS(e,p9,m9,!1,t),e.restore()}function gS(t){t.save(),t.scale(2,2);let n=t.createLinearGradient(0,0,0,30);n.addColorStop(0,`rgba(4, 7, 11, 0.44)`),n.addColorStop(1,`rgba(4, 7, 11, 0)`),x3(t,0,0,l9,30,0,n);let r=81.6;for(let n of[f9,p9]){t.save(),t.beginPath(),t.arc(n,m9,r,0,e*2),t.clip();let i=t.createLinearGradient(n-r,49.400000000000006,n+r*.55,159.56);i.addColorStop(0,`rgba(232, 244, 255, 0.068)`),i.addColorStop(.36,`rgba(232, 244, 255, 0.022)`),i.addColorStop(.52,`rgba(232, 244, 255, 0)`),i.addColorStop(1,`rgba(232, 244, 255, 0)`),t.fillStyle=i,t.fillRect(n-r,49.400000000000006,r*2,r*2),iS(t,n,m9,80.39999999999999,e*1.08,e*1.56,`rgba(235, 246, 255, 0.095)`,1.1),t.restore()}t.save(),aS(t,200.5,24.5,179,185,10),t.clip();let i=t.createLinearGradient(200,24,345,130);i.addColorStop(0,`rgba(228, 240, 255, 0.036)`),i.addColorStop(.45,`rgba(228, 240, 255, 0.008)`),i.addColorStop(.6,`rgba(228, 240, 255, 0)`),i.addColorStop(1,`rgba(228, 240, 255, 0)`),t.fillStyle=i,t.fillRect(200,24,180,186),t.restore(),t.restore()}var _S=class{base=_3(1160,474);screen=_3(1160,474);tex=v3(this.screen);last=``;nightBase=_3(1160,474);glass=_3(1160,474);constructor(){hS(this.base,!1),hS(this.nightBase,!0),gS(this.glass),this.tex.generateMipmaps=!1,this.tex.minFilter=dr}update(e,t,n,r=``,i=!1){let a=rS(e.kmh,0,200),o=Math.round(a),s=Math.round(a*2),c=rS(e.rpm,0,8e3),l=Math.round(c/25),u=e.gear,d=e.lamps,f=r.trim(),p=f?-1:Math.floor(Math.max(0,e.distance)/10),m=Math.round(n),h=`${o}|${s}|${l}|${u}|${p}|${d}|${+!!e.headlights}|${+!!e.wipers}|${+!!e.hold}|${m}|${+!!i}|${f}`;if(this.last===h)return;this.last=h;let g=this.screen;g.drawImage((i?this.nightBase:this.base).canvas,0,0),g.save(),g.scale(2,2),cS(g,p9,m9,n),sS(g,f9,m9,c/8e3,i),sS(g,p9,m9,a/200,i),lS(g,222,42,-1,d===-1||d===2,i),lS(g,358,42,1,d===1||d===2,i),e.headlights&&uS(g,253,42,i),fS(g,d9,42,u,i),e.wipers&&dS(g,327,42,i);let _=n>0&&o>n;if(_){let e=g.createLinearGradient(232,60,348,60);e.addColorStop(0,`rgba(255, 100, 82, 0)`),e.addColorStop(.5,`rgba(255, 100, 82, 0.78)`),e.addColorStop(1,`rgba(255, 100, 82, 0)`),x3(g,232,59.5,116,1.8,0,e)}Y(g,String(o),d9,101,74,_?eS:i?x9:b9,600,144,v9),e.hold&&pS(g,d9,156,i),f?mS(g,f,i):Y(g,`${(Math.max(0,e.distance)/1e3).toFixed(2)} km`,d9,185,13.5,i?`#C9D5E1`:`#DDE6EF`,500,148,v9),g.restore(),g.save(),g.globalAlpha=i?.42:1,g.drawImage(this.glass.canvas,0,0),g.restore(),this.tex.needsUpdate=!0}},vS=`#f7fcff`,yS=`"Arial", sans-serif`;function bS(e,t,n){e.fillStyle=n,e.fillRect(t.x,t.z,t.w,t.d)}function xS(e,t){let n=t?`#c7cdd0`:`#283440`,r=t?`#fdfcf6`:`#637588`,i=t?`#f1f3f4`:`#415363`;bS(e,{x:-700,z:-700,w:1700,d:1500},t?`#d9dfe1`:`#212f3b`);for(let t=-680;t<980;t+=44)for(let r=-660;r<800;r+=34){let i=Math.abs(t*9+r*13)%7;bS(e,{x:t+2,z:r+2,w:23+i,d:18+i},n),bS(e,{x:t+31,z:r+4,w:9,d:19},n)}bS(e,{x:10,z:-375,w:164,d:213},t?`#a6cdb1`:`#254840`),bS(e,{x:-165,z:-222,w:160,d:52},t?`#99c6aa`:`#245044`);for(let n of[!0,!1])for(let a of v){let o=(a.lanes===2?15:8)+(n?2.4:0);bS(e,a.axis===`z`?{x:a.at-o/2,z:a.min,w:o,d:a.max-a.min}:{x:a.min,z:a.at-o/2,w:a.max-a.min,d:o},n?t?`#b8c1c6`:`#172332`:a.lanes===2?r:i)}}function SS(e,t,n,r,i){e.beginPath(),e.moveTo(t.x,t.z),e.lineTo(n.x,n.z),e.strokeStyle=i,e.lineWidth=r,e.lineCap=`round`,e.stroke()}function CS(e,t,n,r,i=0){e.save(),e.translate(t,n),e.rotate(i),e.scale(r,r),e.shadowColor=`#0b1524`,e.shadowBlur=6,e.lineJoin=`round`,e.fillStyle=`#226be0`,e.strokeStyle=`#fff`,e.lineWidth=2.8,e.beginPath(),e.moveTo(0,-15),e.lineTo(12,12),e.lineTo(0,7),e.lineTo(-12,12),e.closePath(),e.fill(),e.stroke(),e.restore()}function wS(e,t,n,r,i,a,o,s=`#14212c`){e.save(),e.translate(n,r),e.rotate(i),e.font=`600 `+a+`px `+b3,e.textAlign=`center`,e.textBaseline=`middle`,e.strokeStyle=s,e.lineWidth=3.8,e.lineJoin=`round`,e.strokeText(t,0,0),e.fillStyle=o,e.fillText(t,0,0),e.restore()}var TS=(e,t)=>{let n=(e.weather===`night`?1212:e.weather===`sunset`?1043:e.weather===`rain`?856:581)+Math.floor(t/60);return(``+Math.floor(n/60)%24).padStart(2,`0`)+`:`+(``+n%60).padStart(2,`0`)};function ES(e){if(e.goal)return e.goal;if(e.route)return e.route.to.goal;let t=e.status.road,n={...e.car.position,yaw:e.status.heading};return{...l(n,S(t,e.status.lane)-e.status.lateral,Math.min(290,oe(e.car,t,e.status.dir))),yaw:n.yaw}}function eC(t,n,r,i,a,o=!1,s){let c=s??(o?{x:162,z:27}:a.car),l=i.weather===`sun`||o&&i.weather===`rain`,u=s?.scale??(o?Math.min(n/995,r/852):1.07),d=o?e/2:-a.car.yaw,f=n*.5,p=o?r*.5:r*.71;t.save(),t.beginPath(),t.rect(0,0,n,r),t.clip(),t.fillStyle=l?`#d9dfe1`:`#212f3b`,t.fillRect(0,0,n,r),t.save(),t.translate(f,p),t.scale(u,u),t.rotate(d),t.translate(-c.x,-c.z),xS(t,l);let m=i.trial,h=ES(a),v=a.route,y=v?[a.car,...v.nodes]:m?m.isTurn?[m.info.start,m.targetPose,h]:[m.info.start,h]:[];for(let e of[!0,!1]){let n=e?l?`#194caa`:`#0e3c87`:l?`#3077ea`:`#66a8ff`;for(let r=1;r<y.length;r++)SS(t,y[r-1],y[r],e?10:6.4,n)}t.restore();let b=e=>{let t=(e.x-c.x)*u,n=(e.z-c.z)*u;return{x:f+t*Math.cos(d)-n*Math.sin(d),y:p+t*Math.sin(d)+n*Math.cos(d)}};if(o){let e=n<470||r<310,i=e?11.5:14,o=b(a.car),s=b(h),d=[{x:o.x,y:o.y,a:19,b:19},{x:n-30,y:26,a:30,b:22},{x:n-32,y:r-83,a:32,b:83}];(m||a.route)&&d.push({x:s.x,y:s.y-(a.route?18:0),a:a.route?55:13,b:a.route?26:13});let f=(e,i,a,o,s,c,l)=>{let u=e.length*s*.52+3,f=o?s*.58+2:u,p=o?u:s*.57+3;return i<f+1||i>n-f-1||a<p+1||a>r-p-1||d.some(e=>Math.abs(e.x-i)<f+e.a&&Math.abs(e.y-a)<p+e.b)?!1:(d.push({x:i,y:a,a:f,b:p}),o?Array.from(e).forEach((n,r)=>wS(t,n,i,a+(r-(e.length-1)*.5)*s*1.02,0,s,c,l)):wS(t,e,i,a,0,s,c,l),!0)};for(let[t,n,r]of[[`市民廣場`,85,-266],[`向上市場`,359,78],[`草悟道`,-73,-216],[`停車灣`,34,-259]]){if(a.route?.to.title===t||e&&u<.42&&t===`停車灣`)continue;let o=b({x:n,z:r});f(t,o.x,o.y,!1,i,l?`#15613c`:`#a3dccb`,l?`#d8edde`:`#143627`)}for(let t of[...g,..._].sort((e,t)=>t.lanes-e.lanes)){let n=t.axis===`x`,r=t.lanes===2,a=r?i+1:i,o=n?c.x:c.z,s=n?[-90,361,95,241]:[218,-278,62,-72,359],d=0;for(let i of[...s,o,o-45/u,o+45/u]){if(i<t.min||i>t.max)continue;let o=b(n?{x:i,z:t.at}:{x:t.at,z:i});if(f(t.name,o.x,o.y,n,a,l?r?`#233244`:`#485561`:r?`#fff`:`#d4e1ee`,l?`#f4f6f6`:`#15202c`)&&d++,d>=(!e&&u>.49?2:1))break}}}else if(a.nav){let e=b(a.nav.junction);if(e.y>26&&e.y<r-32&&e.x>40&&e.x<n-48){let r=e.x>f+50?e.x-102:e.x+94;r>195&&r<n-50&&e.y>42&&wS(t,a.nav.cross.name,r,e.y-11,0,15,l?`#273845`:`#eff7fc`,l?`#f2f4f4`:`#1a2938`)}}if(m||a.route){let i=b(h);if(t.fillStyle=l?`#1d7656`:`#81e0b6`,t.beginPath(),t.arc(i.x,i.y,7,0,e*2),t.fill(),t.strokeStyle=`white`,t.lineWidth=2,t.stroke(),a.route&&o&&i.x>=0&&i.x<=n&&i.y>=0&&i.y<=r){let e=n<500?13:16,r=a.route.to.title.length*e+22,o=Math.max(r/2+3,Math.min(n-r/2-3,i.x)),s=i.y<46?i.y+26:i.y-26;x3(t,o-r/2,s-14,r,28,7,`#15593f`),Y(t,a.route.to.title,o,s,e,`#ffffff`,650)}}let x=b(a.car);CS(t,x.x,x.y,o?1.27:1.19,a.car.yaw+d),t.restore()}var tC=class{screen=_3(860,460);tex=v3(this.screen);lastTime=-1;lastRoad=``;lastRoute;constructor(){this.tex.generateMipmaps=!1,this.tex.minFilter=dr}update(t,n){if(n.status.road.id===this.lastRoad&&Math.abs(n.time-this.lastTime)<.15&&this.lastRoute===n.route)return;this.lastRoute=n.route,this.lastTime=n.time,this.lastRoad=n.status.road.id;let r=this.screen;r.save(),r.scale(2,2),r.fillStyle=`#0b1016`,r.fillRect(0,0,430,230),r.save(),r.translate(0,29),eC(r,430,201,t,n),r.restore();let i=t.trial,a={rain:`雨天`,sun:`晴天`,sunset:`黃昏`,night:`夜間`}[t.weather];Y(r,TS(t,n.time),33,15,15,`#f3faff`,600,62,yS),Y(r,`台中市  ·  西區`,210,15,13,`#c3d2dc`,600),Y(r,a,392,15,12,`#d6e0e7`,550,70);let o=!!i?.isTurn&&n.status.road===i.road,c=n.route?.turn??(o?i.direction:0),l=n.route?.arrived,u=l?n.route.to.title:c?n.route?.street??i.cross.name:!i&&!n.route&&n.nav?n.nav.cross.name:n.status.road.name,d=c?c===1?`右轉`:`左轉`:`直行`,f=!!i||!!n.route,p=n.route?.nodes[0]?s(n.route.nodes[0],n.car):o?i.along:n.nav?.distance,m=l?`已抵達`:p===void 0?`區域邊界`:(f?d:`前方路口`)+` `+Math.max(0,Math.round(p))+` m`;x3(r,11,40,183,65,9,f?`#133e70`:`#142739`),r.lineWidth=3.4,r.lineJoin=`round`,r.lineCap=`round`,r.strokeStyle=`#a5d1ff`,r.beginPath(),r.moveTo(35,88),c?(r.lineTo(35,69),r.quadraticCurveTo(35,61,35+c*7,61),r.lineTo(35+c*16,61),r.moveTo(35+c*10,54),r.lineTo(35+c*16,61),r.lineTo(35+c*10,68)):f?(r.lineTo(35,56),r.moveTo(25,66),r.lineTo(35,56),r.lineTo(45,66)):(r.lineTo(35,54),r.moveTo(21,69),r.lineTo(49,69)),r.stroke(),Y(r,m,121,60,15,`#cfe3f7`,550,127),Y(r,u,121,83,20,vS,700,126),x3(r,378,42,39,39,19.5,`#0c1721ec`),Y(r,`N`,397,50,8,`#e7edf7`,750),r.save(),r.translate(397,64),r.rotate(-e/2-n.car.yaw),r.fillStyle=`#ef7357`,r.beginPath(),r.moveTo(0,-11),r.lineTo(4,1),r.lineTo(-4,1),r.fill(),r.fillStyle=`white`,r.beginPath(),r.moveTo(0,11),r.lineTo(4,1),r.lineTo(-4,1),r.fill(),r.restore(),r.fillStyle=y3(r,0,0,75,192,`#e8f5ff1a`,`#dbf4ff05`,`#12243002`),r.fillRect(0,0,430,230),r.restore(),this.tex.needsUpdate=!0}};function nC(){let t=_3(512,512),n=c(4596),r=t.createImageData(512,512);for(let e=0;e<r.data.length;e+=4){let t=113+Math.floor(n()*65);r.data[e]=r.data[e+1]=r.data[e+2]=t,r.data[e+3]=255}t.putImageData(r,0,0);for(let r=0;r<2e4;r++)t.fillStyle=r%2?`#49494966`:`#aaaaaa77`,t.beginPath(),t.ellipse(n()*512,n()*512,n()*2.4,n()*1.38,e*n(),0,2*e),t.fill();let i=v3(t,!0);return i.colorSpace=``,i.repeat.set(10,1.4),i}function rC(){let t=[],n=[],r=[],i=[];for(let a=0;a<=192;a++){let o=a/192*e*2,s=Math.abs(Math.sin(o)-.23),c=14*Math.exp(-s*s/.016);for(let s=0;s<=32;s++){let l=s/32*e*2,u=277+Math.cos(l)*(31+c*.64)-c*.55;t.push(u*Math.cos(o),u*Math.sin(o),Math.sin(l)*(35+c*.32)),r.push(a/192,s/32);let d=(.85+.15*Math.cos(l))*(.9+Math.max(0,Math.sin(o))*.1);if(i.push(d,d,d),a===192||s===32)continue;let f=a*33+s;n.push(f,f+32+1,f+1,f+1,f+32+1,f+32+2)}}let a=new id;return a.setAttribute(`position`,new yu(t,3)),a.setAttribute(`uv`,new yu(r,2)),a.setAttribute(`color`,new yu(i,3)),a.setIndex(n),a.computeVertexNormals(),a}function iC(e,t,n,r,i,a){let o=new tf(new lh(new Tp(t.map(([e,t])=>new G(e,t))),{depth:i,bevelEnabled:!0,bevelSize:a,bevelThickness:a,bevelSegments:5,steps:1}),n);return o.position.z=r,e.add(o),o}function aC(e){let t=_3(382,212);x3(t,0,0,382,212,22,`#15191d`);let n=e<0?[`＋`,`∧`,`◀`,`●`,`▶`,`−`,`∨`,`◖`]:[`▧`,`＋`,`↰`,`OK`,`↱`,`◀`,`−`,`▶`],r=[[60,48],[193,46],[115,102],[192,102],[270,102],[60,161],[193,161],[323,161]];for(let e=0;e<8;e++){let[i,a]=r[e];x3(t,i-37,a-26,74,52,12,`#0c1014`),x3(t,i-35,a-25,70,48,11,e===3?`#373e43`:`#262b31`),Y(t,n[e],i,a+1,25,`#f3f6f9`,600)}return v3(t)}var oC=class{mount=new tl;wheel=new tl;constructor(t){this.mount.position.set(-.088,-.303,-.5),this.mount.scale.setScalar(636e-6),this.mount.rotation.x=-.275,t.add(this.mount),this.mount.add(this.wheel);let n=new Eh({color:2566959,specular:3159869,shininess:19,bumpMap:nC(),bumpScale:.34,vertexColors:!0}),r=new tf(rC(),n);this.wheel.add(r);let i=new Eh({color:2369581,specular:1843238,shininess:9}),a=new Th({color:1382944,roughness:.34,metalness:.3}),o=new Th({color:0xd4d9dd,metalness:.74,roughness:.28}),s=new Th({color:7699332,metalness:.63,roughness:.35}),c=new Eh({color:2698804,specular:2435632,shininess:17}),l=new tf(new tp(83,87,146,36),i);l.rotation.x=e/2,l.position.set(0,-24,-79),this.mount.add(l);for(let t of[-1,1]){let n=e=>e.map(([e,n])=>[e*t,n]),r=new tf(new tp(13,19,303,20),a);r.rotation.z=-t*1.23,r.position.set(t*233,13,-170),this.mount.add(r);let c=new tf(new tp(24,20,92,28),i);c.rotation.z=-t*1.36,c.position.set(t*347,54,-170),this.mount.add(c);for(let e=0;e<4;e++){let n=new tf(new tp(24,24,3,22),e===2?s:a);n.rotation.z=c.rotation.z,n.position.set(t*(356+e*9),56+e*1.88,-170),this.mount.add(n)}iC(this.wheel,n([[83,72],[159,75],[254,62],[263,17],[238,-48],[90,-95]]),i,-42,46,13),iC(this.wheel,n([[85,66],[154,68],[255,54],[232,-32],[102,-71]]),o,1,7,5),iC(this.wheel,n([[104,65],[158,63],[245,51],[220,-18],[109,-48]]),a,10,7,4);let l=new tf(new fh(109,61),new gd({map:aC(t)}));l.position.set(172*t,20,22),l.rotation.z=t*.084,this.wheel.add(l),iC(this.wheel,n([[24,-108],[110,-51],[50,-243],[24,-268],[10,-259]]),s,-35,43,8);let u=new tf(new mh(31.35,1.34,7,36),i);for(let n of[t*.937+e/2,t*2.28+e/2]){let t=u.clone();t.position.set(277*Math.cos(n),277*Math.sin(n),0),t.rotation.order=`ZYX`,t.rotation.z=n,t.rotation.x=e/2,this.wheel.add(t)}}let u=new mf(new tp(.97,1.02,5.75,5),new Eh({color:7896707}),296),d=new el;for(let t=0;t<296;t++){let n=t/296*e*2,r=253-11*Math.exp(-((Math.sin(n)-.23)**2)/.016);d.position.set(r*Math.cos(n),r*Math.sin(n),22),d.rotation.z=n+(t%2?.24:-.24),d.updateMatrix(),u.setMatrixAt(t,d.matrix)}this.wheel.add(u),iC(this.wheel,[[-106,61],[-70,74],[0,79],[70,74],[106,61],[111,29],[91,-75],[49,-132],[-49,-132],[-91,-75],[-111,29]],i,-6,40,12),iC(this.wheel,[[-100,59],[-67,70],[0,74],[67,70],[100,59],[103,31],[84,-64],[43,-121],[-43,-121],[-84,-64],[-103,31]],c,27,17,8);let f=new tf(new mh(40,2.4,10,70),o);f.position.set(0,1,57),this.wheel.add(f);let p=new tf(new ep(39,56),a);p.position.set(0,1,55),this.wheel.add(p),iC(this.wheel,[[-28,-12],[-5,22],[3,22],[-18,-12]],o,56,2,.8),iC(this.wheel,[[-7,-12],[8,12],[26,-12],[16,-12],[8,0],[1,-12]],o,56,2,.8)}update(e){this.wheel.rotation.z=-e.steering*13.6}},sC=(e,t,n)=>[(e-800)*n/800,(390-t)*n/800,-n],cC=(e,t)=>n=>[r(e[0],t[0],n),r(e[1],t[1],n),r(e[2],t[2],n)];function lC(e,t,n){return r=>cC(e(r),t(r))(n)}function uC(e,t,n,r){return i=>cC(cC(cC(e,t)(i),cC(t,n)(i))(i),cC(cC(t,n)(i),cC(n,r)(i))(i))(i)}function dC(e,t,n=0){return r=>{let[i,a,o]=e(r);return[i,a+t,o+n]}}function fC(){return new Ch({side:2,vertexColors:!0,uniforms:{ambientTint:{value:new K(1,1,1)},sideLight:{value:0}},vertexShader:`
      varying vec3 vCol;varying vec3 vPos;
      void main(){
        vCol=color;vPos=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 vCol;varying vec3 vPos;
      uniform vec3 ambientTint;
      uniform float sideLight;
      float hash(vec3 p){
        p=fract(p*vec3(.1031,.1030,.0973));
        p+=dot(p,p.yxz+33.33);
        return fract((p.x+p.y)*p.z);
      }
      void main(){
        float a=(hash(floor(vPos*1940.))-.5)*.123 + (hash(floor(vPos*687.))-.5)*.09;
        vec3 n=normalize(cross(dFdx(vPos),dFdy(vPos)));
        float grain=hash(floor(vPos*vec3(500.,435.,425.)))-.5;
        float contour=smoothstep(0.,1.,abs(n.y));
        float graz=pow(1.-clamp(abs(dot(n,normalize(vPos))),0.,1.),3.);
        float reflection=contour*(.2+.8*graz)*smoothstep(.49,1.04,-vPos.z);
        float falloff=smoothstep(-.24,.36,abs(vPos.x+.12));
        float sun=clamp(.5+sideLight*vPos.x,.18,.85);
        float shade=.82+.2*falloff+.17*sun;
        vec3 panel=vCol*(1.+a+grain*.065)*shade+vec3(.035,.048,.064)*reflection;
        gl_FragColor=vec4(panel*ambientTint,1.);
        #include <colorspace_fragment>
      }`})}var pC=class{metric=!1;pos=[];color=[];index=[];ribbon(e,t,n,r=30){let i=this.pos.length/3,a=n.length;for(let o=0;o<=r;o++){let s=o/r,c=cC(e(s),t(s));for(let e=0;e<a;e++){let[t,r]=n[e];this.pos.push(...this.metric?c(t):sC(...c(t)));let s=g3(r);if(this.color.push(s.r,s.g,s.b),!o||!e)continue;let l=i+o*a+e;this.index.push(l-a-1,l-a,l,l-a-1,l,l-1)}}}strip(e,t,n,r=24){this.ribbon(e,t,n.map((e,t)=>[t/(n.length-1),e]),r)}panel(e,t,n,r,...i){this.strip(cC(e,t),cC(n,r),i,2)}stitch(e,t=108){for(let n=0;n<t;n++){let r=cC(e(n/t),e((n+.65)/t));this.strip(dC(r,0,-.002),dC(r,1.25,-.002),[9869723,3422005],1)}}build(e){let t=new id;t.setAttribute(`position`,new yu(this.pos,3)),t.setAttribute(`color`,new yu(this.color,3)),t.setIndex(this.index),e.add(new tf(t,fC()))}};function mC(e,t,n,r=!1){let i=new id;i.setAttribute(`position`,new yu(t.flatMap(e=>sC(...e)),3));let a=r?[1,1,0,1,1,0,0,0]:[0,1,1,1,0,0,1,0];i.setAttribute(`uv`,new yu(a,2)),i.setIndex([0,2,1,1,2,3]),i.computeVertexNormals();let o=new tf(i,n);return o.frustumCulled=!1,e.add(o),o}function hC(e,t,n,r,i=4){e.strip(t,n,r,i)}function gC(e,t,n,r,i,a,o){let s=(e,s,c=0)=>[t+r*e+s*o,n+i*s,a-c],c=(t,n,r,i=0)=>e.strip(cC(s(0,t,i),s(1,t,i)),cC(s(0,n,i),s(1,n,i)),r,4);c(-.065,1.07,[724239,3422010,1118997]),c(-.045,1.04,[0xbabec1,4606281,1316119,9146768,0xd9dddd],.001),c(0,1,[592653,132359,527118],.002);for(let t=0;t<8;t++){let n=(t+.4)/8;e.strip(cC(s(n,0,.003),s(n,1,.003)),cC(s(n+.024,0,.003),s(n+.024,1,.003)),[1776928,723982],1)}for(let e=0;e<6;e++){let t=.072+e*.156;c(t,t+.085,[4474956,2237993,790545,658702],.005)}e.strip(cC(s(.35,.41,.008),s(.68,.41,.008)),cC(s(.35,.55,.008),s(.68,.55,.008)),[0x9ca2a6,5527643,1448219],2)}function _C(e,t,n){e.ribbon(t,n,[[0,724240],[.041,1053978],[.073,3620162],[.088,1645598],[.11,724498],[.12,5001301],[.19,6449003],[.52,7830656],[.76,6580590],[.89,4541264],[.916,2501937],[.93,1382684],[1,527119]],48)}function vC(t,n){let r=[2436147,9608616,0xe9e9e7,6712173,3751234,790548],i=[1382944,2567475,1645857,592653],a=(e,t,n,r,i)=>cC([e,t,n],[e+r,t-2,n+i]),o=a(1e3,868,.46,499,.09),s=a(1005,1002,.42,514,.08),c=a(1009,1172,.396,544,.066);n.strip(o,s,[461325,2106666,1975854,1580579,395275],5),n.strip(s,c,[4540752,2370354,461068,2237996],5),n.strip(dC(o,1,-.012),dC(o,7,-.013),r,6),gC(n,1037,898,190,74,.424,2),gC(n,1311,896,178,74,.453,5);let l=a(1230,889,.419,78,.024);n.strip(l,dC(l,91,-.01),[790548,2106924,921620,1316890],2);let u=a(1240,910,.412,57,.008);n.strip(u,dC(u,53,-.007),[5396059,3554627,2238767,1448737,329738],2);let d=[[1268,918,.402],[1250,950,.4],[1286,950,.403]];for(let e=0;e<3;e++){let t=cC(d[e],d[(e+1)%3]);n.strip(t,lC(t,()=>[1268,939,.4],.29),[0xed532d,0xff6746,0xc6291b],2)}let f=o9();mC(t,[[1034,1006,.407],[1491,1003,.463],[1039,1141,.391],[1505,1136,.443]],new Eh({map:f,emissiveMap:f,emissive:9605778,specular:1909801,shininess:24,side:2}));let p=s9();for(let i of[0,1]){let a=i?1443:1090,o=i?1063:1067,s=i?.429:.372,c=(t,n)=>r=>[a+Math.cos(2*e*r)*t,o+Math.sin(2*e*r)*t,s+n];n.strip(c(50,.009),c(45,-.005),[329996,1251611,2369837],64),n.strip(c(46,.004),c(42,-.018),r,64),n.strip(c(42,-.018),c(36,-.02),[0xa3a6ae,4540491,1316377],64);for(let e=0;e<72;e++){let t=c(45,.001),r=c(42,-.018);n.strip(cC(t(e/72),t((e+.45)/72)),cC(r(e/72),r((e+.45)/72)),[2961717,5133915],1)}let l=new Eh({map:p,emissiveMap:p,emissive:7237230,side:2}),u=new tf(new ep(36*s/800,64),l);u.position.set(...sC(a,o,s-.021)),u.rotation.z=.24,t.add(u)}for(let e of[0,1]){let t=e?1:-1,i=uC([e?1502:1005,869,e?.538:.455],[e?1508:995,1142,e?.451:.386],[e?1555:998,1210,e?.408:.324],[e?1762:1075,1730,e?.318:.221]),a=e=>{let[n,r,a]=i(e);return[n+t*20,r,a-.008]},o=e=>{let[n,r,i]=a(e);return[n+t*72,r,i+.006]},s=lC(a,o,.41);n.strip(i,a,r,30),n.strip(a,o,[1053977,2501941,3159870,1712165,1053978],30),n.stitch(s,69),n.strip(o,e=>{let[n,r,i]=o(e);return[n+t*222,r+69,i+.084]},[921620,527119],20)}n.strip(c,a(1030,1325,.343,594,.066),[461325,197895,1053981,3160388],9),n.strip(a(1030,1323,.346,594,.064),a(1075,1734,.229,690,.105),i,10);let m=c9();mC(t,[[1109,1343,.326],[1200,1341,.336],[1153,1545,.274],[1250,1540,.286]],new Eh({map:m,emissive:7500402,emissiveMap:m,side:2}));let h=t=>[1379+142*Math.cos(2*e*t),1452+99*Math.sin(2*e*t),.309-.023*Math.sin(2*e*t)],g=t=>[1380+121*Math.cos(2*e*t),1452+89*Math.sin(2*e*t),.302-.023*Math.sin(2*e*t)],_=t=>[1357+42*Math.cos(2*e*t),1392+28*Math.sin(2*e*t),.243];n.strip(h,g,r,54),n.strip(g,_,i,48),n.strip(_,dC(_,-118,-.022),[856340,1580322,3290939],48);let v=uC([1241,1273,.217],[1236,1209,.216],[1355,1203,.239],[1466,1243,.259]),y=uC([1241,1273,.217],[1240,1333,.218],[1445,1365,.216],[1466,1243,.259]);n.strip(v,y,[7700101,4212042,3159095,1646114,592653],36),n.strip(y,dC(y,15,-.006),r,36),n.stitch(lC(v,y,.72),22);let b=new tf(new fh(.0066,.0045),new gd({color:5894570}));t.add(b);let x={P:[1171,1359.5,.32,0xff7d6e],R:[1182,1410,.306,0xffb652],N:[1193,1460.5,.292,0xdfe8f2],D:[1204,1511,.278,5696161]};return e=>{let[t,n,r,i]=x[e];b.position.set(...sC(t,n,r)),b.material.color.set(i)}}function yC(e,t,n,r){let i=new pC,a=uC([219,566,.845],[540,532,1.067],[1510,526,1.074],[2050,579,.92]),o=uC([268,644,.61],[540,636,.652],[1500,563,.74],[2160,627,.64]);i.ribbon(a,o,[[0,1383458],[.038,2106151],[.085,592910],[.11,4277836],[.18,2304046],[.38,4804697],[.67,5593953],[.9,5331039],[1,4014665]],58);let s=dC(o,82,-.06);i.ribbon(o,s,[[0,4014665],[.055,4672593],[.15,3817284],[.29,2698803],[.8,2106153],[1,1185305]],38),i.stitch(dC(o,19,-.026),207),i.strip(s,dC(s,276,-.091),[724240,1317148,527118]),i.strip(dC(s,274,-.09),dC(s,792,-.128),[1382940,790032]),i.strip(dC(s,3,-.002),dC(s,25,-.009),[1909030,9738394,6448488,6120039,3619906,1316372]),i.strip(dC(s,29,-.012),dC(s,33,-.014),[2377809,5669514,1057583]);let c=lC(a,o,.245);i.strip(c,dC(c,6,-.012),[1909545,922134,3160129],64);for(let e=0;e<132;e++){let t=cC(c(e/132),c((e+.19)/132));i.strip(dC(t,-.1,-.013),dC(t,5.7,-.018),[4738645,1053203],1)}i.panel([222,604,.652],[389,583,.654],[266,1125,.286],[470,1125,.33],1580065,987926);let l=uC([191,611,.598],[202,576,.627],[293,581,.642],[462,582,.671]),u=uC([188,708,.451],[191,711,.45],[309,697,.493],[425,701,.545]);i.strip(l,u,[3554370,4738900,3488319,2435374,1382428],28),i.strip(u,cC([156,1050,.329],[393,1061,.414]),[1382428,2172975,1316893,856083]),i.strip(dC(u,70,-.049),dC(u,81,-.058),[856085,7565168,3817283,1053718],18);for(let e=0;e<4;e++){let t=202+39*e;i.panel([t,844,.376],[t+36,842,.379],[t-1,898,.362],[t+35,898,.364],773,1317149,1053976,461065),i.panel([t+2,847,.374],[t+34,845,.374],[t,882,.359],[t+33,882,.359],4475472,2238254,1119771),i.panel([t+12,855,.363],[t+22,855,.363],[t+12,858,.363],[t+22,858,.363],0xb2bac9,9871271)}gC(i,227,647,161,112,.443,-16),gC(i,1513,694,268,86,.595,22),_C(i,uC([-179,-206,.283],[9,128,.417],[172,425,.629],[192,619,.675]),uC([-94,-205,.288],[100,114,.455],[238,517,.758],[335,572,.81])),_C(i,uC([2008,-80,.36],[1995,110,.46],[1884,410,.726],[1792,584,.738]),uC([1882,-80,.453],[1901,127,.539],[1808,424,.751],[1696,562,.841]));let d=new pC,f=uC([-260,61,.34],[320,-90,.412],[1487,-68,.514],[2233,54,.438]);d.strip(dC(f,-70),f,[526861,1118999,527119]),d.strip(dC(f,-575),dC(f,-69),[2830388,1119257]),d.strip(dC(f,-7,-.008),dC(f,3,-.008),[4672076,1382427,329223]),d.build(r);let p=uC([309,677,.656],[385,537,.736],[486,557,.8],[659,557,.818]),m=uC([659,557,.818],[880,557,.782],[941,579,.75],[1012,681,.632]),h=uC([330,699,.54],[387,573,.573],[478,587,.595],[659,586,.611]),g=uC([659,586,.611],[874,586,.59],[925,600,.57],[997,714,.554]);for(let[e,t]of[[p,h],[m,g]])i.ribbon(e,t,[[0,4278608],[.36,5331041],[.73,3883336],[1,2566958]]),i.stitch(lC(e,t,.73),51),i.strip(t,dC(t,22,-.007),[2566958,3422268,921876,263687]),i.strip(dC(t,22,-.007),dC(t,89,.012),[263431,527633,1053464]);i.panel([339,680,.569],[974,674,.57],[253,1110,.328],[997,1150,.37],1054235,592655);let _=uC([149,1018,.337],[222,1111,.331],[770,1097,.379],[977,1070,.353]);i.strip(cC([185,915,.37],[977,920,.392]),_,[1382942,1514528,790548,329224]),i.strip(_,dC(_,179,.064),[329481,724755,1053464]),i.strip(dC(_,178,.063),dC(_,796,-.169),[1053464,1382684,790291]);for(let e of[517,807]){let t=e<700?153:75,n=e<700?87:170,r=cC([e,1254,.39],[e+t,1254,.387]);i.strip(r,dC(r,n,-.037),[1646114,2501164,856083],4);for(let e=0;e<5;e++){let t=dC(r,5+e*.18*n,-.006-e*.0068);i.strip(t,dC(t,8,-.003),[1580321,526603],2)}}i.panel([350,669,.552],[974,664,.557],[308,941,.392],[999,946,.456],856598,1514270,461325),mC(e,[[434,636,.427],[882,636,.427],[431,818,.416],[885,818,.416]],new gd({map:t,side:2}));let v=cC([1032,618,.527],[1478,624,.63]),y=cC([1019,880,.463],[1498,876,.572]);i.strip(v,y,[5593953,9936543,3159864,1514013,6712433],3),i.strip(cC([1035,621,.523],[1476,627,.627]),cC([1022,876,.46],[1494,873,.569]),[1119513,132358,527374],2),mC(e,[[1052,638,.515],[1458,644,.605],[1039,854,.456],[1471,853,.551]],n);let b=vC(e,i);return hC(i,uC([218,620,.514],[276,614,.591],[302,596,.631],[361,596,.66]),uC([222,633,.508],[278,626,.58],[313,607,.62],[362,606,.651]),[2304043,724494,2369835],10),i.build(e),b}var bC=class{target;camera;view;group=new tl;alert={value:0};constructor(e,t,n){this.view=t,e.add(this.group);let r=t===`rear`;this.target=new ws(r?556:320,r?160:196,{depthBuffer:!0,generateMipmaps:!1}),this.camera=new g_(r?16.8:34.7,r?3.62:1.67,.32,430),r||this.camera.layers.enable(1),mC(this.group,n,new Ch({uniforms:{mirror:{value:this.target.texture},center:{value:+!!r},warning:this.alert,edge:{value:t===`left`?1:-1}},side:2,transparent:!0,depthWrite:!0,vertexShader:`varying vec2 v;
        void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
        varying vec2 v;
        uniform sampler2D mirror;
        uniform float center;
        uniform float warning;
        uniform float edge;
        float roundBox(vec2 p,vec2 b,float r){
          vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;
        }
        void main(){
          vec2 p=v;
          float a=mix(1.66,3.60,center);
          vec2 q=(p-.5)*vec2(a,1.);
          float d=roundBox(q,vec2(a*.497,.495),mix(.215,.129,center));
          if(d>0.) discard;
          vec3 col=vec3(.007,.010,.014);
          if(d<-.028)col=vec3(.018,.023,.03);
          if(d<-.049)col=vec3(.002,.003,.005);
          if(d<-.073){
            vec2 uv=p;
            uv=(uv-.5)*vec2(1.04,1.16)+.5;
            col=texture2D(mirror,uv).rgb*vec3(.74,.86,.95)+vec3(.009,.015,.021);
            col*=1.-.29*dot(uv-.5,uv-.5);
            col+=.048*smoothstep(.68,.95,uv.y);
            col*=.84+.16*(1.-smoothstep(-.118,-.079,d));
            col+=vec3(.036,.046,.05)*smoothstep(.63,1.,uv.y)*smoothstep(.45,.88,uv.x);
            if(center<.5){
              vec2 w=vec2((p.x-.5)*edge*a-.58,p.y-.70);
              float triangle=max(-w.y-.082,abs(w.x)*1.49+w.y-.085);
              float line=1.-smoothstep(.009,.021,abs(triangle));
              float bang=1.-smoothstep(.011,.018,length(vec2(w.x,max(0.,abs(w.y+.003)-.022))));
              bang+=1.-smoothstep(.009,.018,length(w+vec2(0.,.055)));
              vec3 amber=vec3(1.,.42,.022);
              col=mix(col,amber,clamp(max(line,bang)*warning,0.,1.));
              col+=amber*.24*warning*exp(-dot(w,w)*92.);
            }
          }else if(p.y>.9) col+=vec3(.076)*smoothstep(.90,1.,p.y);
          gl_FragColor=vec4(col,1.);
          #include <colorspace_fragment>
        }`}),!0)}pose(t){let n=this.view===`rear`,r=this.view===`left`?-1:1,i=l(t,n?-.18:r*1.025,n?-1.96:1.08);this.camera.position.set(i.x,n?1.28:1.075,i.z),this.camera.rotation.order=`YXZ`,this.camera.rotation.y=-t.yaw+e+(n?0:r*.305),this.camera.rotation.x=n?-.031:-.132}};function xC(e){let t=new pC;t.panel([90,564,.77],[195,498,.788],[129,642,.66],[218,615,.673],1053207,2237738),t.panel([1820,522,.797],[1990,561,.812],[1814,601,.744],[2022,608,.793],1514530,1251100),t.build(e);let n=new bC(e,`rear`,[[747,4,.681],[1138,12,.693],[752,128,.673],[1135,123,.686]]),r=new bC(e,`left`,[[-89,447,.713],[164,456,.799],[-57,587,.712],[155,575,.786]]),i=new bC(e,`right`,[[1910,428,.858],[2464,434,.696],[1919,562,.854],[2448,602,.698]]),a=new pC,o=uC([871,-418,.737],[876,-80,.727],[872,-20,.727],[922,-13,.718]);a.strip(o,e=>{let[t,n,r]=o(e);return[1878-t,n,r]},[461583,2566960,1645856,724755,1119256],38),a.panel([917,-34,.714],[963,-34,.714],[917,25,.694],[963,25,.694],2040875,856084,1316892),a.build(n.group);let s=_3(182,28);return x3(s,0,0,180,27,12,y3(s,0,0,0,28,`#23282c`,`#11171a`,`#040708`)),Y(s,`AUTO`,89,15,12,`#b0bfc0`,600),x3(s,130,11,9,5,2,`#5ee791`),mC(n.group,[[907,117,.665],[976,117,.665],[908,129,.665],[975,129,.665]],new gd({map:v3(s),transparent:!0,side:2})),[n,r,i]}var SC=class{target=new ws(640,342,{depthBuffer:!0,generateMipmaps:!1});camera=new g_(68,640/342,.075,465);guides=_3(640,342);overlay=v3(this.guides);reverse={value:!1};material;constructor(e){this.overlay.generateMipmaps=!1,this.overlay.minFilter=dr,this.material=new Ch({side:2,uniforms:{nav:{value:e},feed:{value:this.target.texture},lines:{value:this.overlay},reverse:this.reverse},vertexShader:`varying vec2 v;
        void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;
        uniform sampler2D nav;
        uniform sampler2D feed;
        uniform sampler2D lines;
        uniform bool reverse;
        void main(){
          vec3 color;
          if(reverse){
            vec3 picture=texture2D(feed,vec2(1.-v.x,v.y)).rgb;
            vec4 overlay=texture2D(lines,v);
            color=mix(picture,overlay.rgb,overlay.a);
          }else color=texture2D(nav,v).rgb;
          vec2 p=v-.5;
          color*=1.-.26*dot(p,p);
          color+=vec3(.008,.011,.015)*smoothstep(.12,.87,v.y-.38*v.x);
          gl_FragColor=vec4(color,1.);
          #include <colorspace_fragment>
        }`})}},CC=class{scene=new ul;root=new tl;ceiling=new tl;camera=new g_(58,1.78,.016,8);steering;cluster=new _S;nav=new tC;center=new SC(this.nav.tex);mirrors;fill=new i_(0xe0edf8,9607587,1.27);key=new x_(0xfff3e3,1.53);panning=0;horizon=-.1333;mapBox=``;mirrorBox=``;setGear;shells=[];constructor(e){this.scene.environment=e.env,this.scene.environmentIntensity=.72,this.scene.add(this.root,this.ceiling),this.scene.add(this.fill,this.key),this.key.position.set(-.69,1.53,.56),this.setGear=yC(this.root,this.cluster.tex,this.center.material,this.ceiling),wC(this.root),this.steering=new oC(this.root),this.steering.mount.position.multiplyScalar(.665),this.steering.mount.scale.multiplyScalar(.665),this.steering.mount.position.y-=.01,this.mirrors=xC(this.root),this.scene.traverse(e=>{e instanceof tf&&e.material instanceof Ch&&e.material.uniforms.ambientTint&&this.shells.push(e.material)})}resize(t,r,i=`normal`,a=!1){let o=a&&innerWidth/innerHeight<=.9&&innerWidth<=690,s=t/r,c=o||s<.88,l=!o&&a&&s>=1.04,u=i===`near`?.923:i===`wide`?1.105:1,d=(c?1.09:l?n(s/1.61,1.25,1.56):n(s/1.676,1.075,1.45))*u,f=2*n(t*.074,52,86)+n(t*.029,21,39),p=c?.027:l?Math.min(.01,.5-f/t-.419375/d):.036,m=o?n(.681-.228*s,.367,.52):c?.525:n(.827-.418*s/1.778/d,.365,.568);this.camera.aspect=s,this.camera.fov=360/e*Math.atan(d/s),this.camera.updateProjectionMatrix(),this.camera.projectionMatrix.elements[8]=-2*p,this.camera.projectionMatrix.elements[9]=2*m-1,this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert();let h=e=>e/1600/d*t,g=t*(.5+p)+h(250),_=m*r+h(252);this.mapBox=`left:`+g+`px;top:`+_+`px;width:`+h(403)+`px;height:`+h(210)+`px`,this.horizon=n(-.1333-(1.778-s)*.03,-.197,-.096);let v=o?Math.min(58/r,.165):c?Math.min(.175,156/r):s<1.04?.105:.014,y=(m-v)*1600*d/s,b=(y-390)*.681/800;this.ceiling.position.y=n((y-426+54*d)*568e-6,-.064,.65);let x=this.mirrors[0].group,S=c?.48:.86;x.scale.setScalar(S);let C=c?-.143:s<1.45?-.087:-.073;x.position.set(C,b,0).multiplyScalar(S);let w=t*(.5+p)+h(-53+C*800/.681);this.mirrorBox=`left:`+w+`px;top:calc(var(--cap, 0px) + `+v*r+`px);width:`+h(391)+`px;height:`+Math.max(28,h(124))+`px`}update(e,t,n=!1){this.steering.update(t.car);let r=t.car,i=e.settings.sideAlert?er(t):void 0;for(let[e,t,n]of[[this.mirrors[1],i?.left,-1],[this.mirrors[2],i?.right,1]])e.alert.value=t?r.indicator===n&&!r.blinking?.35:1:0;this.cluster.update(r,t.time,t.status.road.limit,e.settings.coach?tr(t):``,e.weather===`night`),this.center.reverse.value=r.gear===`R`,this.setGear(r.gear),this.center.reverse.value||this.nav.update(e,t),this.camera.rotation.order=`YXZ`,this.camera.rotation.set(0,-this.panning,0,`YXZ`),this.camera.position.x=Math.sin(this.panning)*.088,this.camera.position.y=n?0:t.car.pitch*.21,this.root.rotation.z=n?0:-t.car.roll*.25,this.key.color.set(e.weather===`sunset`?0xffd08c:e.weather===`rain`?0xe5f0ff:0xfff4e9);let a=e.weather===`night`,o=Math.sin(r.yaw+1.25);for(let t of this.shells){t.uniforms.sideLight.value=o;let n=t.uniforms.ambientTint.value;a?n.set(.142,.186,.255):e.weather===`sunset`?n.set(.985,.701,.555):e.weather===`rain`?n.set(.606,.706,.82):n.set(1.06,1.047,1.028)}this.key.intensity=a?.47:1.75,this.fill.intensity=a?.45:1.27,this.scene.environmentIntensity=a?.18:.72}};function wC(e){let t=new pC;t.metric=!0;for(let e of[-1,1]){let n=e<0,r=n?.515:1.092,i=n?-.168:-.197,a=(t,n,a=0)=>[e*(r-a-.042*Math.max(0,-t-.15)),i+n+.013*t,t],o=(e,n,r,i,o,s,c)=>{t.panel(a(e,r,o),a(n,r,o),a(e,i,s),a(n,i,s),...c)};o(-.723,1.22,.006,-.018,-.021,.016,[2238766,396045,1382427,395016]),o(-.728,1.25,-.012,-.031,.007,.048,[2370869,4541008,4409677]),o(-.737,1.24,-.031,-.122,.048,.066,[4409677,3356476,2830388,1580579]),o(-.731,1.3,-.119,-.152,.066,.063,[1250841,658960,8752014,0xb8bdbd,4277833,1250842]),o(-.731,1.3,-.152,-.68,.063,.12,[1251357,2830389,1646371,395789]),o(-.731,1.3,-.154,-.156,.065,.066,[5348520,2975857]);for(let e=0;e<146;e++){let t=-.79+e*.0133;o(t,t+.0088,-.065,-.0662,.056,.056,[8751496,5263955])}o(-.34,.36,-.257,-.302,.085,.159,[1053719,2830646,3356731,724240]),o(-.34,.36,-.301,-.396,.159,.146,[3488318,1185048,724755]),o(-.32,-.041,-.272,-.297,.106,.156,[197895,1843751,856339]);let s=n?-.36:-.43;o(s,s+.238,-.076,-.154,.071,.078,[1974824,395273,1514013,1448480]),o(s+.018,s+.202,-.089,-.116,.075,.101,[3619906,9475476,0xcbd1d3,7568770,1646115]),o(s+.19,s+.208,-.098,-.128,.094,.105,[3225663,0xaeb4b6,6121323]),o(s+.016,s+.043,-.109,-.116,.102,.103,[7214349,0xca3424]);for(let e=0;e<(n?4:1);e++){let t=-.279+e*.055;o(t,t+.044,-.264,-.284,.113,.153,[4277834,1382685,1119256]),o(t+.012,t+.032,-.269,-.271,.13,.137,[0xe0e8ed,9607321])}let c=n?.328:.443,l=n?.285:.334,u=n?[-.347,.209,-.284]:[.545,.207,-.361],d=uC(u,[e*(r-.065),l,-.175],[e*(r-.044),l+.055,c],[e*(r-.055),l+.018,1.18]),f=t=>{let[n,r,i]=d(t);return[n-e*.027,r+.034,i]};t.strip(d,f,[527634,1843495,724498,3423043,5791073],28);let p=t=>[e*(.026+.184*(1-t)),.517,-.172+t*1.46];t.strip(f,p,[5791073,3159870,1514273,724496],18);let m=n?cC([-.326,.205,-.29],[-.19,.71,-.308]):cC([.556,.212,-.39],[.466,.74,-.37]);t.strip(cC(u,p(0)),m,[1777959,3619904,1316636],6);let h=cC(a(c-.128,-.052,.054),[e*(r-.042),l+.05,c]),g=cC(a(c+.049,-.052,.044),[e*(r-.055),l+.073,c+.126]);t.strip(h,g,[592652,2106667,6383470,6712434,5528416,2239024,527116],16)}t.panel([-.64,-.49,-.57],[1.18,-.49,-.57],[-.61,-.84,.72],[1.18,-.84,.72],1185050,658704,1777187),t.build(e)}var TC=`
  uniform sampler2D frame;
  uniform sampler2D depth;
  uniform float elapsed;
  uniform float dusk;
  uniform vec3 sunDisc;
  uniform float night;
  uniform sampler2D halo;
  uniform float rain;
  uniform float inside;
  uniform float wipe;
  uniform float wipedAt;
  uniform float returning;
  uniform vec4 cabin;
  uniform float quality;
  uniform float mirrored;
  uniform float look;
  uniform vec2 pixel;
  uniform vec2 clipRange;
  varying vec2 tex;
  float hash(vec2 p){
    vec3 p3=fract(vec3(p.xyx)*.1031);
    p3+=dot(p3,p3.yzx+33.33);
    return fract((p3.x+p3.y)*p3.z);
  }
  float linearDepth(vec2 uv) {
    float d=texture2D(depth,uv).x;
    float n=clipRange.x,f=clipRange.y;
    return n*f/(f-d*(f-n));
  }
  float contact(vec2 uv,float d){
    float occlusion=0.;
    float angle=hash(floor(uv/pixel)*.329)*6.28318;
    float radius=clamp(.29/d,.002,.052);
    vec2 off=vec2(pixel.x/pixel.y,1.);
    float threshold=max(.002,d*.0025);
    for(int i=0;i<8;i++){
      angle+=2.39996;
      vec2 delta=vec2(cos(angle),sin(angle))*off*radius*(.13+.1*float(i));
      float a=linearDepth(uv+delta);
      float b=linearDepth(uv-delta);
      float slope=abs(a-b)*.45;
      float dx=d-min(a,b)-slope;
      float occ=smoothstep(threshold,threshold+.055,dx);
      occlusion+=occ*(1.-smoothstep(.18,1.9,abs(d-min(a,b))));
    }
    return 1.-min(.31,occlusion*.046);
  }
  vec3 beads(vec2 p,float t,float n){
    vec2 g=p*n;
    vec2 idx=floor(g);
    float seed=hash(idx);
    float fill=hash(idx+8.);
    vec2 q=fract(g)-.5;
    q+=.49*(vec2(seed,fill)-.5);
    float age=fract(t*(.08+.08*fill)+seed*9.);
    q.y+=age*age*.294;
    q.x+=sin(t*.7+fill*14.)*.016;
    float w=.039+.101*fill;
    q.y*=.63;
    float r=length(q)/w;
    float mask=(1.-smoothstep(.66,1.,r))*step(.47,seed)*smoothstep(.0,.14,age);
    float rim=smoothstep(.27,.86,r)*mask;
    float glint=smoothstep(.015,.059,dot(q,vec2(-.42,.76)))*rim;
    return vec3(mask*q*(.184+.09*rim),glint+.18*rim);
  }
  void main(){
    vec2 uv=mirrored>.5?vec2(1.-tex.x,tex.y):tex;
    float d=linearDepth(uv);
    vec2 p=(uv-.5)*vec2(pixel.y/pixel.x,1.);
    vec3 drop=vec3(0.);
    float blade=0.;
    float steel=0.;
    float swept=0.;
    float streaks=0.;
    float track=0.;
    float mist=0.;
    if(rain>.1){
      float t=elapsed;
      // Trace a ray from the seat onto the sloping windshield. The
      // glass and its two linkages stay fixed to the cabin as we turn.
      vec2 eye=(2.*uv-1.+cabin.zw)*cabin.xy;
      float co=cos(look),si=sin(look);
      float plane=co-si*eye.x+.375*eye.y;
      vec2 glass=vec2(co*eye.x+si,eye.y)/max(.22,plane);
      glass.x+=.105*si;
      float front=smoothstep(.33,.59,plane)*(1.-smoothstep(.86,1.08,abs(glass.x-.175)));
      vec2 drops=mix(p+vec2(si*.92,0.),glass*.762,front);
      float aa=clamp(.65*length(fwidth(glass)),.00085,.0045);
      for(int i=0;i<2;i++){
        vec2 ray=glass-vec2(float(i)*.78-.465,-.43);
        float radius=length(ray);
        float angle=atan(ray.y,ray.x);
        float a=.112+2.03*wipe;
        float limit=.803-float(i)*.062;
        float trace=smoothstep(.159,.21,radius)*(1.-smoothstep(limit-.02,limit+.005,radius));
        track+=front*trace*(1.-smoothstep(.001,.018,abs(radius-limit+.022)))*smoothstep(.27,.5,angle)*(1.-smoothstep(1.73,2.18,angle));
        float path=front*trace*smoothstep(.107,.122,angle)*(1.-smoothstep(2.126,2.16,angle));
        // A sweep clears water only after the rubber has crossed that
        // part of the windshield. Deposits build up behind it on return.
        float q=clamp((angle-.112)/2.03,0.,1.);
        float passed=1.-smoothstep(-.012,.012,angle-a);
        float residue=clamp(wipedAt*.26,0.,1.);
        float since=mix(mix(residue,.125*abs(q-wipe),passed),
                        mix(.11*abs(q-wipe),.18*(1.-q)+.07*(1.-wipe),passed),returning);
        swept=max(swept,path*(1.-since));
        vec2 axis=vec2(cos(a),sin(a));
        float along=dot(ray,axis);
        float side=dot(ray,vec2(-axis.y,axis.x));
        float joint=limit*.57;
        float centre=clamp(1.-abs(along-joint)*2.83,0.,1.);
        float halfBlade=.0046+.0065*centre;
        float rubber=(1.-smoothstep(halfBlade-aa,halfBlade+aa,abs(side)))*smoothstep(.154,.162,along)*(1.-smoothstep(limit-.003,limit+.001,along));
        float armOffset=-.056*smoothstep(.0,.128,along)*(1.-smoothstep(joint-.23,joint,along));
        float gap=side-armOffset;
        float arm=(1.-smoothstep(.007-aa,.007+aa,abs(gap)))*step(0.,along)*step(along,joint);
        float hinge=(1.-smoothstep(.012,.014+aa,abs(side+.003)))*step(abs(along-joint),.033);
        float rim=1.-smoothstep(.0005,.0018+aa,abs(side-halfBlade+.0026));
        steel=max(steel,front*max(arm*.059*(1.-smoothstep(.001,.004+aa,abs(gap-.0045))),rubber*rim*.11));
        blade=max(blade,front*max(hinge,max(arm,rubber)));
      }
      vec2 q=p*vec2(47.,5.3);
      q.x+=q.y*.42;
      q.y+=t*9.;
      vec2 cell=floor(q);
      streaks=step(.74,hash(cell))*smoothstep(.427,.48,fract(q.x))*(1.-smoothstep(.48,.505,fract(q.x)))*smoothstep(.11,.33,fract(q.y))*(1.-smoothstep(.33,.61,fract(q.y)));
      drop=beads(drops,t,18.)+.73*beads(drops+.012,t,35.)+.38*beads(drops+.017,t,64.);
      float clean=clamp(1.-wipedAt*.26,0.,1.);
      float water=inside*(1.-swept*.958);
      track*=clean*inside;
      drop*=water;
      mist=water*.229+track*.067;
      uv=clamp(uv+drop.xy,.001,.999);
    }
    vec3 col=texture2D(frame,uv).rgb;
    if(quality>.5 && d<90.){
      // Contrast-adaptive sharpening after the MSAA resolve: strongest on
      // soft detail, backing off at hard edges, and clamped so it never rings.
      vec3 n=texture2D(frame,uv+pixel*vec2(0,1)).rgb,s=texture2D(frame,uv-pixel*vec2(0,1)).rgb;
      vec3 e=texture2D(frame,uv+pixel*vec2(1,0)).rgb,w=texture2D(frame,uv-pixel*vec2(1,0)).rgb;
      vec3 low=min(col,min(min(n,s),min(e,w))),high=max(col,max(max(n,s),max(e,w)));
      vec3 amount=-.1*sqrt(clamp(min(low,1.-high)/max(high,vec3(1e-4)),0.,1.));
      vec3 sharp=(col+(n+s+e+w)*amount)/(1.+4.*amount);
      col=max(vec3(0.),col+clamp(sharp-col,-.11*col,.16*col)*.88);
      col*=contact(uv,d);
    }
    float l=dot(col,vec3(.2126,.7152,.0722));
    col=mix(col,vec3(l),.039);
    col*=mix(vec3(.945,.995,1.052),vec3(1.045,1.026,.969),smoothstep(.04,.51,l));
    col=pow(max(col,0.),vec3(1.043))*1.085;
    if(night>.0||rain>.0) {
      vec3 glow=texture2D(halo,uv).rgb*.26;
      vec2 r=pixel*vec2(4.3,6.2);
      glow+=(texture2D(halo,uv+vec2(r.x,0.)).rgb+texture2D(halo,uv-vec2(r.x,0.)).rgb)*.15;
      glow+=(texture2D(halo,uv+vec2(0.,r.y)).rgb+texture2D(halo,uv-vec2(0.,r.y)).rgb)*.16;
      glow+=(texture2D(halo,uv+vec2(0.,r.y*2.)).rgb+texture2D(halo,uv-vec2(0.,r.y*2.)).rgb)*.06;
      col+=glow*(night*.258+rain*.115);
    }
    // Very faint interior reflections in the windshield.
    col+=inside*vec3(.018,.024,.029)*exp(-abs(tex.y-.386-.013*cos(tex.x*4.))*42.);
    if(dusk>.0&&sunDisc.z>0.) {
      vec2 centre=sunDisc.xy;
      vec2 delta=(uv-centre)*vec2(pixel.y/pixel.x,1.);
      float radius=length(delta);
      float visibility=0.;
      for(int i=0;i<7;i++){
        float a=float(i)*2.3999;
        vec2 sampleUV=centre+vec2(cos(a),sin(a))*.007;
        visibility+=smoothstep(152.,280.,linearDepth(sampleUV))/7.;
      }
      float scatter=exp(-radius*5.2)*.32+exp(-radius*22.)*.56;
      col+=sunDisc.z*vec3(1.,.57,.22)*scatter*(.032+.968*visibility);
    }
    if(rain>.0){
      col+=.133*streaks;
      col=mix(col,vec3(.33,.402,.469),mist);
      col+=drop.z*.193+drop.y*3.55;
      col=mix(col,vec3(.009,.011,.014)+steel,blade*inside);
    }
    col*=1.-.17*dot(tex-.5,tex-.5);
    // Keep diffuse white markings below the peak of lamps and sunlight.
    vec3 shoulder=max(vec3(0.),col-.69);
    col=min(col,vec3(.69))+shoulder/(1.+shoulder*1.38);
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
  }`,EC=class{target;halo=new ws(1,1,{depthBuffer:!1,generateMipmaps:!1});collect;quad;mat;scene=new ul;camera=new y_(-1,1,1,-1,0,2);constructor(){this.target=new ws(1,1,{depthBuffer:!0,depthTexture:new Cf(1,1,yr),minFilter:dr,magFilter:dr,generateMipmaps:!1});let e=`varying vec2 tex; void main(){tex=uv;gl_Position=vec4(position.xy,0.,1.);}`;this.collect=new Ch({vertexShader:e,depthTest:!1,depthWrite:!1,uniforms:{frame:{value:this.target.texture},stepSize:{value:new G}},fragmentShader:`varying vec2 tex;
        uniform sampler2D frame;
        uniform vec2 stepSize;
        vec3 bright(vec2 at) {
          vec3 c=texture2D(frame,at).rgb;
          return c*smoothstep(.425,.94,max(max(c.r,c.g),c.b));
        }
        void main(){
          vec2 r=stepSize;
          vec3 c=bright(tex)*.23;
          c+=(bright(tex+r)+bright(tex-r)+bright(tex+vec2(-r.x,r.y))+bright(tex+vec2(r.x,-r.y)))*.12;
          c+=(bright(tex+vec2(r.x*2.,0.))+bright(tex-vec2(r.x*2.,0.)))*.145;
          gl_FragColor=vec4(c,1.);
        }`}),this.mat=new Ch({vertexShader:e,fragmentShader:TC,depthTest:!1,depthWrite:!1,uniforms:{frame:{value:this.target.texture},depth:{value:this.target.depthTexture},pixel:{value:new G},clipRange:{value:new G(.075,465)},mirrored:{value:0},elapsed:{value:0},quality:{value:1},dusk:{value:0},cabin:{value:new Ss(1,1,0,0)},sunDisc:{value:new K},night:{value:0},halo:{value:this.halo.texture},rain:{value:0},inside:{value:1},wipe:{value:0},returning:{value:0},wipedAt:{value:1},look:{value:0}}}),this.quad=new tf(new fh(2,2),this.mat),this.scene.add(this.quad)}resize(e,t,n){let r=n?4:0;this.target.samples!==r&&(this.target.dispose(),this.target.samples=r),this.target.setSize(e,t),this.halo.setSize(Math.max(1,Math.round(e/5)),Math.max(1,Math.round(t/5))),this.collect.uniforms.stepSize.value.set(3.15/e,2.35/t),this.mat.uniforms.pixel.value.set(1/e,1/t),this.mat.uniforms.quality.value=+!!n}setSeat(e){let t=e.projectionMatrix.elements;this.mat.uniforms.cabin.value.set(1/t[0],1/t[5],t[8],t[9])}setSun(e,t){let n=this.mat.uniforms.sunDisc.value;n.copy(t).add(e.position).project(e);let r=1-Math.max(Math.abs(n.x),Math.abs(n.y));n.set(.5+.5*n.x,.5+.5*n.y,n.z>1?0:Math.min(1,Math.max(0,r*7)))}render(e,t,n,r,i=!1){let a=this.mat.uniforms;a.elapsed.value=n.glassTime,a.mirrored.value=+!!i,a.rain.value=+(t===`rain`),a.dusk.value=+(t===`sunset`),a.night.value=+(t===`night`),(a.night.value||a.rain.value)&&(this.quad.material=this.collect,e.setRenderTarget(this.halo),e.clear(),e.render(this.scene,this.camera),this.quad.material=this.mat),a.look.value=r,a.inside.value=Math.abs(r)>2.1?0:1,a.wipe.value=n.wipe,a.returning.value=+(n.wiperPhase>.5),a.wipedAt.value=n.glassTime-n.lastSweep,e.setRenderTarget(null),e.clear(),e.render(this.scene,this.camera)}},ew=[[-.6,0],[0,.35],[.8,1.25],[1.7,2.15],[2.6,2.85],[3.6,3.2],[4.7,3.05],[6.2,2.55],[8.5,2],[12,1.6],[18,1.35],[30,1.2],[1400,1.2]],tw=1600,nw=9;function rw(e){let t=[],n=[],r=[],i=0;e.forEach(([r,a],o)=>{o&&(i+=Math.hypot(r-e[o-1][0],a-e[o-1][1])),t.push(-800,a,r,tw/2,a,r),n.push(0,i/nw,tw/nw,i/nw)});for(let t=0;t<e.length-1;t++){let e=t*2;r.push(e,e+2,e+1,e+1,e+2,e+3)}let a=new id;return a.setAttribute(`position`,new yu(t,3)),a.setAttribute(`uv`,new yu(n,2)),a.setIndex(r),a.computeVertexNormals(),a}function iw(e,t,n){let r=document.createElement(`canvas`);r.width=r.height=256;let i=r.getContext(`2d`),a=7,o=()=>(a=a*16807%0x7fffffff)/0x7fffffff;i.fillStyle=e,i.fillRect(0,0,256,256);let s=e=>{let t=o()*256,n=o()*256;for(let r of[-256,0,256])for(let i of[-256,0,256])e(t+r,n+i)};for(let e=0;e<t;e++){let e=6+o()*26,t=o()<.5?`38,52,46`:`92,96,78`,n=.1+o()*.22;s((r,a)=>{i.fillStyle=`rgba(`+t+`,`+n+`)`,i.beginPath(),i.ellipse(r,a,e*1.8,e*.7,0,0,Math.PI*2),i.fill()})}for(let e=0;e<n;e++){let e=18+o()*70,t=(o()-.5)*14,n=.18+o()*.5,r=.8+o()*2.6;s((a,o)=>{i.strokeStyle=`rgba(236,242,240,`+n+`)`,i.lineWidth=r,i.beginPath(),i.moveTo(a,o),i.quadraticCurveTo(a+e/2,o+t,a+e,o+t*.4),i.stroke()})}let c=new Sf(r);return c.wrapS=c.wrapT=ar,c.colorSpace=eo,c.anisotropy=4,c}var aw=class{group=new tl;water;crest;foot;built=!1;scene;constructor(e){this.scene=e}build(){this.built=!0,this.water=new tf(rw(ew),new Th({map:iw(`#3b4d47`,420,150),roughness:.24,metalness:.06,envMapIntensity:.75}));let e=iw(`#c9d3d0`,160,260);this.crest=new tf(rw([[1.5,2.05],[2.6,2.92],[3.6,3.27],[4.8,3.11],[6.1,2.66]]),new gd({map:e,transparent:!0,opacity:.86,depthWrite:!1})),this.foot=new tf(rw([[-1.6,.04],[-.9,.22],[-.3,.5],[.2,.75]]),new gd({map:e,transparent:!0,opacity:.7,depthWrite:!1})),this.crest.renderOrder=this.foot.renderOrder=2,this.group.add(this.water,this.crest,this.foot),this.scene.add(this.group)}update(e,t){if(e===void 0){this.group.visible=!1;return}this.built||this.build(),this.group.visible=!0;let n=Math.sin(t*1.7);this.group.position.set(150,.04*n,e),this.group.scale.y=1+.06*n,this.water.material.map.offset.set(Math.sin(t*.4)*.08,-t*.22),this.crest.material.map.offset.set(t*.03,-t*.5),this.crest.material.opacity=.74+.14*Math.sin(t*3.3),this.foot.position.z=Math.sin(t*2.6)*.35,this.foot.material.opacity=.55+.2*Math.sin(t*4.1+1)}},ow=class{renderer;canvas;labels;scene=new ul;eye=new g_(59,1.6,.075,465);backup=new g_(69,1.6,.075,465);above=new y_(-28,28,16,-16,.1,450);glass=new EC;cabin;flood;lights;noLeft;traffic;city;env;mode=`inside`;quality=`auto`;hq=!0;zoom=1;touch=!1;seat=`normal`;reduce=matchMedia(`(prefers-reduced-motion: reduce)`);w=0;h=0;scale=1;showingRear=!1;study;lens;review;playbackHeight=0;drive;frameIndex=0;since=-100;averageDt=0;samples=0;previousMode=`inside`;timings=0;lastLooking=0;constructor(e,t){this.canvas=e,this.labels=t.getContext(`2d`),this.renderer=new f3({canvas:e,alpha:!1,antialias:!0,powerPreference:`high-performance`}),this.renderer.autoClear=!1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.shadowMap.autoUpdate=!1,this.renderer.info.autoReset=!1,this.eye.rotation.order=`YXZ`}enableStudy(e){this.study=new a9(e)}async setup(e,t){this.quality=e.settings.quality,t(18,`載入街景材質`),this.env=await hb(this.scene),t(44,`建立街廓與號誌`),this.city=new h6(this.scene,this.env),this.lights=E6(this.scene,this.env),this.noLeft=eb(this.scene,this.env),this.traffic=await i9(this.scene,this.env),this.flood=new aw(this.scene),t(65,`調整後視鏡與儀表`),this.cabin=new CC(this.env),this.resize(),this.bind(e),t(83,`準備駕駛座`),await new Promise(e=>requestAnimationFrame(()=>e())),this.render(e,e.frame,!0),t(100,`準備完成`)}resize(){this.w=this.canvas.clientWidth||innerWidth,this.h=this.canvas.clientHeight||innerHeight;let t=this.w/this.h,n=matchMedia(`(pointer:coarse)`).matches,r=this.quality===`high`||this.quality===`auto`&&!n&&this.averageDt<.036;this.hq=r;let[i,a]=this.quality===`high`?[2,5e6]:r?[1.85,34e5]:this.quality===`auto`&&n?[1.4,13e5]:[1.18,106e4];this.scale=Math.min(i,devicePixelRatio,Math.sqrt(a/(this.w*this.h))),this.renderer.setPixelRatio(this.scale),this.renderer.setSize(this.w,this.h,!1),this.glass.resize(this.canvas.width,this.canvas.height,r),this.labels.canvas.width=this.w*Math.min(2,devicePixelRatio),this.labels.canvas.height=this.h*Math.min(2,devicePixelRatio),this.cabin.resize(this.w,this.h,this.seat,this.touch),this.glass.setSeat(this.cabin.camera),this.backup.aspect=t,this.backup.fov=360/e*Math.atan(Math.min(1.72,Math.max(.635,1.28/t))),this.backup.updateProjectionMatrix(),this.eye.aspect=t;let o=this.seat===`wide`?1.115:this.seat===`near`?.89:1;this.eye.fov=360/e*Math.atan(Math.min(1.39,Math.max(.494,1.005/t))*o),this.eye.updateProjectionMatrix(),this.eye.projectionMatrix.elements[9]=this.cabin.horizon,this.eye.projectionMatrixInverse.copy(this.eye.projectionMatrix).invert(),this.frameIndex=0}setQuality(e){this.quality=e,this.samples=0,this.averageDt=0,this.timings=0,this.resize()}bind(e){this.drive=e,this.since=-1,this.frameIndex=0,this.env.setWeather(e.weather),this.noLeft.visible=e.trial?.id===`noleft`,this.city.update(e.car,!0),this.cabin.nav.lastTime=-10,this.cabin.cluster.last=``}sample(e){this.quality!==`auto`||!this.hq||e>.15||(this.samples++,this.timings+=e,this.samples>130&&(this.averageDt=this.timings/this.samples,this.samples=this.timings=0,this.averageDt>.036&&this.resize()))}labelOverlay(t,n){let r=this.labels,i=n.car,a=this.w,o=this.h;r.setTransform(r.canvas.width/a,0,0,r.canvas.height/o,0,0),r.clearRect(0,0,a,o);let c=new K,d=(e,t=.3)=>(c.set(e.x,t,e.z).project(this.above),{x:(c.x+1)*a/2,y:(1-c.y)*o/2}),f=d(i,1),p=o/(this.above.top-this.above.bottom),m=(e,t,n,i=1.48,o=-15,s=0)=>{let c=d(e,i),l=Math.max(12,Math.min(15,a/98)),u=t.length*l+17,f=c.x,m=c.y+o;if(s){let e=Math.sign(s),t=c.x+p*s,i=t+e*(u/2+10);i>=u/2+5&&i<=a-u/2-5&&(f=i,m=c.y,r.beginPath(),r.moveTo(t,m),r.lineTo(t+e*10,m),r.lineWidth=1.35,r.strokeStyle=n,r.stroke())}x3(r,f-u/2,m-l*.85,u,l*1.7,7,`rgba(8,20,31,.87)`),Y(r,t,f,m,l,n,600)};if(t.settings.coach){let a=new Set;i.indicator&&a.add(i.indicator);for(let e of n.actors){if(e.kind!==`scooter`||e.role===`parked`)continue;let{forward:t,right:n}=u(i,e);t<1.55&&t>-7.2&&Math.abs(n)<5.35&&Math.abs(n)>1.05&&a.add(Math.sign(n))}for(let e of a){r.beginPath();for(let[t,n]of[[1.12,1.15],[3.95,.8],[5.9,-5.95],[1.39,-6.7]]){let a=d(l(i,t*e,n));r.lineTo(a.x,a.y)}r.closePath(),r.fillStyle=`rgba(246,164,49,.105)`,r.fill(),r.lineWidth=1.6,r.strokeStyle=`rgba(255,187,98,.61)`,r.setLineDash([5,6]),r.stroke(),r.setLineDash([])}let o=i.dir,c=ir(n),h=Math.min(13,4+i.kmh*.24),g={x:i.x,z:i.z,yaw:i.yaw+(Math.abs(n.look)>.1?n.look:o<0?e:0)},_=d(l(g,-h*.84,h)),v=d(l(g,h*.84,h)),y=r.createLinearGradient(f.x,f.y,_.x,_.y);y.addColorStop(0,`#56e2d455`),y.addColorStop(1,`#56e2d408`),r.fillStyle=y,r.beginPath(),r.moveTo(f.x,f.y),r.lineTo(_.x,_.y),r.lineTo(v.x,v.y),r.closePath(),r.fill(),r.setLineDash([6,7]),r.lineWidth=1.6,r.strokeStyle=`#6bffe5bb`,r.beginPath(),r.moveTo(_.x,_.y),r.lineTo(f.x,f.y),r.lineTo(v.x,v.y),r.stroke();let{samples:b,contact:x}=c,S=(e,t)=>{for(let n of[`left`,`right`]){r.beginPath();for(let i=e;i<=t;i++){let e=d(b[i][n]);r.lineTo(e.x,e.y)}r.stroke()}};if(S(0,x?.index??b.length-1),r.setLineDash([]),x){let e=b[x.index],t=d(e.left),n=d(e.right);r.strokeStyle=`#ffc25d`,r.lineWidth=2.3,r.beginPath(),r.moveTo(t.x,t.y),r.lineTo(n.x,n.y),r.stroke(),r.setLineDash([3,6]),S(x.index,b.length-1),r.setLineDash([]);let i=x.obstacle;if(!i||i.actor.role===`parked`||i.actor.kind===`cone`){let t=i?i.actor.kind===`cone`?`交通錐`:`停放車輛`:`路緣`;m(x.pose,t+`約 `+e.step.toFixed(1)+` m`,`#ffcd80`,.3,-o*p*3.4)}}for(let{object:e}of c.doors){r.beginPath();for(let[t,n]of[[-1,-1],[-1,1],[1,1],[1,-1]]){let i=d(l(e,t*e.width*.5,n*e.length*.5),.8);r.lineTo(i.x,i.y)}r.closePath(),r.lineWidth=3.3,r.strokeStyle=`#ffb151`,r.stroke(),r.fillStyle=`#ffbf6cb8`,r.fill()}let C=t.trial?.id===`reverse`?I:t.trial?.isParking?t.trial.bay:void 0;if(C){r.strokeStyle=`#5dfad7`,r.fillStyle=`#43ffe527`,r.lineWidth=3,r.beginPath();for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let n=d(l(C,e*C.width/2,t*C.length/2),.06);r.lineTo(n.x,n.y)}r.closePath(),r.fill(),r.stroke()}for(let t of n.actors){if(t.role===`strolling`||t.role===`parked`||t.kind===`cone`)continue;let o=u(i,t),c=t.role===`mission`;if(s(i,t)>(c?40:t.door||n.observation&&(t.role===`event`||t.role===`pedestrian`)?24:17)||o.forward<(c?-40:t.role===`event`?-13:-8)||Math.abs(o.right)>13)continue;let l=Math.abs(o.right)>1.1&&o.forward<2&&Math.abs(o.right)<5.5,f=l&&a.has(Math.sign(o.right))||c||t.role===`event`||t.role===`pedestrian`||Math.abs(o.right)<2.8&&o.forward>=0;if(!f&&t.kind!==`scooter`)continue;let h=d(t),g=f?`#ffd07c`:`#d3e0f2`;r.strokeStyle=g,r.lineWidth=2;let _=t.kind===`person`?.78:t.kind===`scooter`?1.21:2.58;r.beginPath(),r.arc(h.x,h.y,p*_,0,e*2),r.stroke();let v=l&&t.kind!==`person`?(o.right<0?`左`:`右`)+(o.forward<-.78?`後`:`側`):``,y=Math.abs(o.right)>1.5&&Math.abs(o.forward)<9?Math.sign(o.right)*_:0;m(t,t.door?`車門開啟`:t.label??v+ut[t.kind],c&&t.siren?`#ff9d8c`:g,1.2,-p*(t.length/2+1.32),y)}}if(r.strokeStyle=`#66ffe4`,r.lineWidth=2.6,r.beginPath(),r.roundRect(f.x-p*1.14,f.y-p*2.58,2.28*p,5.16*p,p*.56),r.stroke(),this.touch&&a/o>1.08&&o<780&&(!n.observation||p<14)){let e=n.actors.some(e=>{if(e.role===`strolling`||e.role===`parked`)return!1;let t=u(i,e);return t.right<-1.15&&t.right>-7&&Math.abs(t.forward)<8})?1:-1,t=f.x+e*(p*1.28+36);r.strokeStyle=`#79e7cf`,r.lineWidth=1.4,r.beginPath(),r.moveTo(t-e*25,f.y),r.lineTo(f.x+e*p*1.14,f.y),r.stroke(),x3(r,t-29,f.y-12,58,24,6,`rgba(8,20,31,.89)`),Y(r,`你的車`,t,f.y,12,`#89ffe8`,650)}else m(i,`你的車`,`#89ffe8`,1.1,i.dir*(p*2.8+17))}parkGuides(e,t=!1){let r=e.car,i=this.cabin.center,a=t?i.guides:this.labels,o=t?640:this.w,s=t?342:this.h,c=t?i.camera:this.backup;a.setTransform(a.canvas.width/o,0,0,a.canvas.height/s,0,0),a.clearRect(0,0,o,s),a.save();let u=(e,t)=>{let n=l(_e(r,-e),r.width*.5*t,-r.length/2),i=new K(n.x,.036,n.z).project(c);return{x:(1-i.x)*o*.5,y:(1-i.y)*s*.5}};a.lineWidth=t?4:n(s/213,2.3,5),a.lineJoin=`round`,a.lineCap=`round`,a.shadowColor=`#050c1cb0`,a.shadowBlur=3;for(let[e,t,n]of[[.5,1,`#ff6865`],[1,2,`#ffe46a`],[2,4.8,`#50f6d0`]]){a.strokeStyle=n,a.beginPath();for(let n of[-1,1]){for(let r=0;r<=12;r++){let i=u(e+r*(t-e)/12,n);r?a.lineTo(i.x,i.y):a.moveTo(i.x,i.y)}let r=u(t,.72*n);a.lineTo(r.x,r.y)}a.stroke()}for(let[e,r]of[[.5,`#ff8f87`],[1,`#ffe78d`],[2,`#8cf4d6`]]){let i=u(e,-1),c=u(e,1),l=i.x>c.x?c:i,d=t?19:n(s/40,12,18),f=d*3.35,p=l.y;if(l.x<-.025*o||l.x>o-.07*o||p<d*2||p>s-d)continue;let m=l.x>f*1.17?l.x-f*.64:Math.max(f*.58,l.x+f*.72);x3(a,m-f/2,p-d*.75,f,d*1.5,d*.31,`rgba(5,13,20,.78)`),Y(a,e+` m`,m,p,d,r,650)}t&&(x3(a,0,0,o,45,0,`#0c141ecf`),Y(a,`R`,35,23,27,`#ffc662`,700),Y(a,`倒車影像　留意車後與兩側`,o/2,23,23,`#fffbf6`),i.overlay.needsUpdate=!0),a.restore()}quake(e,t){return(e.effects?.shake??0)*(t||this.reduce.matches?.3:1)}render(t,r,i=!1){this.drive!==t&&this.bind(t);let a=this.mode===`above`,o=r.car,c=this.renderer,u=!a&&Math.abs(r.look)>2,d=u?e:n(r.look,-1.48,1.48),f=Math.abs(d-this.lastLooking)>.3,p=this.previousMode!==this.mode;if(i||=this.frameIndex===0||p||r.time<this.since||!!r.observation&&r.time!==this.since||f||this.showingRear!==u,this.previousMode=this.mode,this.lastLooking=d,this.showingRear=u,c.info.reset(),!t.started&&!i&&!a&&!r.observation&&t.weather===`rain`&&!u)this.glass.render(c,t.weather,o,d),c.clearDepth(),c.render(this.cabin.scene,this.cabin.camera);else{if(this.env.weather!==t.weather&&this.env.setWeather(t.weather),this.flood.update(r.effects?.flood,r.time),this.city.update(o),this.env.roofs.visible=a,this.env.surface.clear(),this.env.update(o,o.headlights),this.traffic.update(r,a),this.lights.update(o,(e,n)=>t.lightAt(e,n,r.time)),c.shadowMap.needsUpdate=i||this.frameIndex%(this.hq?3:7)==0||r.time-this.since>.1,a){let e=this.env.openSight.value,i=0;for(let t of r.actors)if(!(t.role===`strolling`||t.role===`parked`||s(t,o)>(t.door?24:18))&&(e[i++].set(t.x,t.z,Math.min(t.length*.6+1.14,3.6)),i===e.length))break;for(;i<e.length;i++)e[i].z=-1;let a=this.above,u=t.trial?.id===`reverse`||o.gear===`R`,d=r.observation&&this.review?rr(this.review,this.w,this.h,this.playbackHeight,this.zoom,u):void 0,f=d?.halfHeight??n(17.9*this.zoom,8.5,35),p=f*this.w/this.h;a.left=-p,a.right=p,a.top=f,a.bottom=-f;let m=d?.ahead??(u?-3.55:f*.21),h=l(o,0,m),g=l(o,0,m-4.5),_=this.quake(r,t.settings.steady);a.position.set(g.x+_*Math.sin(r.time*21.3)*.45,148,g.z+_*Math.sin(r.time*17.9)*.45),a.up.set(Math.sin(o.yaw),0,-Math.cos(o.yaw)),a.lookAt(h.x,0,h.z),a.updateProjectionMatrix();let v=this.env.fog.density;this.env.fog.density=59e-5,c.setRenderTarget(null),c.clear(),c.render(this.scene,a),this.env.fog.density=v,this.labelOverlay(t,r)}else{(p||i)&&this.labels.clearRect(0,0,this.w,this.h);let a=this.cabin.mirrors,s=this.frameIndex;for(let e=0;e<a.length;e++){let t=a[e],n=t.view===`right`&&d>.28||t.view===`left`&&d<-.28;(i||n&&s%2==0||s%(this.hq?6:10)==e*2)&&(t.pose(o),c.setRenderTarget(t.target),c.clear(),c.render(this.scene,t.camera),c.shadowMap.needsUpdate=!1)}if(this.study&&this.lens){let e=a.find(e=>e.view===this.lens);this.study.draw(c,this.scene,e,o)}if(!u&&o.gear===`R`){let n=this.cabin.center;if(i||!n.reverse.value||s%(this.hq?2:3)==0||!t.started){let t=l(o,0,-o.length/2+.058);n.camera.position.set(t.x,.93,t.z),n.camera.rotation.set(-.472,-o.yaw-e,0,`YXZ`),c.setRenderTarget(n.target),c.clear(),c.render(this.scene,n.camera),this.parkGuides(r,!0),c.shadowMap.needsUpdate=!1}}let f=u&&o.gear===`R`,m=f?l(o,0,-o.length/2+.058):l(o,-.36+Math.sin(d)*.15,u?-1.38:.23),h=f?this.backup:this.eye,g=t.settings.steady||this.reduce.matches,_=g?0:Math.sin(o.distance*2.53)*.0028*n(o.speed*.12,0,1),v=this.quake(r,t.settings.steady),y=r.time,b=(e,t)=>v*(Math.sin(y*e)+.6*Math.sin(y*t));h.position.set(m.x+b(23.1,37.7)*.022,(f?.93:1.29+_)+b(29.3,41.1)*.018,m.z+b(19.7,31.3)*.022),h.rotation.set((f?-.472:u?-.14:g?0:o.pitch)+b(13.7,27.1)*.008,-o.yaw-d+b(11.3,23.9)*.006,(g?0:o.roll)+b(17.3,25.7)*.013,`YXZ`),t.weather===`rain`&&this.env.surface.reflect(c,this.scene,h,this.hq,i,s,r.time),c.setRenderTarget(this.glass.target),c.clear(),c.render(this.scene,h),t.weather===`sunset`&&this.glass.setSun(h,this.env.sunOffset),this.glass.render(c,t.weather,o,d,f),f&&this.parkGuides(r),u||(this.cabin.panning=d,this.cabin.update(t,r,g),c.clearDepth(),c.render(this.cabin.scene,this.cabin.camera))}this.frameIndex++,this.since=r.time}}},sw={review:`<path d="M3 11a9 9 0 1 1 2.28 7.05M3 5v6h5"/><path d="M10.4 9v6m4-6v6" stroke-width="2.5"/>`,clearUI:`<path d="M3 20 8.5 4m7 0L21 20M12 5v2m0 4v3m0 4v2"/><path d="M2 8h5m10 0h5"/>`,window:`<path d="M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6"/>`,previous:`<path d="M5 5v14M19 5 8 12l11 7z" fill="currentColor"/>`,following:`<path d="M19 5v14M5 5l11 7-11 7z" fill="currentColor"/>`,gauge:`<path d="M3.5 18a10 10 0 1 1 17 0M12 14l5-6M6 9l1 1m5-5v2m-8 7h2m12 0h2"/><circle cx="12" cy="14" r="1.6"/>`,road:`<path d="M3 21 7.6 3M21 21 16.4 3M12 4v2m0 4v3m0 4v4"/>`,seat:`<path d="m3 5 3-1 1 5-3 1zM5 12l3-1 2 5h11v3H8zM11 4h10m-7-3-3 3 3 3m4-6 3 3-3 3"/>`,fuel:`<path d="M6 20V4h9v16m-11 0h13M6 11h9m0 1h2v4a2 2 0 0 0 4 0V8l-3-3"/>`,leaf:`<path d="M5 18C0 7 11 7 20 3c1 10-3 19-15 15Zm-2 3 12-10"/>`,wheelL:`<path d="M14 7H5l3.5-4M5 7l3.5 4M3 18c0-4 4-6 9-6s9 2 9 6M4 17h16m-8 0v4"/>`,wheelR:`<path d="M10 7h9l-3.5-4M19 7l-3.5 4M3 18c0-4 4-6 9-6s9 2 9 6M4 17h16m-8 0v4"/>`,signL:`<path d="M11 4 2 12l9 8v-5h10V9H11z" fill="currentColor" stroke-width="1.25"/>`,signR:`<path d="m13 4 9 8-9 8v-5H3V9h10z" fill="currentColor" stroke-width="1.25"/>`,pace:`<circle cx="12" cy="13.5" r="8.4"/><path d="M10 2h4m-2 3V2m6 5 2-2m-8 8.5-3.4-3.7"/><circle cx="12" cy="13.5" r=".85"/>`,drive:`<circle cx="12" cy="12" r="9.4"/><circle cx="12" cy="12.3" r="1.9"/><path d="M2.9 10.2c5.6-2.7 12.6-2.7 18.2 0M10.3 21c-.5-5.2-2.2-7.4-7.6-8.7m11 8.7c.5-5.2 2.2-7.4 7.6-8.7"/>`,levels:`<path d="M5 21V4m0 0c5-5 9 4 15 0v10c-5 4-10-5-15 0"/><path d="M10 4v8m5-6v8M6 9c4-3 9 3 13 0" stroke-width="1.3"/>`,map:`<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>`,pin:`<path d="M20 10c0 5.3-8 12-8 12S4 15.3 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>`,down:`<path d="m6 9 6 6 6-6"/>`,close:`<path d="m6 6 12 12M6 18 18 6"/>`,go:`<path d="M3 12h18m-7-7 7 7-7 7"/>`,back:`<path d="M21 12H3m7-7-7 7 7 7"/>`,forward:`<path d="m9 5 7 7-7 7"/>`,backward:`<path d="m15 5-7 7 7 7"/>`,inside:`<path d="M2.8 16c1.1-5.4 1.8-8.9 2.8-10 1.4-1.9 11.5-1.9 12.8 0 .9 1.1 1.9 5.1 2.8 10M2 16l5-1h10l5 1"/><circle cx="9" cy="15" r="4"/><path d="M5 15h8m-4 0v4M13 8h3"/>`,camera:`<path d="M4 6.5h3L9 4h6l2 2.5h3a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="3.6"/>`,bird:`<path d="M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5"/><rect x="8.2" y="5" width="7.6" height="14" rx="2.5"/><path d="M8.5 9h7m-7 6h7"/>`,mirror:`<path d="M5 7h14q2 0 2.5 2l.5 6q0 2-2 2H4q-2 0-2-2l.5-6Q3 7 5 7ZM12 3v4m-5 7 3-4m1 4 3-4"/>`,focus:`<path d="M2 8V5a2 2 0 0 1 2-2h4m8 0h4a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-4m-8 0H4a2 2 0 0 1-2-2v-3"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r=".6"/>`,sound:`<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>`,muted:`<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m-6 0 6-6"/>`,voice:`<path d="M3 9v6m4-9v12m5-16v20m5-16v12m4-9v6"/>`,pause:`<rect x="5" y="4" width="5" height="16" rx="1.4" fill="currentColor" stroke="none"/><rect x="14" y="4" width="5" height="16" rx="1.4" fill="currentColor" stroke="none"/>`,play:`<path d="M7 4.3 20 12 7 19.7z" fill="currentColor"/>`,retry:`<path d="M3 5v6h6M3.5 10a8.5 8.5 0 1 1 1.8 8"/>`,history:`<path d="M3 5v6h6M3.5 10a8.5 8.5 0 1 1 1.8 8M12 7v5l3 2"/>`,settings:`<path d="M2 6h5m4 0h11M2 12h12m4 0h4M2 18h6m4 0h10"/><circle cx="9" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>`,check:`<path d="m4 12 5 5L20 6" stroke-width="2.4"/>`,checkCircle:`<circle cx="12" cy="12" r="9.5"/><path d="m7.5 12 3 3 6-6"/>`,help:`<circle cx="12" cy="12" r="9.3"/><path d="M8.5 9a3.5 3 0 1 1 5.9 2.13c-1.3 1.04-2.4.96-2.4 3.1m0 3.1h.01"/>`,keyboard:`<rect x="1.5" y="4.6" width="21" height="14.8" rx="2.4"/><path d="M5.5 9h.1M9.75 9h.1M14 9h.1M18.25 9h.1M5.5 12h.1M9.75 12h.1M14 12h.1M18.25 12h.1M7.97 15.4h8"/>`,warning:`<path d="m10 4-8 14a2 2 0 0 0 2 3h16a2 2 0 0 0 2-3L14 4a2.4 2.4 0 0 0-4 0ZM12 9v5m0 3h.01"/>`,sun:`<circle cx="12" cy="12" r="4.2"/><path d="M12 1v2.5m0 17V23M1 12h2.5m17 0H23M4 4l1.8 1.8m12.4 12.4L20 20M4 20l1.8-1.8M18.2 5.8 20 4"/>`,sunset:`<path d="M2 17h20M5 21h14M7 14a5 5 0 0 1 10 0M12 2v3M2 7l2 2M22 7l-2 2M2 13h1.5m17 0H22"/>`,night:`<path d="M20.8 13.3A9 9 0 1 1 10.7 3.2a7.65 7.65 0 0 0 10.1 10.1ZM17 3v5m-2.5-2.5h5"/>`,rain:`<path d="M6 15H5a4 4 0 0 1-.2-8A6 6 0 0 1 16 6.2 4.5 4.5 0 1 1 18 15h-1M9 14l-2 5m7-5-3 8m7-4-1 3"/>`,car:`<path d="m4.5 10 1.8-5h11.4l1.8 5M2 9l2.5 1h15L22 9M4 10q-1 1-1 3v5h18v-5q0-2-1-3m-14 4h2m8 0h2M5 18v2m14-2v2"/>`,building:`<path d="M3 21h18M5 20V4h9v16m0-11h5v11M8 8h3m-3 4h3m-3 4h3"/>`,trees:`<path d="M10 17v5m7-7v5M10 3c-3 0-4 3-4 5-5 2-4 9 0 9h7c4 0 5-6 1.5-9C15 5 13 3 10 3Zm6 1c4-1 6 4 4 6 3 3 2 6-2 6"/>`,store:`<path d="M4 12v9h16v-9M5 3h14l3 6a3 3 0 0 1-5 2 3 3 0 0 1-5 0 3 3 0 0 1-5 0 3 3 0 0 1-5-2L5 3Zm4 0L7 9m5-6v6m3-6 2 6M9 21v-6h6v6"/>`,house:`<path d="m2 11 10-9 10 9m-17-1v11h14V10m-10 11v-7h6v7"/>`,light:`<rect x="7" y="1" width="10" height="22" rx="3"/><circle cx="12" cy="6" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="18" r="1.6"/>`,walk:`<circle cx="14" cy="4" r="2.1"/><path d="m5 13 2-4 5-1 2 4 4 2m-6-6-2 7 4 3 2 4m-8-7-1 3-4 3"/>`,stop:`<path d="M8 2h8l6 6v8l-6 6H8l-6-6V8zM12 7v6m0 4h.1"/>`,right:`<path d="M6 21V11q0-4 4-4h10m-6-5 6 5-6 5"/>`,straight:`<path d="M12 21V3m-7 7 7-7 7 7"/>`,left:`<path d="M18 21V11q0-4-4-4H4m6-5L4 7l6 5"/>`,merge:`<path d="M16 21v-4c0-4-8-5-8-10V3M4 7l4-4 4 4m-4 14v-4m9-9V3"/>`,bus:`<rect x="4" y="2" width="16" height="18" rx="3"/><path d="M5 6h14M5 13h14M7 20v2m10-2v2M8 16h.1m8 0h.1"/>`,parking:`<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M10 17V7h3a3.2 3.2 0 1 1 0 6.4h-3"/>`,headlight:`<path d="M12 5v14c6 0 9-3 9-7s-3-7-9-7ZM8 6 2 8m6 3-6 2m6 3-6 2"/>`,wiper:`<path d="m2 9 5 11a9 9 0 0 1 10 0l5-11A15 15 0 0 0 2 9Zm10 9 5-9"/>`,eye:`<path d="M1 12q4-7 11-7t11 7q-4 7-11 7T1 12Z"/><circle cx="12" cy="12" r="3.6"/>`,expand:`<path d="M4 10V4h6M4 4l6 6m4 10h6v-6m0 6-6-6"/>`,minus:`<path d="M4 12h16"/>`,plus:`<path d="M4 12h16m-8-8v16"/>`,route:`<circle cx="5" cy="18" r="2.8"/><circle cx="19" cy="6" r="2.8"/><path d="M8 18h8a3 3 0 1 0 0-6H8a3 3 0 1 1 0-6h8"/>`,tinyLeft:`<path d="M20 12H5m6-6-6 6 6 6"/>`,tinyRight:`<path d="M4 12h15m-6-6 6 6-6 6"/>`,info:`<circle cx="12" cy="12" r="9.4"/><path d="M12 11v6m0-10h.1"/>`,hazard:`<path d="M12 3 2.5 20h19z"/><path d="M12 9.2 7.6 17h8.8z"/>`,siren:`<path d="M6.5 18v-5.5a5.5 5.5 0 0 1 11 0V18M4 18h16v3H4zM12 2.5v2.2M4.3 5.4l1.6 1.6m13.8-1.6-1.6 1.6M10 12.5a2 2 0 0 1 2-2"/>`,star:`<path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 17l-5.4 2.8 1.1-6.1-4.5-4.3 6.1-.8z"/>`};function Z(e,t=22){return`<svg aria-hidden="true" width="`+t+`" height="`+t+`" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">`+(sw[e]??sw.drive)+`</svg>`}function cw(e){return`<kbd data-key="`+e+`">`+(e===`Space`?`空白鍵`:e)+`</kbd>`}var lw=e=>String(e).padStart(2,`0`);function uw(e=56){return`<svg class="logo" aria-hidden="true" width="`+e+`" height="`+e+`" viewBox="0 0 64 64" fill="none"><defs><linearGradient id="logo-green" x2=".55" y2="1"><stop stop-color="#2f966e"/><stop offset="1" stop-color="#105338"/></linearGradient></defs><rect x="1" y="1" width="62" height="62" rx="17" fill="url(#logo-green)" stroke="#adefcc" stroke-opacity=".62" stroke-width="2"/><g stroke="#f4fff9" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="21.6"/><path d="M11 28Q32 18 53 28M11.5 34Q26 36 27.5 52.5m9 0Q38 36 52.5 34"/><circle cx="32" cy="33" r="4.3" fill="#daf8e8" stroke-width="1.8"/></g></svg>`}var Q=e=>document.getElementById(e);function dw(e,t){let n=Q(e);n.textContent!==t&&(n.textContent=t)}function fw(e,t){let n=Q(e);n.dataset.html!==t&&(n.innerHTML=t,n.dataset.html=t)}function pw(e,t){let n=Q(e);n.hidden===t&&(n.hidden=!t)}function mw(e,t,n,r,i=``,a=n){return`<button id="`+e+`" class="`+r+`" data-action="`+e+`" title="`+a+(i?`  (`+i+`)`:``)+`" aria-label="`+n+`">`+Z(t)+(i?cw(i):``)+`</button>`}function hw(e){return`<span class="switch`+(e?` enabled`:``)+`"><i></i></span>`}var gw=(e,t,n,r=``)=>`<button class="touch-button `+r+`" data-hold="`+e+`" aria-label="`+n+`">`+t+`</button>`,_w=e=>`<svg viewBox="0 0 44 50" width="39" height="45" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true">`+(e?`<rect x="4" y="12" width="36" height="27" rx="6"/><path d="m11 20 4 4 4-4m6 0 4 4 4-4M11 28l4 4 4-4m6 0 4 4 4-4"/>`:`<rect x="11" y="4" width="22" height="42" rx="6"/><path d="M18 12v24m8-24v24"/>`)+`</svg>`;function vw(){return`
    <div class="edge-shade"></div>
    <button id="mirror-hotspot" data-action="mirrors" title="定格放大後視鏡 (J)" aria-label="定格放大後視鏡"><span>${Z(`focus`,19)} 放大觀察</span></button>
    <section id="top-left" class="stack">
      <div class="top-pair">
        <button id="mode" data-action="mode" class="glass location" aria-label="選擇自由駕駛或情境關卡" title="切換模式與路線 (M)">
          <span id="mode-ico">${Z(`drive`,29)}</span>
          <span class="loc-lines">
            <strong><span id="mode-title">自由駕駛</span> ${Z(`down`,16)}</strong>
            <span class="subtle">${Z(`pin`,14)}<span id="street">台中市西區 · 公益路</span></span>
          </span>
        </button>
        <span id="limit" aria-label="路段速限" title="目前路段速限，公里／小時">50</span>
      </div>
      <div id="goal" class="glass" hidden>
        <div class="goal-name"><span id="goal-index"></span><strong id="goal-title"></strong><span id="goal-count"></span></div>
        <ol id="goal-progress" aria-label="關卡步驟"></ol>
        <div class="goal-current" id="goal-next"></div>
      </div>
      <section id="mission" class="glass" hidden aria-label="突發任務">
        <div class="mission-head"><span id="mission-emoji" aria-hidden="true"></span><strong id="mission-title"></strong><span id="mission-timer"></span></div>
        <div id="mission-line"></div>
        <div id="mission-meters"></div>
        <p id="mission-quote" hidden></p>
      </section>
      <button id="practice" data-action="practice" hidden>
        <span class="start-flag">${Z(`levels`,20)}</span>
        <span id="practice-label"></span>${Z(`forward`,16)}
      </button>
      <button id="route" class="glass" data-action="map" hidden title="調整練習路線 (N)">
        <span id="nav-ico"></span>
        <span><strong id="nav-road"></strong><small id="nav-step"></small></span>
      </button>
    </section>
    <section id="top-right" class="stack">
      <nav class="tools glass" aria-label="駕駛工具">
        <button id="view" data-action="view" class="cam" title="切換駕駛座和上帝視角 (V)" aria-label="切換上帝視角"><span id="cam-icon">${Z(`inside`)}</span><span id="cam-title">第一人稱</span>${cw(`V`)}</button>
        <div class="toolset">
          <i></i>
          <button id="freeze" class="sq" data-action="freeze" title="定格觀察與回看 (F)" aria-label="定格觀察與回看">${Z(`review`,21)}<span id="freeze-label">定格</span>${cw(`F`)}</button>
          <button id="missions" class="sq" data-action="missions" title="突發任務模式 (Y)" aria-label="突發任務模式" aria-pressed="false">${Z(`siren`,21)}<span id="missions-label">突發</span></button>
          ${mw(`sound`,`sound`,`音效`,`sq`,``,`開關音效 (U)`)}
          <button id="focusMode" class="sq" data-action="focusMode" title="開關沉浸模式 (I)" aria-label="沉浸模式">${Z(`clearUI`,21)}<span id="focus-label">沉浸</span></button>
          ${mw(`fullscreen`,`expand`,`全螢幕`,`sq`)}
          <i></i>
          ${mw(`pause`,`pause`,`暫停選單`,`sq`,``,`暫停選單 (Esc)`)}
        </div>
      </nav>
      <section id="coach" class="glass" aria-label="即時教練">
        <header>
          <img id="portrait" src="${wn(`textures/coach.webp`)}" width="34" height="34" alt="">
          <div class="coach-name"><strong>林教練</strong><span id="wave">${Z(`voice`,16)}</span></div>
          <button data-action="coach" role="switch" aria-checked="true" aria-label="即時教練" title="開關即時教練 (G)" id="coach-switch"><small>教練</small>${hw(!0)}</button>
          <span id="coach-tag"></span>
          <div id="coach-keys"></div>
        </header>
        <p id="coach-text"></p>
        <span class="a11y-only" id="coach-live" aria-live="polite" aria-atomic="true"></span>
        <div id="coach-fact" hidden></div>
      </section>
      <button id="coach-off" data-action="coach" class="glass" aria-label="開啟即時教練" hidden><img src="${wn(`textures/coach.webp`)}" alt="">開啟教練 ${hw(!1)}</button>
    </section>
    <section id="inspect" class="glass" hidden>
      <aside id="mirror-study" class="glass" hidden aria-label="後視鏡放大觀察">
        <div class="mirror-tabs">
          <button id="mirrorLeft" data-action="mirrorLeft" aria-label="左側後視鏡" title="左側後視鏡 (1)">左側鏡</button>
          <button id="mirrorRear" data-action="mirrorRear" aria-label="中央後視鏡" title="中央後視鏡 (2)">中央鏡</button>
          <button id="mirrorRight" data-action="mirrorRight" aria-label="右側後視鏡" title="右側後視鏡 (3)">右側鏡</button>
          <button data-action="mirrors" aria-label="收起後視鏡" title="收起後視鏡 (J)">${Z(`close`,18)}</button>
        </div>
        <div class="mirror-picture">
          <canvas id="mirror-canvas" aria-label="該時刻的後視鏡畫面"></canvas>
          <span id="mirror-alert" hidden>${Z(`warning`,16)} 側後方有車</span>
        </div>
      </aside>
      <header><strong id="inspect-title">定格觀察</strong><button id="show-mirror" data-action="mirrors" aria-label="放大後視鏡" title="放大後視鏡 (J)">${Z(`mirror`,18)}<span>後視鏡</span></button><span id="mark-label"></span><span id="time-label"></span></header>
      <div class="slider-row">
        ${mw(`playback`,`play`,`播放回看`,`sq`)}
        ${mw(`previousMoment`,`previous`,`上一個操作時刻`,`sq`,``,`上一個操作時刻 ( [ )`)}
        <div class="seek-track">
          <div id="marks" aria-hidden="true"></div>
          <input id="seek" aria-label="回看時間" type="range" min="0" max="100" step="1" value="100">
        </div>
        ${mw(`nextMoment`,`following`,`下一個操作時刻`,`sq`,``,`下一個操作時刻 ( ] )`)}
        <button id="rate" data-action="rate" title="調整回看速度">1×</button>
        <button id="live" data-action="live">現在</button>
      </div>
      <footer><span id="frame-info"></span><button id="continue" data-action="continue" class="solid">繼續駕駛</button></footer>
    </section>
    <button id="map-hotspot" data-action="map" title="開啟練習地圖 (N)" aria-label="開啟練習地圖"></button>
    <div id="warning" class="glass" hidden role="status"></div>
    <div id="toast" class="glass" hidden role="status"></div>
    <button id="look" class="glass" data-action="recenter" hidden></button>
    <div class="glass" id="signal" hidden></div>
    <div class="glass" id="mini" hidden>
      <span id="mini-left">${Z(`tinyLeft`,21)}</span><small id="mini-gear"></small>
      <b id="mini-speed"></b><small>km/h</small><span id="mini-right">${Z(`tinyRight`,21)}</span>
    </div>
    <div id="zoom" class="glass" hidden>${mw(`plus`,`plus`,`拉近俯視`,`sq`)}${mw(`minus`,`minus`,`拉遠俯視`,`sq`)}</div>
    <div id="bottom-left" class="glass">
      <button id="help" class="glass hud-btn" data-action="help" title="查看操作說明 (H)" aria-label="操作說明">${Z(`keyboard`,21)}<span>操作說明</span>${cw(`H`)}</button>
      ${mw(`reset`,`retry`,`重新開始`,`glass sq`,``,`重新開始 (T)`)}
      <button id="pace" data-action="pace" class="glass hud-btn" aria-pressed="false" aria-label="慢速練習" title="慢速練習 0.6× (B)">${Z(`pace`,20)}<span id="pace-title">慢速</span></button>
    </div>
    <div id="controls" class="glass">
      <div>${cw(`W`)}油門</div><div>${cw(`S`)}煞車</div><div class="fine-key">${cw(`Shift`)}<span>輕踩</span></div><i></i>
      <div>${cw(`A`)}${cw(`D`)}轉向</div><div>${cw(`Q`)}${cw(`E`)}方向燈</div>
    </div>
    <div id="touch">
      <div id="touch-left">
        <div class="blinker-row">
          <button class="touch-button" data-action="blinkL" id="blinkL" aria-label="左方向燈">${Z(`signL`,17)}<span>左燈</span></button>
          <button class="touch-button hazard-key" data-action="hazard" id="hazard" aria-label="警示燈" title="警示燈 (O)">${Z(`hazard`,19)}</button>
          <button class="touch-button" data-action="blinkR" id="blinkR" aria-label="右方向燈"><span>右燈</span>${Z(`signR`,17)}</button>
        </div>
        <div class="steer-row">${gw(`A`,Z(`wheelL`,29)+`左轉`,`向左轉`,`turn`)}${gw(`D`,Z(`wheelR`,29)+`右轉`,`向右轉`,`turn`)}</div>
      </div>
      <div id="touch-center">
        <div>${gw(`Z`,`左看`,`看左側`)}${gw(`X`,`後看`,`看車後`)}${gw(`C`,`右看`,`看右側`)}</div>
      </div>
      <div id="touch-right">
        <div class="gear-row">${gw(`Space`,`急煞`,`緊急煞車`,`emergency`)}<div id="shifter" role="group" aria-label="排檔，離開 P 檔前先按住煞車">${[`P`,`R`,`N`,`D`].map(e=>`<button class="touch-button" data-action="gear`+e+`" id="gear-`+e+`" aria-label="`+e+` 檔" aria-pressed="false">`+e+`</button>`).join(``)}</div></div>
        <div class="pedal-row">${gw(`S`,_w(!0)+`煞車`,`煞車`,`pedal brake`)}${gw(`W`,_w(!1)+`油門`,`油門`,`pedal gas`)}</div>
      </div>
      <div id="rain-keys">${mw(`headlight`,`headlight`,`頭燈`,`touch-button`)}${mw(`wiper`,`wiper`,`雨刷`,`touch-button`)}</div>
    </div>
`}function yw(e,t){let n=e===`auto`?t===`night`?`dark`:`light`:e;document.documentElement.dataset.theme!==n&&(document.documentElement.dataset.theme=n)}var bw=class{suggestion=-1;voiceAvailable=!1;cues=new we;get active(){return this.cues.active}toastUntil=0;activeNote=-1;latestDrive;lastCue=``;review;speaking=!1;keys=new Set;constructor(){Q(`ui`).innerHTML=vw(),pw(`fullscreen`,document.fullscreenEnabled===!0)}message(e,t=`info`,n=2e3){fw(`toast`,Z(t,19)+`<span>`+e+`</span>`),pw(`toast`,!0),this.toastUntil=performance.now()+n}key(e,t){t!==this.keys.has(e)&&(t?this.keys.add(e):this.keys.delete(e),document.querySelectorAll(`[data-key="`+e+`"],[data-hold="`+e+`"]`).forEach(e=>e.classList.toggle(`pressed`,t)))}clearKeys(){for(let e of this.keys)this.key(e,!1)}guidance(e,t,n,r){if(pw(`coach`,t&&e.settings.coach),pw(`coach-off`,t&&!e.settings.coach),!t||!e.settings.coach){this.cues.active=void 0;return}let i=this.cues.update(e,r?.hint),a=Q(`coach`);a.dataset.level!==i.level&&(a.dataset.level=i.level),dw(`coach-text`,i.text),this.lastCue!==i.key&&(this.lastCue=i.key,dw(`coach-live`,i.say));let o=i.level===`danger`,s=i.level===`caution`;fw(`coach-tag`,r?`當時提示`:o?Z(`warning`,15)+`<b>立即注意</b>`:s?Z(`warning`,14)+`<b>注意</b>`:``),pw(`coach-tag`,!!r||o||s),pw(`coach-fact`,!!r),r&&fw(`coach-fact`,Z(`history`,15)+`<span>`+r.fact+`</span>`);let c=!r&&i.controls.length>0;if(pw(`coach-keys`,c),c){let e={1:`P`,2:`R`,3:`N`,4:`D`};fw(`coach-keys`,i.controls.map(t=>`<span>`+(n?e[t]?`<b class="gear-chip">`+e[t]+`</b>`:Z({W:`go`,S:`stop`,C:`eye`,Z:`eye`,X:`eye`,Q:`signL`,E:`signR`,V:`camera`,L:`headlight`,K:`wiper`,F:`review`,O:`hazard`}[t]??`drive`,15):cw(t))+(n&&e[t]?`排入 `+Te[t]:Te[t])+`</span>`).join(``));for(let e of i.controls)this.keys.has(e)&&Q(`coach-keys`).querySelector(`[data-key="`+e+`"]`)?.classList.add(`pressed`)}Q(`wave`).classList.toggle(`speaking`,this.speaking),Q(`wave`).classList.toggle(`silent`,!!r||!e.settings.voice||!e.settings.sound||!this.voiceAvailable)}mission(e,t){let n=e.director,r=n?.active,i=!!n?.waiting,a=Q(`missions`),o=String(e.settings.emergency);a.getAttribute(`aria-pressed`)!==o&&a.setAttribute(`aria-pressed`,o),a.classList.toggle(`selected`,e.settings.emergency),a.classList.toggle(`live`,!!r);let s=!t&&(!!r||i)&&!e.result;if(pw(`mission`,s),Q(`sim`).classList.toggle(`alarm`,s&&!!r&&!!r.view(e).alarm),!s){pw(`mission-quote`,!1);return}if(!r){let e=n.pendingInfo;dw(`mission-emoji`,e.emoji),dw(`mission-title`,`等待任務：`+e.title),dw(`mission-timer`,``),dw(`mission-line`,`時機：`+e.trigger),fw(`mission-meters`,``),pw(`mission-quote`,!1);return}let c=r.view(e);dw(`mission-emoji`,r.info.emoji),dw(`mission-title`,r.info.title),dw(`mission-timer`,c.timer==null?``:Math.floor(c.timer/60)+`:`+lw(Math.floor(c.timer%60))),Q(`mission-timer`).classList.toggle(`urgent`,c.timer!=null&&c.timer<20),dw(`mission-line`,c.line),fw(`mission-meters`,c.meters.map(e=>`<div class="meter `+e.tone+`"><span>`+e.label+`</span><i><s style="width:`+Math.round(e.value*100)+`%"></s></i><b>`+e.text+`</b></div>`).join(``));let l=r.quoteUntil>e.time;pw(`mission-quote`,l),l&&dw(`mission-quote`,r.quote)}update(e,t,n,r){let i=e.trial,a=t.car,o=e.settings,c=n.mode===`above`,l=n.touch,u=Math.abs(t.look)>.39&&!c;if(e!==this.latestDrive&&(this.latestDrive=e,this.cues=new we,this.activeNote=-1,pw(`goal`,!!i),fw(`mode-ico`,Z(i?`levels`:`drive`,30)),dw(`mode-title`,i?`情境關卡`:`自由駕駛`),i&&(dw(`goal-index`,lw(cn.indexOf(i.info)+1)),dw(`goal-title`,i.info.title))),Q(`sim`).dataset.weather!==e.weather&&(Q(`sim`).dataset.weather=e.weather),yw(o.theme,e.weather),this.mission(e,!!r),i){let e=i.nextStep;fw(`goal-progress`,i.info.checks.map((t,n)=>`<li class="`+(i.done[n]?`done`:n===e?`now`:``)+`"`+(n===e?` aria-current="step"`:``)+`><i>`+(i.done[n]?Z(`check`,11):n+1)+`</i><span>`+t+`</span></li>`).join(``)),dw(`goal-count`,i.done.filter(Boolean).length+` / `+i.done.length),dw(`goal-next`,e===-1?`完成練習`:i.info.checks[e])}let d=t.route;if(pw(`route`,!!d&&!r),d){let e=d.nodes[0],t=e?Math.round(s(a,e)):0,n=d.arrived?`checkCircle`:e?d.turn===1?`right`:d.turn===-1?`left`:`straight`:`warning`,r=d.arrived?`通過路口，保持安全車速`:e?(d.turn===1?`右轉`:d.turn===-1?`左轉`:`直行`)+` · `+d.street:`減速停車，重新出發`,i=d.arrived?`已抵達`+d.to.title:e?(t<6?`路口`:t+` 公尺`)+`  `+(d.turn===1?`右轉`:d.turn===-1?`左轉`:`直行`):`練習區邊界`;fw(`nav-ico`,Z(n,24)),dw(`nav-road`,i),dw(`nav-step`,d.arrived||!e?r:d.rerouted?`已重算 · 往`+d.to.title:d.turn?`進入`+d.street:`往`+d.to.title)}dw(`street`,`台中市西區 · `+t.status.road.name),dw(`limit`,``+t.status.road.limit),Q(`limit`).classList.toggle(`fast`,a.kmh>t.status.road.limit+.6),dw(`cam-title`,c?`上帝視角`:`第一人稱`),fw(`cam-icon`,Z(c?`bird`:`inside`,22));let f=!!document.fullscreenElement;fw(`fullscreen`,Z(f?`window`:`expand`,20)),Q(`fullscreen`).setAttribute(`aria-label`,f?`離開全螢幕`:`全螢幕`),Q(`fullscreen`).title=f?`離開全螢幕`:`全螢幕`,Q(`focusMode`).setAttribute(`aria-pressed`,String(o.focus)),Q(`focusMode`).setAttribute(`aria-label`,o.focus?`顯示完整介面`:`沉浸模式`),Q(`sim`).classList.toggle(`immersive`,o.focus&&!r&&!c),Q(`sim`).classList.toggle(`rolling`,e.started),Q(`sim`).classList.toggle(`checking`,u),Q(`sim`).classList.toggle(`steady`,o.steady),Q(`sim`).classList.toggle(`tight`,o.seat===`near`),Q(`sim`).classList.toggle(`with-guide`,o.coach),Q(`view`).setAttribute(`aria-pressed`,String(c)),Q(`freeze`).setAttribute(`aria-pressed`,String(!!r)),dw(`freeze-label`,r?e.result?`返回`:`繼續`:`定格`),dw(`focus-label`,o.focus?`還原`:`沉浸`),Q(`freeze`).setAttribute(`aria-label`,r?e.result?`返回結果`:`繼續駕駛`:`定格觀察與回看`),Q(`freeze`).title=Q(`freeze`).getAttribute(`aria-label`)+` (F)`,Q(`view`).setAttribute(`aria-label`,c?`切換第一人稱`:`切換上帝視角`),Q(`view`).classList.toggle(`selected`,c),Q(`freeze`).classList.toggle(`selected`,!!r),Q(`pace`).setAttribute(`aria-pressed`,String(o.slow)),Q(`sim`).classList.toggle(`slow`,o.slow),dw(`pace-title`,o.slow?`0.6×`:`慢速`),Q(`sound`).setAttribute(`aria-pressed`,String(o.sound)),fw(`sound`,Z(o.sound?`sound`:`muted`,21)),Q(`coach-switch`).setAttribute(`aria-checked`,String(o.coach)),this.guidance(e,!!r||!e.result,l,r?t.observation:void 0);let p=this.suggestion>=0&&!i&&!e.started&&!r&&!e.journey&&o.coach;pw(`practice`,p),p&&(dw(`practice-label`,this.suggestion===0?`新手第一關`:`接著練第 `+lw(this.suggestion+1)+` 關`),Q(`practice`).title=cn[this.suggestion].title),pw(`mini`,c||u||!!r||innerWidth/innerHeight<.87&&innerWidth<720),dw(`mini-gear`,a.gear),dw(`mini-speed`,String(Math.round(a.kmh))),Q(`mini-speed`).classList.toggle(`fast`,a.kmh>t.status.road.limit+.6),Q(`mini-left`).classList.toggle(`lit`,(a.indicator<0||a.hazard)&&a.blinking),Q(`mini-right`).classList.toggle(`lit`,(a.indicator>0||a.hazard)&&a.blinking),pw(`zoom`,c),pw(`mirror-hotspot`,!c&&!u&&!r);let m=Q(`mirror-hotspot`);if(m.dataset.box!==n.cabin.mirrorBox&&(m.style.cssText=n.cabin.mirrorBox,m.dataset.box=n.cabin.mirrorBox),pw(`map-hotspot`,!c&&!u&&a.gear!==`R`&&!r&&(!l||innerWidth>690)),!c&&!u&&!r){let e=n.cabin.mapBox,t=Q(`map-hotspot`);t.style.cssText!==e&&t.dataset.box!==e&&(t.style.cssText=e,t.dataset.box=e)}pw(`bottom-left`,!r),pw(`goal`,!!i&&!r),Q(`sim`).classList.toggle(`mission`,!!i&&!r),pw(`controls`,!r&&!c&&!l&&!u);let h=this.keys.has(`Shift`);Q(`controls`).classList.toggle(`faded`,e.time>5&&!h);let g=Q(`controls`).querySelector(`.fine-key span`),_=h?this.keys.has(`Space`)?`急煞`:this.keys.has(`S`)?`輕煞 40%`:this.keys.has(`W`)?`油門 35%`:`微調中`:`輕踩`;if(g.textContent!==_&&(g.textContent=_),l)for(let[e,t]of[[`W`,a.throttle],[`S`,a.brake],[`A`,Math.max(0,-a.steerInput)],[`D`,Math.max(0,a.steerInput)]]){let n=document.querySelector(`#touch [data-hold="`+e+`"]`),r=Math.round(t*100)+`%`;n.dataset.amount!==r&&(n.dataset.amount=r,n.style.setProperty(`--pressure`,r))}pw(`touch`,l&&!r),pw(`rain-keys`,e.weather===`rain`||e.weather===`night`),pw(`wiper`,e.weather===`rain`),Q(`blinkL`).classList.toggle(`selected`,a.indicator===-1),Q(`blinkR`).classList.toggle(`selected`,a.indicator===1),Q(`blinkL`).classList.toggle(`lit`,a.indicator===-1&&a.blinking),Q(`blinkR`).classList.toggle(`lit`,a.indicator===1&&a.blinking),Q(`headlight`).classList.toggle(`selected`,a.headlights),Q(`wiper`).classList.toggle(`selected`,a.wipers);for(let e of[`P`,`R`,`N`,`D`]){let t=a.gear===e,n=Q(`gear-`+e);n.getAttribute(`aria-pressed`)!==String(t)&&n.setAttribute(`aria-pressed`,String(t))}Q(`shifter`).dataset.gear=a.gear,Q(`hazard`).classList.toggle(`selected`,a.hazard),Q(`hazard`).classList.toggle(`lit`,a.hazard&&a.blinking),pw(`look`,u),u&&(dw(`look`,(n.showingRear?a.gear===`R`?`倒車影像 ・ 鏡像`:`正後方`:t.look<0?`左側視野`:`右側視野`)+(o.tapLook&&!r?`　回正`:``)),Q(`look`).toggleAttribute(`disabled`,!o.tapLook||!!r));let v=!c&&!u&&o.coach&&t.nav?.junction.signal&&t.nav.stop<11&&innerWidth>=600,y=!(u&&innerWidth/innerHeight<=.9)&&(c||u||innerWidth<600||!!v)&&!!t.color&&!!t.nav&&t.nav.stop<52&&t.nav.stop>-2;Q(`signal`).classList.toggle(`near`,!!v),pw(`signal`,y),y&&t.color&&fw(`signal`,`<i class="`+t.color+`"></i>`+(c?`前方`:``)+{green:`綠燈`,yellow:`黃燈`,red:`紅燈`,stop:`停車再開`}[t.color]);let b=e.notes.at(-1),x=!!b&&!r&&e.time-b.time<3.15&&!e.result&&e.settings.coach;if(pw(`warning`,x),x&&this.activeNote!==b.time&&(this.activeNote=b.time,fw(`warning`,Z(`warning`,18)+`<span>`+b.title+`</span>`)),performance.now()>this.toastUntil&&pw(`toast`,!1),pw(`inspect`,!!r),Q(`sim`).classList.toggle(`inspecting`,!!r),Q(`sim`).classList.toggle(`from-top`,c),pw(`mirror-study`,!!r&&!!n.lens),r){if(Q(`show-mirror`).setAttribute(`aria-pressed`,String(!!n.lens)),n.lens){Q(`mirror-study`).dataset.side=n.lens;for(let e of[`Left`,`Rear`,`Right`])Q(`mirror`+e).setAttribute(`aria-pressed`,String(n.lens===e.toLowerCase()));pw(`mirror-alert`,o.sideAlert&&n.lens!==`rear`&&er(t)[n.lens])}let i=e.history.length-1;this.review!==r&&(this.review=r,fw(`marks`,r.events.map(e=>`<i class="`+e.kind+`" style="left:`+100*e.index/Math.max(i,1)+`%"></i>`).join(``)));let s=r.events.findLast(e=>e.index<=r.index);dw(`mark-label`,s&&t.time-e.history[s.index].time<1.35?s.label:``),dw(`rate`,r.rate===1?`1×`:`0.5×`),Q(`rate`).disabled=i===0,Q(`rate`).setAttribute(`aria-label`,r.rate===1?`目前為原速，切換半速回看`:`目前為半速，切換原速回看`),Q(`rate`).classList.toggle(`selected`,r.rate===.5),Q(`previousMoment`).disabled=r.index===0,Q(`nextMoment`).disabled=r.index===i,Q(`playback`).setAttribute(`aria-label`,r.playing?`暫停回看`:`播放回看`);let c=r.index>=e.history.length-1,l=Q(`seek`);Q(`live`).disabled=c,l.max=String(Math.max(1,i)),l.value=String(i?r.index:1),l.style.setProperty(`--progress`,String(i?100*r.index/i:100)+`%`),l.setAttribute(`aria-valuetext`,c?`目前位置`:`前 `+Math.abs(t.time-e.time).toFixed(1)+` 秒`),l.disabled=e.history.length<2,Q(`playback`).disabled=e.history.length<2,dw(`time-label`,c?`目前位置`:`前 `+Math.abs(t.time-e.time).toFixed(1)+` 秒`),dw(`inspect-title`,c?`定格觀察`:`行車回看`),fw(`playback`,Z(r.playing?`pause`:`play`,20)),dw(`frame-info`,Math.round(a.kmh)+` km/h  ·  `+(a.brake>.05?`煞車中`:a.throttle>.05?`踩油門`:a.hold?`停車`:`滑行`)+`  ·  `+(a.indicator?a.indicator<0?`左方向燈`:`右方向燈`:`未打燈`)),dw(`continue`,e.result?`返回結果`:`繼續駕駛`)}}},xw={KeyJ:`mirrors`,Digit1:`digit1`,Digit2:`digit2`,Digit3:`digit3`,Digit4:`digit4`,Numpad1:`digit1`,Numpad2:`digit2`,Numpad3:`digit3`,Numpad4:`digit4`,KeyO:`hazard`,KeyY:`missions`,KeyQ:`blinkL`,KeyE:`blinkR`,KeyG:`coach`,KeyV:`view`,KeyH:`help`,KeyT:`reset`,KeyP:`pause`,Escape:`escape`,KeyM:`mode`,KeyR:`gear`,KeyL:`headlight`,KeyK:`wiper`,KeyF:`freeze`,KeyU:`sound`,KeyN:`map`,KeyB:`pace`,KeyI:`focusMode`,Equal:`plus`,Minus:`minus`,BracketLeft:`previousMoment`,BracketRight:`nextMoment`},Sw={ArrowUp:`W`,ArrowDown:`S`,ArrowLeft:`A`,ArrowRight:`D`,KeyW:`W`,KeyS:`S`,KeyA:`A`,KeyD:`D`,Space:`Space`,KeyZ:`Z`,KeyC:`C`,KeyX:`X`},Cw=class{sources=new Map;drag;angle=0;hud;action;unlocked;blocked;lastPad=[];pad;padsAllowed=!0;tapLook=!1;constructor(e,t,n,r){this.action=t,this.unlocked=n,this.hud=e,this.blocked=r,document.addEventListener(`keydown`,this.down),document.addEventListener(`keyup`,e=>this.release(e.code)),document.addEventListener(`pointerdown`,this.press),document.addEventListener(`pointerup`,this.lift),document.addEventListener(`pointercancel`,this.lift),document.addEventListener(`lostpointercapture`,this.lift),document.addEventListener(`pointermove`,this.move),document.addEventListener(`contextmenu`,e=>{e.target.closest(`dialog`)||e.preventDefault()}),document.addEventListener(`wheel`,e=>{e.target.closest(`dialog`)||document.querySelector(`#sim.from-top`)&&(e.preventDefault(),t(e.deltaY>0?`minus`:`plus`))},{passive:!1}),document.addEventListener(`click`,e=>{let r=e.target.closest(`[data-action]`);r&&r.getAttribute(`aria-disabled`)!==`true`&&(e.detail>0&&r.closest(`#shifter`)||(e.detail>0&&r.blur(),n(),t(r.dataset.action,r)))})}set(e,t,n){if(this.tapLook&&[`X`,`Z`,`C`].includes(t)){let n=this.sources.get(`latched`)?.key;if(this.release(`latched`),n===t)return;e=`latched`}this.sources.has(e)||(this.sources.set(e,{key:t,originY:n,amount:1}),this.hud.key(t,!0))}release(e){let t=this.sources.get(e);this.sources.delete(e),t&&!Array.from(this.sources.values()).some(e=>e.key===t.key)&&this.hud.key(t.key,!1)}recenter(){this.release(`latched`),this.drag=void 0,this.angle=0}down=e=>{if(e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return;if(document.querySelector(`dialog[open]`)){if(e.code===`Escape`){e.preventDefault(),e.repeat||this.action(`escape`);return}if((e.code===`KeyP`||e.code===`KeyH`||e.code===`KeyM`||e.code===`KeyN`)&&!e.repeat){let t=document.body.dataset.modal;(t===`pause`&&e.code===`KeyP`||t===`help`&&e.code===`KeyH`||t===`mode`&&e.code===`KeyM`||t===`map`&&e.code===`KeyN`)&&this.action(`escape`)}return}if(e.target?.tagName===`INPUT`&&e.code.startsWith(`Arrow`)||e.code===`Space`&&e.target?.closest(`button:focus-visible`))return;if(e.code===`ShiftLeft`||e.code===`ShiftRight`){!this.blocked()&&!e.repeat&&this.set(e.code,`Shift`);return}let t=Sw[e.code],n=xw[e.code];(t||n)&&(e.preventDefault(),e.repeat||(this.unlocked(),n?this.action(n):this.blocked()?e.code===`Space`&&this.action(`playback`):this.set(e.code,t)))};press=e=>{let t=e.target;if(t.closest(`dialog`)||e.button!==0||(this.unlocked(),this.blocked()))return;let n=t.closest(`#shifter [data-action]`);if(n){e.preventDefault(),this.action(n.dataset.action,n);return}let r=t.closest(`[data-hold]`);if(r){e.preventDefault(),r.setPointerCapture(e.pointerId);let t=r.dataset.hold;this.set(`p`+e.pointerId,t,e.clientY)}else t.id===`world`&&(this.release(`latched`),t.setPointerCapture(e.pointerId),this.drag={id:e.pointerId,x:e.clientX,origin:this.angle})};lift=e=>{this.release(`p`+e.pointerId),this.drag&&this.drag.id===e.pointerId&&(this.drag=void 0,this.angle=0)};move=e=>{this.drag?.id===e.pointerId&&(this.angle=n(this.drag.origin+(e.clientX-this.drag.x)*3.6/window.innerWidth,-1.49,1.49));let t=this.sources.get(`p`+e.pointerId);if(t&&t.originY!==void 0){if(t.key===`W`||t.key===`S`){let r=n(innerHeight*.17,78,112);t.amount=n(1+(e.clientY-t.originY+9)/r,.12,1)}else if(t.key===`A`||t.key===`D`){let r=e.target.closest(`[data-hold]`);if(!r)return;let i=r.getBoundingClientRect().top;t.amount=n(1+(e.clientY-i)/115,.16,1)}}};pollPad(){if(!this.padsAllowed)return;let e;try{e=navigator.getGamepads?.()?.[0]}catch{this.padsAllowed=!1,this.pad=void 0;return}if(e?.mapping!==`standard`)this.pad=void 0,this.lastPad=[];else{this.pad=e;for(let[t,n]of[[0,`gear`],[1,`view`],[2,`freeze`],[4,`blinkL`],[5,`blinkR`],[9,`pause`],[12,`gearUp`],[13,`gearDown`],[14,`hazard`]]){let r=!!e.buttons[t]?.pressed;r&&!this.lastPad[t]&&!document.hidden&&(this.blocked()?n===`pause`&&document.body.dataset.modal===`pause`?this.action(`escape`):document.body.dataset.modal||n!==`freeze`&&n!==`view`||this.action(n):this.action(n)),this.lastPad[t]=r}}}read(){let e=le(),t=0,r=0;e.look=this.angle;let i=this.sources.has(`ShiftLeft`)||this.sources.has(`ShiftRight`);for(let{key:n,amount:a,originY:o}of this.sources.values()){let s=i&&o===void 0?n===`W`?.35:.4:a;n===`W`&&(e.gas=Math.max(e.gas,s)),n===`S`&&(e.brake=Math.max(e.brake,s)),n===`A`&&(t=Math.max(t,s)),n===`D`&&(r=Math.max(r,s)),n===`Space`&&(e.emergency=!0),n===`Z`&&(e.look=-1.29),n===`C`&&(e.look=1.29),n===`X`&&(e.back=!0)}e.steer=r-t;let a=this.pad;if(a){let t=e=>Math.sign(e)*n((Math.abs(e)-.12)/.88,0,1);e.steer||=t(a.axes[0]??0),e.look||=t(a.axes[2]??0)*1.38,e.gas=Math.max(e.gas,a.buttons[7]?.value??0),e.brake=Math.max(e.brake,a.buttons[6]?.value??0),e.back||=!!a.buttons[3]?.pressed}return e}clear(){this.sources.clear(),this.angle=0,this.drag=void 0,this.hud.clearKeys()}},ww={x:162,z:27},Tw=class{canvas;d;frame;observer;touches=new Map;previous;zoom=1;center={...ww};w=0;h=0;get scale(){return Math.min(this.w/1005,this.h/849)*this.zoom}constructor(e,t,r){this.canvas=e,this.d=t,this.frame=r;let i=e.parentElement,a=t=>{let n=e.getBoundingClientRect();return{x:t.clientX-n.left,y:t.clientY-n.top}},o=()=>{let[e,t]=this.touches.values();if(e)return t?{x:(e.x+t.x)/2,y:(e.y+t.y)/2,distance:Math.hypot(e.x-t.x,e.y-t.y)}:{...e,distance:0}};e.addEventListener(`pointerdown`,t=>{t.button!==0||this.touches.size>=2||(e.setPointerCapture(t.pointerId),this.touches.set(t.pointerId,a(t)),this.previous=o())}),e.addEventListener(`pointermove`,e=>{if(!this.touches.has(e.pointerId)||!this.previous)return;this.touches.set(e.pointerId,a(e));let t=o(),n=this.previous;t.distance>3&&n.distance>3&&this.magnify(t.distance/n.distance,n,!1),this.pan(t.x-n.x,t.y-n.y),this.previous=t});let s=e=>{this.touches.delete(e.pointerId),this.previous=o()};e.addEventListener(`pointerup`,s),e.addEventListener(`lostpointercapture`,s),e.addEventListener(`pointercancel`,s),e.addEventListener(`wheel`,e=>{e.ctrlKey||e.metaKey||this.zoom===1&&e.deltaY>0||(e.preventDefault(),this.magnify(Math.exp(-n(e.deltaY,-135,135)*.0037),a(e)))},{passive:!1}),e.addEventListener(`dblclick`,e=>this.magnify(1.75,a(e))),e.addEventListener(`keydown`,e=>{let t={ArrowLeft:[48,0],ArrowRight:[-48,0],ArrowUp:[0,48],ArrowDown:[0,-48]};if(e.key in t)this.pan(...t[e.key]);else if([`+`,`=`,`-`].includes(e.key))this.magnify(e.key===`-`?.625:1.6);else if(e.key===`Home`)this.reset();else return;e.preventDefault()}),i.querySelectorAll(`[data-map]`).forEach(e=>e.addEventListener(`click`,()=>{switch(e.dataset.map){case`in`:this.magnify(1.62);break;case`out`:this.magnify(1/1.62);break;case`fit`:this.reset();break;case`car`:this.zoom=Math.max(this.zoom,2.4),this.center={x:r.car.x,z:r.car.z},this.paint()}})),this.observer=new ResizeObserver(()=>this.paint()),this.observer.observe(e),this.paint()}destroy(){this.observer.disconnect()}reset(){this.zoom=1,this.center={...ww},this.paint()}magnify(e,t,r=!0){let i=this.scale;if(this.zoom=n(this.zoom*e,1,5.6),t){let e=1/i-1/this.scale;this.center.x+=(t.y-this.h/2)*e,this.center.z-=(t.x-this.w/2)*e}r&&this.paint()}pan(e,t){this.center.x-=t/this.scale,this.center.z+=e/this.scale,this.paint()}paint(){let e=this.canvas;if(this.w=e.clientWidth,this.h=e.clientHeight,!this.w||!this.h)return;let t=this.scale,r=n(devicePixelRatio,1.5,2.5),i=Math.min(387,this.h/t*.5*(this.zoom-1)),a=Math.min(447,this.w/t*.5*(this.zoom-1));this.center.x=n(this.center.x,ww.x-i,ww.x+i),this.center.z=n(this.center.z,ww.z-a,ww.z+a);let o=Math.round(this.w*r),s=Math.round(this.h*r);(e.width!==o||e.height!==s)&&(e.width=o,e.height=s);let c=e.getContext(`2d`);c.setTransform(o/this.w,0,0,s/this.h,0,0),eC(c,this.w,this.h,this.d,this.frame,!0,{...this.center,scale:t}),e.dataset.zoom=this.zoom.toFixed(2);let l=e.parentElement;l.querySelector(`[data-map=in]`).disabled=this.zoom>=5.59,l.querySelector(`[data-map=out]`).disabled=this.zoom<=1.001,l.querySelector(`[data-map=fit]`).disabled=this.zoom<=1.001}},Ew=`taichung.drive.v1`,eT={weather:{sun:`晴天`,sunset:`黃昏`,night:`夜間`,rain:`雨天`},density:{light:`稀少`,normal:`一般`,busy:`繁忙`},quality:{auto:`自動`,low:`流暢`,high:`精細`},seat:{normal:`標準`,wide:`廣角`,near:`靠前`},touch:{auto:`自動`,on:`開啟`,off:`關閉`},theme:{auto:`隨時段`,light:`淺色`,dark:`深色`}};function tT(e){let t={...un},n={},r={};try{let i=JSON.parse(e??`{}`);for(let e of Object.keys(un)){let n=i?.settings?.[e];e===`area`?Number.isInteger(n)&&n>=0&&n<ce.length&&(t.area=n):e in eT?typeof n==`string`&&Object.hasOwn(eT[e],n)&&Object.assign(t,{[e]:n}):typeof n==`boolean`&&Object.assign(t,{[e]:n})}for(let{id:e}of cn){let t=i?.scores?.[e];Number.isInteger(t)&&t>=0&&t<=100&&(n[e]=t)}for(let e of fn){let t=i?.missions?.[e];Number.isInteger(t)&&t>=1&&t<=3&&(r[e]=t)}}catch{}return{settings:t,scores:n,missions:r}}function nT(e,t,r){let i=[{power:0,hz:0,pan:0},{power:0,hz:0,pan:0}];for(let a of t){if(a.role===`parked`||a.kind===`cone`||a.kind===`person`||a.speed<=.25)continue;let{right:t,forward:o}=u(e,a),s=t*t+o*o;if(s>=1156)continue;let c=Math.sqrt(s+2),l=a.yaw-e.yaw,d=-(t*Math.sin(l)*a.speed+o*(Math.cos(l)*a.speed-e.speed))/c,f=a.kind===`bus`?1.32:a.kind===`scooter`?.91:1,p=n(a.speed/11,0,1.45),m=f*Math.sqrt(p)*n((34-c)/9,0,1)/(1+s*.038),h=(a.kind===`scooter`?910:a.kind===`bus`?328:562)*(.82+.28*p)*(r?1.18:1)*343/(343-n(d,-60,60)),g=n(t/c*1.25,-.94,.94),_=n(.5+t*.21,0,1);for(let e=0;e<2;e++){let t=m*(e===0?1-_:_);i[e].power+=t,i[e].pan+=g*t,i[e].hz+=h*t}}return i.map(({power:e,hz:t,pan:n})=>({gain:.17*Math.tanh(e*(r?1.26:1)),hz:e?t/e:510,pan:e?n/e:0}))}var rT=typeof speechSynthesis>`u`?void 0:speechSynthesis;function iT(){let e=rT?.getVoices()??[],t=e.filter(e=>e.localService),n=e=>e.find(e=>/^zh[-_](TW|Hant)/i.test(e.lang))??e.find(e=>/^zh[-_](CN|Hans)/i.test(e.lang));return n(t)??n(e)}var aT=(e,t,n,r=.08)=>e.setTargetAtTime(t,n,r),oT={emergency:`立刻煞車，穩住方向！`,sudden:`前車急煞，現在煞車！`,openingDoor:`右邊開車門，穩住方向，煞車！`,sawWalker:`有行人，先鬆油門。`,walker:`行人過街，煞車停讓。`,secondWalker:`還有行人，繼續停讓。`,turnEase:`鬆油門，注意直行車。`,turnGlide:`先鬆油門，留意路口。`,straighten:`放開轉向，順著車道回正。`,turnSpeed:`先減速。`,turnSlow:`減速，停讓直行車。`,change:`確認安全，輕點左轉。`,glide:`鬆開轉向。`,settle:`輕點右轉，回正。`,releaseSteer:`放開轉向。`,workCoast:`鬆油門，平穩滑行。`,stable:`鬆油門，注意前車。`,doorCoast:`鬆油門，注意車門。`,watchEdge:`鬆油門，注意行人。`,blind:`看右後視鏡和右側盲區。`,lookAgain:`再看一次右側。`,checkLeft:`看左側盲區。`,letBy:`左邊有車，先讓它通過。`,hold:`停穩了，保持煞車。`,exit:`保持低速，注意出口。`,in:`進格了，現在煞停。`};function sT(e){return e.controls.includes(`Space`)?`emergency`:e.controls.includes(`S`)?`brake`:e.controls.includes(`A`)||e.controls.includes(`D`)?`steer`:e.controls.includes(`W`)?`gas`:e.controls.length?`check`:`coast`}var cT=class{context;master;motor;motorNotes=[];tires;water;lowpass;exterior=[];rubber;friction;noise;siren;rumble;wind;lastKey=``;spokenAt=-60;previous;speaking;active=!1;authorized=!1;lastNote=-1;lastBlink=!1;lastDrive;voice;get voiceAvailable(){return!!this.voice&&typeof SpeechSynthesisUtterance<`u`}get speakingNow(){return!!this.speaking&&!!rT?.speaking}constructor(){this.voice=iT(),rT?.addEventListener?.(`voiceschanged`,()=>{this.voice=iT()})}unlock(e){if(this.authorized=!0,e&&window.AudioContext){if(!this.context)try{let e=this.context=new AudioContext,t=t=>{let n=e.createGain();return n.connect(t),n.gain.value=0,n},n=this.master=t(e.destination),r=this.motor=t(n);for(let n of[1,.66,.38,.21,.12]){let i=e.createOscillator();i.frequency.value=33;let a=t(r);a.gain.value=n,i.connect(a),i.start(),this.motorNotes.push(i)}let i=e.createBuffer(1,Math.round(e.sampleRate*2.65),e.sampleRate),a=i.getChannelData(0);for(let e=0;e<a.length;e++)a[e]=Math.random()*2-1;this.noise=i;let o=e.createBufferSource();o.buffer=i,o.loop=!0;let s=this.lowpass=e.createBiquadFilter();s.type=`lowpass`,this.tires=t(n),o.connect(s),s.connect(this.tires);let c=e.createBiquadFilter();c.type=`bandpass`,c.frequency.value=1650,c.Q.value=.4,this.water=t(n),o.connect(c),c.connect(this.water),o.start();let l=(t,n)=>{let r=e.createBufferSource();r.buffer=i,r.loop=!0;let a=e.createBiquadFilter();return a.type=`bandpass`,a.frequency.value=490,a.Q.value=.76,r.connect(a),a.connect(n),r.start(0,t),a};this.rubber=t(n),this.friction=l(1.96,this.rubber);let u=(r,a,o,s)=>{let c=e.createBufferSource();c.buffer=i,c.loop=!0;let l=e.createBiquadFilter();l.type=r,l.frequency.value=a,l.Q.value=o;let u=t(n);return c.connect(l),l.connect(u),c.start(0,s),u};if(this.rumble=u(`lowpass`,105,.7,.71),this.wind=u(`bandpass`,360,.55,1.53),e.createStereoPanner)for(let r of[.36,1.18]){let i=e.createStereoPanner();i.connect(n);let a=t(i);this.exterior.push({level:a,pan:i,tint:l(r,a)})}}catch{}this.context?.state===`suspended`&&this.context.resume().catch(()=>{})}}tone(e,t,n,r=0){let i=this.context;if(!i||i.state!==`running`)return;let a=i.currentTime+r,o=i.createOscillator();o.frequency.value=e;let s=i.createGain();s.gain.setValueAtTime(0,a),s.gain.linearRampToValueAtTime(n,a+.008),s.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(s),s.connect(i.destination),o.start(a),o.stop(a+t+.02)}cue(e,t){if(t)for(let t of e)if(t===`alert`)for(let e=0;e<3;e++)this.tone(853,.44,.045,e*.6),this.tone(960,.44,.045,e*.6);else t===`horn`?(this.tone(415,.42,.05),this.tone(523,.42,.04)):t===`bang`?(this.burst(.42,.36,240),this.tone(58,.55,.18)):t===`knock`?(this.tone(165,.07,.13),this.tone(150,.07,.13,.17),this.tone(160,.07,.12,.33)):t===`gust`?this.burst(1.9,.09,520,!0):t===`wind`?this.burst(2.6,.07,420,!0):t===`rumble`?this.burst(2.2,.2,85,!0):t===`brief`&&(this.tone(660,.16,.05),this.tone(880,.24,.045,.15))}burst(e,t,n,r=!1){let i=this.context;if(!i||i.state!==`running`||!this.noise)return;let a=i.currentTime,o=i.createBufferSource();o.buffer=this.noise;let s=i.createBiquadFilter();s.type=r?`bandpass`:`lowpass`,s.frequency.value=n;let c=i.createGain();c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(t,a+(r?e*.4:.006)),c.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(s),s.connect(c),c.connect(i.destination),o.start(a,Math.random()),o.stop(a+e+.05)}missionAmbience(e,t,r){let i=this.context,a=e.car,o=e.director?.active?.effects();this.rumble&&aT(this.rumble.gain,(o?.shake??0)*.34*t,r,.12),this.wind&&aT(this.wind.gain,(o?.wind??0)*.12*t,r,.25);let c=e.started?e.traffic.near.find(e=>e.siren):void 0;if(c&&!this.siren){let e=i.createOscillator();e.type=`sawtooth`;let t=i.createBiquadFilter();t.type=`lowpass`,t.frequency.value=2300;let n=i.createGain();n.gain.value=0;let r=i.createStereoPanner?.();e.connect(t),t.connect(n),r?(n.connect(r),r.connect(this.master)):n.connect(this.master),e.start(),this.siren={osc:e,level:n,pan:r}}if(this.siren){if(c){let e=n(1-s(a,c)/160,0,1);aT(this.siren.osc.frequency,r%.92<.46?960:720,r,.012),aT(this.siren.level.gain,.05*e*e*t,r,.15),this.siren.pan&&aT(this.siren.pan.pan,n(u(a,c).right/14,-.85,.85),r,.1)}else aT(this.siren.level.gain,0,r,.3)}}cancel(){this.speaking&&(this.speaking=void 0,rT?.cancel())}pause(){this.cancel(),this.active&&this.context&&this.master&&aT(this.master.gain,0,this.context.currentTime,.025),this.active=!1,this.lastKey=``,this.previous=void 0}finish(e,t){this.pause(),t&&(e?(this.tone(586,.28,.068),this.tone(880,.47,.054,.12)):(this.tone(310,.2,.09),this.tone(246,.34,.065,.11)))}narrate(e,t){if(!this.authorized||!e.settings.voice||!e.settings.coach||!rT||!this.voice||!t||typeof SpeechSynthesisUtterance>`u`){this.cancel(),this.lastKey=``,this.previous=void 0;return}let n=performance.now()/1e3,r=n-this.spokenAt,i=t.level===`danger`,a=this.previous,o=sT(t),s=a&&sT(a),c=i&&a?.level!==`danger`;if(t.key===this.lastKey&&!c&&(!e.started||r<(i?5:14)))return;let l=s!==o;if(!(c||!e.started||l&&(o===`emergency`||o===`brake`||o===`steer`||s===`gas`||s===`steer`))&&a&&((l||a.key!==t.key&&o===`check`)&&this.cancel(),r<(i?.85:t.level===`caution`?1.25:l?1.45:2.8)||this.speaking))return;this.cancel(),this.lastKey=t.key,this.previous=t,this.spokenAt=n;let u=new SpeechSynthesisUtterance((oT[t.key]??t.say).replace(`km/h`,`公里每小時`));u.lang=this.voice.lang,u.voice=this.voice,u.rate=i?1.18:1.04,u.volume=.88;let d=()=>{this.speaking===u&&(this.speaking=void 0)};u.onend=d,u.onerror=d,this.speaking=u;try{rT.speak(u)}catch{d()}}update(e,t){if(!e.settings.sound){(this.active||this.speaking)&&this.pause();return}if(e!==this.lastDrive&&(this.pause(),this.lastNote=-1,this.lastBlink=!1,this.spokenAt=-60,this.lastDrive=e),this.narrate(e,t),!this.context||!this.master||!this.water||!this.motor||!this.tires||!this.lowpass)return;let n=e.car,r=this.context.currentTime;this.active||(this.active=!0,aT(this.master.gain,.57,r,.16));for(let[e,t]of this.motorNotes.entries())aT(t.frequency,n.rpm/30*[1,2,3,4.013,6.03][e],r,.04);let i=e.weather===`rain`,a=this.speakingNow?.5:1;if(aT(this.motor.gain,(.046+n.throttle*.035)*a,r),aT(this.tires.gain,Math.min(.29,n.kmh*.004)*(i?1.25:1)*a,r),aT(this.lowpass.frequency,320+n.kmh*(i?10:6),r),aT(this.water.gain,i?.069*a:0,r),this.rubber&&this.friction&&(aT(this.rubber.gain,i?.097*n.sweepSpeed*a:0,r,.04),aT(this.friction.frequency,355+n.wipe*395+n.sweepSpeed*124,r,.033)),this.exterior.length){let t=nT(n,e.traffic.near,i);for(let[n,i]of this.exterior.entries()){let o=t[n];aT(i.pan.pan,o.pan,r,.062),aT(i.level.gain,e.started?o.gain*a:0,r,.092),aT(i.tint.frequency,o.hz,r,.082)}}this.missionAmbience(e,a,r),n.blinking!==this.lastBlink&&((n.indicator||n.hazard)&&this.tone(n.blinking?735:548,.066,.068),this.lastBlink=n.blinking);let o=e.notes.at(-1);o&&o.time!==this.lastNote&&(this.lastNote=o.time,e.settings.coach&&this.tone(440,.18,.06))}},lT={home:[`drive`,`台中駕駛模擬器`],pause:[`pause`,`已暫停`],help:[`keyboard`,`操作說明`],settings:[`settings`,`練習設定`],mode:[`drive`,`選擇駕駛模式`],map:[`map`,`台中市西區`],result:[`levels`,`本次練習`],log:[`history`,`行車紀錄`],mission:[`siren`,`突發任務`]},uT=(e,t,n=``,r=`soft`)=>`<button class="`+r+`" data-action="`+e+`">`+(n?Z(n,19):``)+t+`</button>`,dT=(e,t)=>uT(e,t+Z(`go`,20),``,`solid`),fT=(e,t,n,r)=>`<button class="menu-link" data-action="`+e+`">`+Z(t,22)+`<span><b>`+n+`</b><small>`+r+`</small></span>`+Z(`forward`,17)+`</button>`,pT=(e,t,n)=>`<div class="option-line"><div><b>`+e+`</b>`+(n?`<small>`+n+`</small>`:``)+`</div>`+t+`</div>`,mT=(e,t)=>`<div class="segmented">`+Object.entries(eT[t]).map(([n,r])=>`<button data-action="option" data-field="`+t+`" data-value="`+n+`" aria-pressed="`+(e[t]===n)+`">`+(t===`weather`?Z(n,17):``)+r+`</button>`).join(``)+`</div>`,hT=(e,t,n)=>`<button class="setting-switch" data-action="option" data-field="`+t+`" aria-label="`+n+`" role="switch" aria-checked="`+e[t]+`">`+hw(!!e[t])+`</button>`,gT=e=>lw(Math.floor(e/60))+`:`+lw(Math.floor(e%60)),_T=e=>e<1e3?Math.floor(e)+` 公尺`:(e/1e3).toFixed(2)+` 公里`;function vT(e){return`<div class="stats"><div>行駛時間<b>`+gT(e.time)+`</b></div><div>行駛距離<b>`+_T(e.car.distance)+`</b></div><div>練習得分<b>`+e.score+` <span>/ 100</span></b></div></div>`}var yT=(e,t)=>`<ol class="checks">`+e.checks.map((e,n)=>`<li`+(t?.[n]?` class="met"`:``)+`><span>`+(t?.[n]?Z(`check`,14):n+1)+`</span>`+e+`</li>`).join(``)+`</ol>`,bT=[``,`基礎`,`進階`,`挑戰`,`停車`],xT=[``,`熟悉起步與停讓`,`路口判斷、會車與視線死角`,`複合路況與突發應變`,`倒車、路邊停車與倒車入庫`];function ST(e){let t=e.weather===`sun`&&e.density===`light`&&!e.surprises,n=ce.map((t,n)=>`<button data-action="area" data-index="`+n+`" aria-pressed="`+(e.area===n)+`" class="area"><img src="`+wn(`previews/area-`+n+`.webp`)+`" alt=""><span><b>`+t.title+`</b><small>`+t.note+`</small></span><i>`+Z(`check`,14)+`</i></button>`).join(``);return`<section class="free-picker"><div class="departure"><div class="section-name"><h3>選擇出發地</h3><small>`+Z(`pin`,14)+` 台中市西區</small></div><div class="areas">`+n+`</div></div><div class="conditions"><button class="easy-pick" data-action="easy" aria-pressed="`+t+`">`+Z(`leaf`,23)+`<span><b>新手起步</b><small>晴天、車流稀少、無隨機突發狀況</small></span><i>`+(t?Z(`check`,15)+`已套用`:`套用`)+`</i></button><div class="settings-list">`+pT(`天氣與時段`,mT(e,`weather`))+pT(`車流量`,mT(e,`density`))+pT(`隨機突發狀況`,hT(e,`surprises`,`隨機突發狀況`),`行人過街、機車切入、前車急煞等。`)+`</div></div></section><footer><span>`+Z(`pin`,16)+ce[e.area].place+`</span>`+dT(`start-free`,`開始駕駛`)+`</footer>`}function CT(e,t,n){let r=0,i=cn.findIndex(e=>t[e.id]==null),a=cn.filter(e=>t[e.id]!=null).length,o=cn.map((a,o)=>{if(n&&n!==a.level)return``;let s=``;if(a.level!==r){r=a.level;let e=cn.filter(e=>e.level===a.level),n=e.filter(e=>t[e.id]!=null).length;s=`<div class="lesson-section"><b>`+bT[r]+`</b><span>`+xT[r]+`</span><small>`+n+` / `+e.length+`</small></div>`}let c=t[a.id]!=null;return s+`<button class="lesson-item" aria-pressed="`+(o===e)+`" data-action="level" data-index="`+o+`" data-id="`+a.id+`" aria-label="第 `+(o+1)+` 關 `+a.title+(c?`，已通過`:``)+`"><span>`+lw(o+1)+`</span><b>`+a.title+`</b>`+(c?`<em class="best-score">`+t[a.id]+`</em>`+Z(`checkCircle`,17):o===i?`<em class="up-next">下一關</em>`:`<i></i>`)+`</button>`}).join(``),s=cn[e],c=[0,1,2,3,4].map(e=>`<button data-action="stage" data-index="`+e+`" aria-pressed="`+(n===e)+`">`+(bT[e]||`全部`)+`</button>`).join(``);return`<div class="course-progress"><span>`+Z(`levels`,16)+`學習進度</span><span class="meter-line"><s style="width:`+Math.round(100*a/cn.length)+`%"></s></span><b>`+a+` / `+cn.length+`</b></div><div class="level-browser"><section class="lesson-index"><nav class="stage-jumps" aria-label="依練習階段篩選關卡">`+c+`</nav><div class="lesson-list" aria-label="`+(bT[n]||`全部`)+`關卡">`+o+`</div></section><div class="lesson-detail"><div class="scene-thumb"><img src="`+wn(`previews/`+s.id+`.webp`)+`" alt=""><span>`+Z(`pin`,15)+s.place+`</span><small>`+Z(s.weather,17)+eT.weather[s.weather]+`</small></div><div class="lesson-heading"><span>`+lw(e+1)+`</span><h3>`+s.title+`</h3><em>`+bT[s.level]+`</em></div><p>`+s.description+`</p>`+yT(s)+`<footer><span>`+(t[s.id]==null?bT[s.level]+`練習`:Z(`checkCircle`,16)+` 最佳 `+t[s.id]+` 分`)+`</span>`+dT(`start-level`,`開始練習`)+`</footer></div></div>`}var wT=(e,t)=>`<span class="score-ring`+(t?` good`:``)+`" style="--p:`+e+`" aria-hidden="true"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28"/><circle class="fill" cx="32" cy="32" r="28" pathLength="100"/></svg><b>`+e+`</b><small>分</small></span>`,TT=(e,t=3)=>`<span class="stars" aria-label="`+e+` 顆星">`+Array.from({length:t},(t,n)=>`<i class="`+(n<e?`on`:``)+`">`+Z(`star`,16)+`</i>`).join(``)+`</span>`,ET=e=>`<div class="real-world"><b>`+Z(`info`,16)+`真實狀況這樣做</b><ul>`+e.realWorld.map(e=>`<li>`+e+`</li>`).join(``)+`</ul></div>`;function eE(e,t){let n=e.director,r=n?.pending,i=n?.finished;if(r){let e=r.info;return`<div class="mission-hero"><span class="mission-emoji" aria-hidden="true">`+e.emoji+`</span><div><small>緊急狀況</small><h3>`+e.title+`</h3><p>`+e.tagline+`</p></div></div><p class="mission-story">`+e.story+`</p><div class="section-name"><h3>任務目標</h3>`+(t[e.id]?`<small>最佳 `+TT(t[e.id])+`</small>`:``)+`</div><ol class="checks">`+e.goals.map((e,t)=>`<li><span>`+(t+1)+`</span>`+e+`</li>`).join(``)+`</ol><footer>`+uT(`mission-skip`,`這次跳過`,`close`)+uT(`mission-go`,`開始任務`,`go`,`solid`)+`</footer>`}return i?tE(i,t):``}function tE(e,t){let n=e.outcome,r=e.info,i=n.violations.length?`<div class="mission-notes"><b>`+Z(`warning`,16)+`途中違規（扣一顆星）</b><span>`+[...new Set(n.violations)].join(`、`)+`</span></div>`:``;return`<div class="outcome `+(n.passed?`passed`:``)+`">`+Z(n.passed?`checkCircle`:`warning`,34)+`<div><small>`+r.emoji+` `+r.title+`</small><h3>`+n.title+`</h3></div>`+(n.passed?TT(n.stars):``)+`</div><p class="reason">`+n.reason+`</p>`+i+ET(r)+`<footer><div class="foot-pair">`+uT(`mission-retry`,`再挑戰一次`,`retry`)+`</div><div class="foot-pair">`+(t[r.id]?`<small class="best">最佳 `+TT(t[r.id])+`</small>`:``)+uT(`mission-done`,`繼續駕駛`,`play`,`solid`)+`</div></footer>`}function nE(e,t,n){let r=dn.find(e=>e.id===t),i=dn.map(e=>`<button class="mission-card" data-action="mission-pick" data-id="`+e.id+`" aria-pressed="`+(e.id===t)+`"><span class="mission-emoji" aria-hidden="true">`+e.emoji+`</span><span><b>`+e.title+`</b><small>`+e.tagline+`</small></span>`+(n[e.id]?TT(n[e.id]):`<i></i>`)+`</button>`).join(``),a=Object.keys(n).length;return`<section class="mission-browser"><div class="mission-switch"><div><b>突發任務模式</b><small>自由駕駛時，任務會隨機出現，考驗你在緊急情況下能不能照樣安全駕駛。也可以隨時按 Y 開關。</small></div><button class="setting-switch" data-action="missions" role="switch" aria-label="突發任務模式" aria-checked="`+e.emergency+`">`+hw(e.emergency)+`</button></div><div class="section-name"><h3>任務清單</h3><small>已完成 `+a+` / `+dn.length+`</small></div><div class="mission-grid">`+i+`</div><div class="mission-detail"><p>`+r.story+`</p><ol class="checks">`+r.goals.map((e,t)=>`<li><span>`+(t+1)+`</span>`+e+`</li>`).join(``)+`</ol><small class="trigger">`+Z(`info`,15)+`出現時機：`+r.trigger+`</small></div></section><footer><span>`+r.emoji+` `+r.title+`</span>`+dT(`mission-start`,`立即挑戰`)+`</footer>`}function rE(e,t,n){let r=cn.filter(t=>e[t.id]!=null).length,i=Object.values(t).reduce((e,t)=>e+(t??0),0),a=Math.round(100*r/cn.length),o=n>=0?cn[n]:void 0,s=dn.map(e=>`<i>`+e.emoji+`</i>`).join(``),c=(e,t,n,r,i,a,o=``)=>`<button class="mode-card `+e+`" data-action="`+e+`">`+t+`<span class="mode-card-body"><span class="mode-chip">`+Z(n,17)+r+`</span><small>`+i+`</small><span class="mode-meta">`+a+`</span>`+o+`</span></button>`;return`<section class="home"><div class="home-hero">`+uw(58)+`<div><h2 id="sheet-title" tabindex="-1">台中駕駛模擬器</h2><p>坐進駕駛座，從起步、轉彎、停車一路練到突發狀況應變。</p></div></div><div class="mode-cards">`+c(`home-lessons`,`<img src="`+wn(`previews/`+(o?.id??`pullout`)+`.webp`)+`" alt="">`,`levels`,`情境關卡`,`跟著林教練，一關學一個技巧`,`<b>`+r+`</b> / `+cn.length+` 關完成`,`<span class="meter-line"><s style="width:`+a+`%"></s></span>`)+c(`home-free`,`<img src="`+wn(`previews/area-0.webp`)+`" alt="">`,`drive`,`自由駕駛`,`選出發地、天氣和車流，自己規劃路線`,`4 個出發地 · 4 種天氣`)+c(`home-missions`,`<span class="emoji-wall" aria-hidden="true">`+s+`</span>`,`siren`,`突發任務`,`有人要生了、黑道追車、海嘯警報⋯⋯`,`<b>`+Object.keys(t).length+`</b> / `+dn.length+` 完成 · `+Z(`star`,13)+` `+i)+`</div><footer>`+(o?`<button class="solid home-next" data-action="practice">`+Z(`play`,18)+`<span><small>`+(r?`繼續學習`:`第一次開車從這裡開始`)+`</small>第 `+lw(n+1)+` 關　`+o.title+`</span>`+Z(`go`,20)+`</button>`:`<button class="solid home-next" data-action="home-free">`+Z(`drive`,18)+`<span><small>全部關卡已完成</small>挑一個地方自由駕駛</span>`+Z(`go`,20)+`</button>`)+`<div class="foot-pair">`+uT(`help`,`操作說明`,`keyboard`)+uT(`settings`,`設定`,`settings`)+uT(`escape`,`直接開車`,`car`)+`</div></footer><p class="fineprint">練習路網依台中西區街景簡化，車流、號誌與評分為模擬。實際上路請依現場標誌、標線及法規行駛，建議先由合格教練陪同練習。</p></section>`}function iE(e){let t=e.director?.active,n=t?`<div class="mission-strip"><span class="mission-emoji" aria-hidden="true">`+t.info.emoji+`</span><span><small>突發任務進行中</small><b>`+t.info.title+`</b></span>`+uT(`mission-quit`,`放棄任務`,`close`)+`</div>`:``;return`<div class="where">`+Z(`pin`,17)+e.sight.status.road.name+`　·　`+(e.trial?.info.title??`自由駕駛`)+`</div>`+n+vT(e)+`<div class="menu-grid">`+fT(`mode`,`levels`,`切換模式`,`自由駕駛與情境關卡`)+fT(`settings`,`settings`,`練習設定`,`教練、慢速與操作`)+fT(`log`,`history`,`行車紀錄`,e.notes.length?`本次有 `+e.notes.length+` 則提醒`:`查看本次駕駛表現`)+fT(`map`,`map`,`練習地圖`,e.trial?`查看目前位置`:`選擇練習目的地`)+fT(`help`,`keyboard`,`操作說明`,`鍵盤、觸控與手把`)+fT(`review`,`review`,`定格觀察`,`從另一個角度回看`)+`</div><footer><div class="foot-pair">`+uT(`home`,`主選單`,`drive`)+uT(`reset`,`重新開始`,`retry`)+`</div>`+uT(`resume`,`繼續駕駛`,`play`,`solid`)+`</footer>`}function aE(e){let t=iT(),n=(e,t)=>`<h3 class="setting-label">`+Z(e,19)+t+`</h3>`;return`<div class="preferences"><section class="settings-list">`+n(`drive`,`駕駛與觀察`)+pT(`慢速練習`,hT(e,`slow`,`慢速練習`),`操作、車流與號誌放慢到 0.6 倍，儀表仍顯示模擬車速。`)+pT(`回正輔助`,hT(e,`assist`,`回正輔助`),`直線路段放開轉向鍵時，協助車頭回正。`)+pT(`點按轉頭`,hT(e,`tapLook`,`點按轉頭`),`點一下保持左看、右看或後看。再點一次或點前窗回正。`)+pT(`側鏡來車提示`,hT(e,`sideAlert`,`側鏡來車提示`),`側後方有同向車時在鏡面亮起黃燈。提示有範圍限制，仍要轉頭確認。`)+`</section><section class="settings-list display-options">`+n(`seat`,`視野與操作`)+pT(`座艙視野`,mT(e,`seat`),`廣角可看到更多車身周圍環境，靠前可放大前方路況。`)+pT(`減少晃動`,hT(e,`steady`,`減少晃動`),`固定駕駛視線，減少路面起伏與煞車造成的晃動。`)+pT(`沉浸模式`,hT(e,`focus`,`沉浸模式`),`收起部分介面。即時教練、視角與暫停仍可用。`)+pT(`螢幕按鍵`,mT(e,`touch`),`觸控裝置可同時按住轉向和踏板。`)+`</section><section class="settings-list">`+n(`voice`,`教練與聲音`)+pT(`即時教練`,hT(e,`coach`,`即時教練`),`依照當下路況提示，俯視時標記周圍風險。`)+pT(`聲音`,hT(e,`sound`,`聲音`),`車內音效、方向燈與教練語音。`)+pT(`教練語音`,hT(e,`voice`,`教練語音`),!e.coach||!e.sound?`開啟即時教練與聲音後生效。`:t?`由瀏覽器朗讀重點提示，同時保留文字。`:`目前沒有可用的中文語音，會保留文字提示。`)+`</section><section class="settings-list">`+n(`focus`,`畫面`)+pT(`介面主題`,mT(e,`theme`),`隨時段：白天淺色，夜間自動換成深色。`)+pT(`畫質`,mT(e,`quality`),`畫面不順時選擇流暢。`)+`</section></div><footer><small>設定即時生效，儲存在這台裝置的瀏覽器。</small>`+uT(`escape`,`完成`,`check`,`solid`)+`</footer>`}function oE(){let e=[[`油門、煞車`,`W S`],[`向左、向右轉`,`A D`],[`輕踩或微調轉向`,`Shift`],[`左、右方向燈`,`Q E`],[`警示燈`,`O`],[`左看、右看`,`Z C`],[`查看車後`,`X`],[`排檔 P、R、N、D`,`1 2 3 4`],[`快速切換 D／R`,`R`],[`緊急煞車`,`Space`],[`頭燈、雨刷`,`L K`],[`第一人稱／上帝視角`,`V`],[`定格與回看`,`F`],[`放大後視鏡`,`J`],[`定格時選左、中、右鏡`,`1 2 3`],[`突發任務模式`,`Y`],[`切換即時教練`,`G`],[`開關聲音`,`U`],[`沉浸模式`,`I`],[`回看上一個、下一個時刻`,`[ ]`],[`練習地圖`,`N`],[`駕駛模式`,`M`],[`慢速練習`,`B`],[`操作說明`,`H`],[`重新開始`,`T`],[`暫停／繼續`,`Esc`]].map(([e,t])=>`<li><span>`+e+`</span><div>`+t.split(` `).map(cw).join(``)+`</div></li>`).join(``);return`<div class="tip-block">`+Z(`drive`,24)+`<p>剛開始可以選「情境關卡」的第一關：踩住煞車按 4 排入 D 檔，打左方向燈，看後視鏡並回頭確認，再短按油門。放開油門會滑行，按住煞車直到停穩。</p></div><ul class="shortcuts">`+e+`</ul><div class="details"><p><b>自排檔位</b>　P 駐車、R 倒車、N 空檔、D 前進，依序對應 1、2、3、4。車子完全停住才能排入 P 或 R；從 P 換出前要先踩住煞車。N 檔沒有動力也沒有引擎煞車，等紅燈時保持 D 檔踩住煞車即可。</p><p><b>看後視鏡</b>　點中央鏡或按 J，定格放大當時的鏡面。選左、中、右側鏡，再切俯視，比對車輛位置。查看鏡面不能取代轉頭確認盲區。</p><p><b>鍵盤與滑鼠</b>　方向鍵也能駕駛。同時按住 Shift 可以輕踩油門、輕煞或微調轉向。按住查看鍵或水平拖曳可轉頭，放開回正。上帝視角可用滾輪或 ＋／－ 縮放。</p><p><b>觸控</b>　左手轉向、右手踩踏板。可同時按住多鍵，按住踏板或轉向鍵往上滑可減輕力道，往下滑加重。按鍵上的百分比會跟著變動。碰到狀況按 `+Z(`review`,17)+` 可定格，暫停後可在練習設定開啟慢速。</p><p><b>標準手把</b>　左搖桿轉向、右搖桿轉頭。RT 油門、LT 煞車，LB／RB 打燈。A 切換 D／R，十字鍵上下移動排檔、向左開關警示燈。B 視角、X 定格、Y 後看。</p><p><b>倒車與側鏡</b>　排入 R 檔，中控改為鏡像倒車影像。藍綠、黃、紅線依目前轉向預估路徑。查看車後可放大影像。側鏡黃燈僅提示部分來車，仍要確認車後與兩側。</p><p><b>重新觀察</b>　點中央後視鏡可定格，分別放大三面鏡。回看最近約 9 秒，按時間軸兩側的跳轉鍵查看操作時刻，點 1× 可慢放。按繼續會回到定格當下。俯視圖扇形是查看方向，虛線是預估路徑，琥珀色提示附近風險。實車死角隨座位和鏡面設定而異。</p><p><b>練習路線</b>　自由駕駛時按 N，或從暫停選單進入地圖，選擇目的地。依現場標誌和號誌行駛。錯過轉彎可繼續直行，系統會重算路線。通過指定路口就算抵達，請勿停在路口上。</p><p class="fineprint">練習路網依台中西區街景簡化，車流、號誌與評分為模擬。實際上路請依現場標誌、標線及法規行駛，建議先由合格教練陪同練習。 <a href="https://168.motc.gov.tw/" target="_blank" rel="noreferrer">交通安全入口網 ↗</a></p></div><footer>`+uT(`settings`,`練習設定`,`settings`)+uT(`mode`,`選擇模式`,`levels`,`solid`)+`</footer>`}function sE(e,t){let n=t.route,r=!e.trial&&t.car===e.car&&!e.result,i=e.trial?`練習目標`:n?n.to.title:``,a=(e,t,n)=>`<button type="button" data-map="`+e+`" aria-label="`+n+`" title="`+n+`">`+Z(t,18)+`</button>`,o=`<div class="plan"><canvas id="area-map" tabindex="0" aria-label="練習區道路與你的位置，可拖曳或用方向鍵移動，加減鍵縮放，Home 回到全圖"></canvas><span class="north">↑ 北</span><div class="map-tools">`+a(`car`,`pin`,`移至我的車`)+a(`fit`,`focus`,`顯示全圖`)+a(`in`,`plus`,`放大地圖`)+a(`out`,`minus`,`縮小地圖`)+`</div></div><div class="legend"><span>▲ 你的位置</span>`+(i?`<span>● `+i+`</span>`:``)+`<small>簡化路網，僅供模擬練習</small></div>`;if(!r)return o;let s=ve.map((e,t)=>`<button data-action="destination" data-index="`+t+`" aria-pressed="`+(e===n?.to)+`">`+Z(`pin`,16)+e.title+`</button>`).join(``),c=n?n.arrived?`已通過目的路口，繼續自由練習。`:n.nodes.length?`約 `+_T(L(n,t.car))+`，通過目的路口即可，無須停車。`:`已接近練習區邊界，請先減速停妥再重新出發。`:`選一個目的地，也可以自由探索。`;return`<div class="route-pick">`+s+`</div>`+o+`<p class="fineprint">`+c+`</p><footer>`+(n?`<button class="soft" data-action="destination" data-index="-1">清除路線</button>`:`<small>轉彎以安全為先</small>`)+uT(`resume`,`繼續駕駛`,`play`,`solid`)+`</footer>`}function cE(e){let t=e.recommended;return t?`<button class="practice-pick" data-action="suggest"><img src="`+wn(`previews/`+t.id+`.webp`)+`" alt=""><span><small>建議加練 · 第 `+lw(cn.indexOf(t)+1)+` 關</small><b>`+t.title+`</b></span>`+Z(`forward`,19)+`</button>`:``}function lE(e){let t=e.history;if(t.length<4)return``;let n=t[0].time,r=Math.max(.001,t.at(-1).time-n),i=Math.max(5,Math.ceil(Math.max(...t.map(e=>e.car.kmh))/5)*5),a=e=>[8+484*(t[e].time-n)/r,48-39*t[e].car.kmh/i],o=t.map((e,t)=>a(t).map(e=>e.toFixed(2)).join(`,`)).join(` `),s=Tn(t),c=s.map(e=>{let[t,n]=a(e.index);return`<circle class="`+e.kind+`" cx="`+t+`" cy="`+n+`" r="4"/>`}).join(``),l=s.findLast(e=>e.kind===`risk`)??s.findLast(e=>e.kind===`brake`)??s.at(-1),u=l?l.label+` · `+gT(t[l.index].time):``,d=[[`risk`,`提醒`],[`brake`,`煞車`],[`stop`,`停穩`],[`look`,`觀察`],[`drive`,`操作`]].filter(([e])=>s.some(t=>t.kind===e)).map(([e,t])=>`<i class="`+e+`">`+t+`</i>`).join(``);return`<div class="record-strip"><span>`+Z(`history`,17)+`近 `+r.toFixed(1)+` 秒車速<b>`+u+`</b><button type="button" data-action="review" aria-label="回看這段駕駛操作">回看 `+Z(`forward`,15)+`</button></span><button class="trace-chart" data-action="review-point" data-time="`+t[l?.index??0].time+`" aria-label="點選車速曲線，或用方向鍵選擇時刻，再按 Enter 回看"><span class="scale"><i>`+i+`</i><i>0</i></span><svg viewBox="0 0 500 57" aria-hidden="true" preserveAspectRatio="none"><path class="trace-zero" d="M8 48H492"/><path class="trace-max" d="M8 9H492"/><polygon points="8,48 `+o+` 492,48"/><polyline points="`+o+`"/>`+c+`<line y1="4" y2="52" stroke="#ebf3fb" stroke-width="1.6" visibility="hidden"/></svg></button><div class="trace-key"><span>km/h</span>`+d+`</div></div>`}function uE(e,t){let n=t.history,r=n[0].time,i=n.at(-1).time,a=e.querySelector(`line`),o=e.querySelector(`svg`),s=e.parentElement.querySelector(`b`),c=s.textContent,l=Tn(n),u=n.findIndex(t=>t.time===Number(e.dataset.time));function d(t){u=Math.max(0,Math.min(t,n.length-1));let o=n[u],c=o.time,d=String(8+484*(c-r)/(i-r));a.setAttribute(`x1`,d),a.setAttribute(`x2`,d),a.setAttribute(`visibility`,`visible`),s.textContent=(l.find(e=>e.index===u)?.label??Math.round(o.car.kmh)+` km/h`)+` · `+gT(c),e.dataset.time=String(c),e.setAttribute(`aria-label`,`從 `+s.textContent+` 回看，按左右鍵微調`)}let f=e=>{let t=o.getBoundingClientRect(),a=r+(i-r)*((e.clientX-t.left)/t.width*500-8)/484,s=e=>Math.abs(a-n[e].time),c=l.reduce((e,t)=>e<0||s(t.index)<s(e)?t.index:e,-1);if(c>=0&&s(c)<(i-r)*(e.type===`click`?10:6)/t.width)d(c);else{let e=n.findIndex(e=>e.time>=a);d(e<0?n.length-1:e>0&&s(e-1)<s(e)?e-1:e)}};e.addEventListener(`pointermove`,f),e.addEventListener(`click`,e=>{e.detail&&f(e)}),e.addEventListener(`focus`,()=>d(u));let p=()=>{a.setAttribute(`visibility`,`hidden`),s.textContent=c};e.addEventListener(`blur`,p),e.addEventListener(`pointerleave`,()=>{e.matches(`:focus-visible`)||p()}),e.addEventListener(`keydown`,e=>{(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&(e.preventDefault(),d(u+(e.key===`ArrowLeft`?-1:1)))})}function dE(e){let t=e.trial,n=e.result,r=t&&t.info===cn.at(-1),i=e.director?.finished,a=i?`<div class="mission-strip failed"><span class="mission-emoji" aria-hidden="true">`+i.info.emoji+`</span><span><small>突發任務失敗</small><b>`+i.info.title+`</b></span></div>`:``;return`<div class="outcome `+(n.passed?`passed`:``)+`">`+wT(e.score,n.passed)+`<div><small>`+(t?lw(cn.indexOf(t.info)+1)+`　`+t.info.title:`自由駕駛`)+`</small><h3>`+Z(n.passed?`checkCircle`:`warning`,24)+n.title+`</h3></div></div><p class="reason">`+n.reason+`</p>`+a+vT(e)+lE(e)+(t?yT(t.info,t.done):``)+(i?ET(i.info):``)+(t?`<div class="tip-block feedback"><img src="`+wn(`textures/coach.webp`)+`" alt=""><p><b>`+(n.passed?`林教練的提醒`:`下一次試試看`)+`</b>`+t.info.tip+`</p></div>`:cE(e))+`<footer><div class="foot-pair">`+(e.history.length<4?uT(`review`,`回看`,`play`):``)+(r&&n.passed?``:uT(`mode`,`選關`,`levels`))+`</div><div class="foot-pair">`+uT(`reset`,`再試一次`,`retry`,n.passed?`soft`:`solid`)+(n.passed?dT(r?`mode`:`next`,r?`關卡總覽`:`下一關`):``)+`</div></footer>`}function fE(e){let t=e.notes.slice().reverse().map(e=>`<li><time>`+gT(e.time)+`</time><div><b>`+e.title+`</b><p>`+e.detail+`</p></div><span>−`+e.cost+`</span></li>`).join(``);return vT(e)+lE(e)+cE(e)+(t?`<ul class="note-list">`+t+`</ul>`:`<div class="empty-log">`+Z(`checkCircle`,35)+`<b>本次尚無扣分紀錄</b></div>`)+`<p class="fineprint">最多顯示本次最近 50 則提醒。得分反映練習中偵測到的狀況，無法評定實際駕駛能力。</p><footer>`+(e.history.length<4?uT(`review`,`行車回看`,`history`):`<span></span>`)+uT(`resume`,`繼續駕駛`,`play`,`solid`)+`</footer>`}var pE=class{sheet=Q(`sheet`);page;trail=[];map;draft;tab=`free`;levelFilter=0;scores;stars;levelIndex=0;next=-1;missionId=`labor`;constructor(e,t,n,r){this.scores=t,this.stars=n,this.draft={...e};let i=()=>{let e=this.sheet.querySelector(`.lesson-list`);for(let t of[this.sheet,e])t&&(t.classList.toggle(`can-up`,t.scrollTop>3),t.classList.toggle(`can-down`,t.scrollTop+t.clientHeight<t.scrollHeight-3))};this.sheet.addEventListener(`scroll`,i,{capture:!0,passive:!0}),new ResizeObserver(i).observe(this.sheet),this.sheet.addEventListener(`cancel`,e=>{e.preventDefault(),r()}),this.sheet.addEventListener(`close`,()=>{this.page&&!this.sheet.open&&this.sheet.showModal()}),this.sheet.addEventListener(`click`,e=>{if(e.target!==this.sheet)return;let t=this.sheet.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&r()})}accept(e){Object.assign(e,{...this.draft,emergency:e.emergency})}refresh(e,t){if(!this.page)return;let n=this.sheet.scrollTop;this.draw(e,t),this.sheet.scrollTop=n}close(){this.map?.destroy(),this.map=void 0,this.sheet.close(),this.trail=[],this.page=void 0,delete document.body.dataset.modal,document.activeElement?.blur?.()}back(e,t){let n=this.trail.pop();n?(this.page=n,this.draw(e,t)):e.result?this.open(`result`,e,t):this.close()}openTab(e,t,n){this.open(`mode`,t,n),this.tab=e,e===`lessons`&&(this.levelIndex=this.next>=0?this.next:this.levelIndex),this.draw(t,n)}open(e,t,n){this.page&&this.page!==e&&this.trail.push(this.page),(e===`result`||e===`home`)&&(this.trail=[]),e===`home`&&(this.next=cn.findIndex(e=>this.scores[e.id]==null)),e===`mode`&&(this.levelFilter=0,this.tab===`missions`&&this.page||(this.tab=t.trial?`lessons`:`free`),this.draft={...t.settings},this.levelIndex=t.trial?cn.indexOf(t.trial.info):Math.max(0,cn.findIndex(e=>this.scores[e.id]==null))),this.page=e,this.draw(t,n)}select(e,t,n,r){let{field:i,value:a,index:o}=t.dataset;if(e===`suggest`&&n.recommended&&this.page){this.trail.push(this.page),this.draft={...n.settings},this.page=`mode`,this.tab=`lessons`,this.levelFilter=0,this.levelIndex=cn.indexOf(n.recommended),this.draw(n,r);return}if(e===`easy`)Object.assign(this.draft,{weather:`sun`,density:`light`,surprises:!1});else if(e===`stage`){let e=Number(o);if(this.levelFilter=e,e&&cn[this.levelIndex]?.level!==e){let t=cn.findIndex(t=>t.level===e&&this.scores[t.id]==null);this.levelIndex=t<0?cn.findIndex(t=>t.level===e):t}}else if(e===`option`&&i){let e=this.page===`mode`?this.draft:n.settings;Object.assign(e,{[i]:a??!e[i]})}else e===`area`?this.draft.area=Number(o):e===`level`?this.levelIndex=Number(o):e===`mission-pick`?this.missionId=t.dataset.id:(e===`free-tab`||e===`lessons-tab`||e===`missions-tab`)&&(this.tab=e===`free-tab`?`free`:e===`lessons-tab`?`lessons`:`missions`);let s=t.closest(`div`)?.scrollTop??0,c=t.matches(`:focus-visible`),l=this.sheet.scrollTop;this.draw(n,r);let u=t.dataset.id,d=this.sheet.querySelector(`[data-action="`+e+`"]`+(i?`[data-field="`+i+`"]`:``)+(a?`[data-value="`+a+`"]`:``)+(o?`[data-index="`+o+`"]`:``)+(u?`[data-id="`+u+`"]`:``));c&&d?.focus({preventScroll:!0}),e===`level`&&d?.parentElement&&(d.parentElement.scrollTop=s),this.sheet.scrollTop=e.endsWith(`-tab`)?0:l}draw(e,t){let n=this.page,[r,i]=lT[n],a=this.trail.length>0,o=n===`result`||n===`mission`?``:uT(`escape`,``,a?`back`:`close`,`sq close`),s=n===`home`?``:`<header>`+(a?o:``)+`<h2 id="sheet-title" tabindex="-1">`+(a?``:Z(r,24))+i+`</h2>`+(a?``:o)+`</header>`,c=``;switch(n){case`home`:c=rE(this.scores,this.stars,this.next);break;case`pause`:c=iE(e);break;case`mode`:c=`<nav class="tabs" aria-label="練習模式"><button data-action="free-tab" aria-pressed="`+(this.tab===`free`)+`">`+Z(`drive`,20)+`自由駕駛</button><button data-action="lessons-tab" aria-pressed="`+(this.tab===`lessons`)+`">`+Z(`levels`,20)+`情境關卡<small>`+Object.keys(this.scores).length+` / `+cn.length+`</small></button><button data-action="missions-tab" aria-pressed="`+(this.tab===`missions`)+`">`+Z(`siren`,20)+`突發任務<small>`+Object.keys(this.stars).length+` / `+dn.length+`</small></button></nav>`+(this.tab===`lessons`?CT(this.levelIndex,this.scores,this.levelFilter):this.tab===`missions`?nE(e.settings,this.missionId,this.stars):ST(this.draft));break;case`mission`:c=eE(e,this.stars);break;case`settings`:c=aE(e.settings);break;case`help`:c=oE();break;case`log`:c=fE(e);break;case`result`:c=dE(e);break;case`map`:c=sE(e,t)}this.sheet.dataset.page=n,document.body.dataset.modal=n,this.map?.destroy(),this.map=void 0,this.sheet.innerHTML=s+`<div class="sheet-body">`+c+`</div>`;let l=this.sheet.querySelector(`.close`);l&&l.setAttribute(`aria-label`,a?`返回`:`關閉`),this.sheet.open||this.sheet.showModal();let u=this.sheet.querySelector(`.trace-chart`);u&&uE(u,e),n===`map`&&(this.map=new Tw(Q(`area-map`),e,t)),this.sheet.scrollTop=0;let d=this.sheet.querySelector(`.lesson-item[aria-pressed="true"]`);if(d?.parentElement){let e=d.parentElement,t=d.offsetTop-e.offsetTop;e.scrollTop=t+d.offsetHeight+8<=e.clientHeight?0:Math.max(0,t+(d.offsetHeight-e.clientHeight)/2),e.scrollLeft=Math.max(0,d.offsetLeft-e.offsetLeft+(d.offsetWidth-e.clientWidth)/2)}this.sheet.dispatchEvent(new Event(`scroll`)),Q(`sheet-title`).focus({preventScroll:!0})}},mE=function(){try{return tT(localStorage.getItem(Ew))}catch{return tT(null)}}(),{settings:hE,scores:gE,missions:_E}=mE,$=new Cn(hE),vE=new cT,yE=new bw;yE.suggestion=cn.findIndex(e=>gE[e.id]===void 0);var bE=new pE(hE,gE,_E,()=>CD(`escape`)),xE=new WeakSet,SE,CE,wE,TE=!0,EE=-1,eD=0,tD=0,nD=!1,rD=!0,iD=1/90,aD=Q(`world`),oD=matchMedia(`(pointer:coarse)`),sD=()=>SE?$.history[SE.index]:$.frame,cD=()=>!!bE.page||!!SE||!!$.result;function lD(){!function(e){try{return localStorage.setItem(Ew,JSON.stringify(e)),!0}catch{return!1}}(mE)&&rD&&(rD=!1,yE.message(`瀏覽器限制儲存，這次練習仍可繼續。`,`info`,4500))}function uD(){CE.touch=hE.touch===`on`||hE.touch===`auto`&&(oD.matches||innerWidth<760),CE.seat=hE.seat,wE&&(wE.tapLook=hE.tapLook),document.body.classList.toggle(`touch`,CE.touch)}function dD(){uD(),CE.quality===hE.quality?CE.resize():CE.setQuality(hE.quality),TE=!0}function fD(){wE?.clear(),vE.pause(),eD=0,EE=-1,TE=!0}function pD(e){SE&&(SE.playing=!1),fD(),bE.open(e,$,sD())}function mD(e){fD(),yE.suggestion=-1,SE=void 0,bE.close(),$=new Cn(hE,e,e?816:Math.floor(Math.random()*1e5)+5),CE.mode=`inside`,CE.lens=void 0,CE.zoom=1,Q(`toast`).hidden=!0,e||yE.message($.sight.status.road.name+`出發。踩住煞車按 4 排入 D 檔，確認安全再起步。`,`pin`,3200)}function hD(e=!1,t){if(fD(),CE.lens=void 0,bE.close(),$.lastRecord===$.time&&$.history.pop(),$.record(),CE.review=nr($.history),SE=En($.history,e&&(!!$.result||t!=null)),t!=null&&Number.isFinite(t)){let e=$.history.findIndex(e=>e.time>=t);SE.index=e<0?$.history.length-1:e}Q(`toast`).hidden=!0,tD=0,e&&(CE.mode=`above`)}function gD(){fD(),SE=void 0,CE.lens=void 0,yE.cues.active=void 0,$.result&&pD(`result`)}function _D(){let e=$.result,t=$.trial?.id;t&&e.passed&&(gE[t]=Math.max($.score,gE[t]??0),lD()),vE.finish(e.passed,hE.sound),pD(`result`)}function vD(){let e=$.director?.finished;if(e&&!xE.has(e)){xE.add(e);let t=e.outcome;t.passed&&t.stars>(_E[e.id]??0)&&(_E[e.id]=t.stars,lD()),vE.finish(t.passed,hE.sound)}else $.director?.pending&&vE.cue([`brief`],hE.sound);pD(`mission`)}function yD(e){let t=$.director;if(!t)return;let n=t.finished?.id;e===`go`?t.accept($):e===`skip`?t.skip($):t.dismiss($),e===`retry`&&n&&t.force($,n,2),bE.close(),fD(),e===`retry`&&yE.message(`準備再挑戰：繼續行駛，任務很快就會出現`,`siren`,2600)}function bD(e){$.trial||$.result?mD():(bE.close(),fD()),$.director?.abort($),$.director?.force($,e,$.started?2:0),yE.message($.car.gear===`P`?(CE.touch?`踩住煞車再點 D`:`踩住煞車按 4`)+` 排入 D 檔，開始行駛後任務就會出現`:`繼續行駛，任務很快就會出現`,`siren`,3400)}function xD(){hE.emergency=!hE.emergency,lD(),hE.emergency&&$.director?.arm($,4),yE.message($.trial?`突發任務模式已`+(hE.emergency?`開啟，回到自由駕駛後生效`:`關閉`):hE.emergency?`突發任務模式已開啟：行駛中隨時可能發生緊急狀況`:`突發任務模式已關閉`+($.director?.active?`，進行中的任務仍會完成`:``),`siren`,2600),bE.page&&bE.refresh($,sD())}var SD=[`home`,`pause`,`mode`,`map`,`help`,`settings`,`log`];function CD(e,t){if(!nD)return;TE=!0;let r=$.car;if(e===`escape`&&bE.page===`mission`)yD($.director?.pending?`skip`:`done`);else if(e===`mission-go`||e===`mission-skip`||e===`mission-done`||e===`mission-retry`)yD(e.slice(8));else if(e===`missions`)xD();else if(e===`mission-start`)bD(bE.missionId);else if(e===`mission-quit`)$.director?.abort($),bE.close(),fD(),yE.message(`已放棄這次任務`,`siren`,1800);else if(e===`escape`)bE.page?(bE.back($,sD()),fD()):CE.lens?CE.lens=void 0:SE?gD():pD(`pause`);else if(e===`resume`)bE.close(),SE?gD():fD();else if(e===`reset`)mD($.trial?.id);else if(e===`practice`){let e=bE.page===`home`?bE.next:yE.suggestion;e>=0&&mD(cn[e].id)}else if(e===`home-lessons`||e===`home-free`||e===`home-missions`)bE.openTab(e===`home-lessons`?`lessons`:e===`home-free`?`free`:`missions`,$,sD());else if(e===`next`&&$.trial){let e=cn[cn.indexOf($.trial.info)+1];e?mD(e.id):pD(`mode`)}else if(e===`review-point`)hD(!0,Number(t?.dataset.time));else if(e===`review`)hD(!0);else if(SD.includes(e)){if(SE&&$.result&&e===`pause`){gD();return}pD(e)}else if(bE.page)e===`destination`&&bE.page===`map`&&!SE&&!$.trial?($.setDestination(ve[Number(t?.dataset.index)]),bE.open(`map`,$,$.frame)):e===`start-free`?(bE.accept(hE),lD(),mD()):e===`start-level`?mD(cn[bE.levelIndex].id):t&&(bE.select(e,t,$,sD()),bE.page===`settings`&&([`quality`,`touch`,`seat`,`tapLook`].includes(t.dataset.field??``)&&dD(),t.dataset.field===`sound`&&hE.sound&&vE.unlock(!0),lD()));else{if(e.startsWith(`digit`)){let t=Number(e.slice(5));if(SE){if(t>3)return;e=[`mirrorLeft`,`mirrorRear`,`mirrorRight`][t-1]}else e=`gear`+ue[t-1]}if(e===`mirrors`||e===`mirrorLeft`||e===`mirrorRear`||e===`mirrorRight`){if(e===`mirrors`&&CE.lens){CE.lens=void 0;return}SE||hD(),CE.mode=`inside`,CE.lens=e===`mirrorLeft`?`left`:e===`mirrorRight`?`right`:`rear`}else if(e===`recenter`)wE.recenter();else if(e===`focusMode`)hE.focus=!hE.focus,lD(),yE.message(hE.focus?`沉浸模式已開啟，點右上角可恢復介面`:`已恢復完整介面`,`inside`,1800);else if(e===`fullscreen`)(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>yE.message(`無法切換全螢幕，可使用瀏覽器選單。`));else if(e===`coach`)hE.coach=!hE.coach,hE.coach||vE.pause(),lD();else if(e===`sound`)hE.sound=!hE.sound,hE.sound?vE.unlock(!0):vE.pause(),lD(),yE.message(hE.sound?`已開啟聲音`:`已靜音`,hE.sound?`sound`:`muted`,1100);else if(e===`pace`)hE.slow=!hE.slow,lD(),yE.message(hE.slow?`慢速練習 0.6×，車流與號誌同步放慢`:`已恢復正常速度`,`pace`,2e3);else if(e===`view`)CE.lens=void 0,CE.mode=CE.mode===`inside`?`above`:`inside`;else if(e===`freeze`||e===`continue`)SE?gD():hD();else if(e===`plus`||e===`minus`)CE.mode===`above`&&(CE.zoom=n(CE.zoom*(e===`plus`?.81:1/.81),.5,1.9));else if(SE){if(e===`live`&&(SE.index=$.history.length-1,SE.playing=!1,tD=0),e===`rate`&&(SE.rate=SE.rate===1?.5:1),e===`previousMoment`||e===`nextMoment`){let{index:t,events:n}=SE,r=e===`previousMoment`,i=r?n.findLast(e=>e.index<t):n.find(e=>e.index>t);SE.index=i?.index??(r?0:$.history.length-1),SE.playing=!1,tD=0}e===`playback`&&$.history.length>1&&(SE.index===$.history.length-1&&(SE.index=0),SE.playing=!SE.playing,tD=0)}else if(!$.result)switch(e){case`gear`:case`gearUp`:case`gearDown`:case`gearP`:case`gearR`:case`gearN`:case`gearD`:{let t=ue.indexOf(r.gear);wD(e===`gear`?r.gear===`R`?`D`:`R`:e===`gearUp`?ue[Math.max(0,t-1)]:e===`gearDown`?ue[Math.min(3,t+1)]:e.slice(4));break}case`hazard`:r.toggleHazard(),yE.message(r.hazard?`警示燈已開啟`:`警示燈已關閉`,`warning`,1200);break;case`blinkL`:case`blinkR`:r.signal(e===`blinkL`?-1:1,$.time);break;case`headlight`:r.headlights=!r.headlights,yE.message(`頭燈已`+(r.headlights?`開啟`:`關閉`),`headlight`,1200);break;case`wiper`:r.wipers=!r.wipers,yE.message(`雨刷已`+(r.wipers?`開啟`:`關閉`),`wiper`,1200)}}}function wD(e){let t=$.car,n=wE.read(),r=t.shift(e,$.time,n.brake>.05||n.emergency||t.brake>.1);r!==`same`&&(r===`brake`?yE.message(CE.touch?`先按住「煞車」不放，再點 `+e+` 換出 P 檔`:`先踩住煞車（S）再從 P 檔換出`,`car`,2200):r===`moving`?yE.message(e===`P`?`車子完全停穩後才能排入 P 檔`:`請先煞車停穩，再排入 `+e+` 檔`,`car`,1800):e===`R`&&hE.coach?Q(`toast`).hidden=!0:yE.message({P:`P 檔，車輛已駐車`,R:`R 檔，請先查看車後`,N:`N 檔，沒有動力，踩油門只會空轉`,D:`D 檔，準備前進`}[e],`car`,1600))}function TD(){fD(),$.started&&!cD()&&nD&&pD(`pause`),SE&&(SE.playing=!1)}function ED(e){if(!nD)return;let t=EE<0?0:n((e-EE)/1e3,0,.12);EE=e,wE.pollPad();let r=TE;if(!bE.page){if(SE){if(SE.playing){tD+=t*SE.rate;let e=$.history;for(;SE.index<e.length-1;){let t=e[SE.index+1].time-e[SE.index].time;if(tD<t)break;tD-=t,SE.index++,r=!0}SE.index===e.length-1&&(SE.playing=!1)}}else if(!$.result){let e=wE.read();if(!cD()){eD+=t*(hE.slow?.6:1);let n=$.time,i=Math.floor($.car.glassTime*30),a=$.car.blinking;for(;eD>=iD;){if($.step(iD,e),!$.started&&($.car.indicator||$.car.hazard)&&($.car.blinkTime+=iD),eD-=iD,$.result){_D();break}if($.director?.pending||$.director?.finished){vD();break}}let o=$.director?.active;o?.sounds.length&&vE.cue(o.sounds.splice(0),hE.sound),r||=$.time!==n||$.car.blinking!==a||Math.floor($.car.glassTime*30)!==i,$.started&&t>0&&CE.sample(t)}}}let i=sD();(r||TE)&&CE.render($,i,TE),yE.voiceAvailable=vE.voiceAvailable,yE.speaking=vE.speakingNow,yE.update($,i,CE,SE),cD()||vE.update($,yE.active),TE=!1,requestAnimationFrame(ED)}function eO(e){nD=!1,vE.pause(),bE.close(),document.body.classList.remove(`ready`),Q(`loading`).hidden=!1,Q(`load-track`).hidden=!0,dw(`load-text`,e),Q(`reload`).hidden=!1,Q(`reload`).onclick=()=>location.reload()}(async function(){aD.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),eO(`3D 畫面暫時中斷，請重新載入。可以在練習設定中將畫質改為流暢。`)}),await document.fonts.load(`700 18px "Local TC"`).catch(()=>{}),(CE=new ow(aD,Q(`labels`))).enableStudy(Q(`mirror-canvas`)),uD(),await CE.setup($,(e,t)=>{Q(`load-progress`).style.width=e+`%`,dw(`load-text`,t)}),wE=new Cw(yE,CD,()=>vE.unlock(hE.sound),cD),wE.tapLook=hE.tapLook,document.addEventListener(`fullscreenchange`,dD),Q(`seek`).addEventListener(`input`,e=>{SE&&(SE.playing=!1,tD=0,SE.index=n(Number(e.target.value),0,$.history.length-1),TE=!0)});let e=new ResizeObserver(()=>{(CE.w!==aD.clientWidth||CE.h!==aD.clientHeight)&&dD();let e=SE?Math.max(0,aD.getBoundingClientRect().bottom-Q(`inspect`).getBoundingClientRect().top):0;e!==CE.playbackHeight&&(CE.playbackHeight=e,TE=!0)});e.observe(aD),e.observe(Q(`inspect`)),window.addEventListener(`resize`,dD),oD.addEventListener(`change`,dD),window.addEventListener(`blur`,TD),document.addEventListener(`visibilitychange`,()=>{document.hidden&&TD()}),yE.update($,$.frame,CE),document.body.classList.add(`ready`),setTimeout(()=>{nD&&(Q(`loading`).hidden=!0)},500),nD=!0,pD(`home`),requestAnimationFrame(ED),setTimeout(()=>{for(let e of[...cn.map(e=>e.id),`area-0`,`area-1`,`area-2`,`area-3`]){let t=new Image;t.src=wn(`previews/`+e+`.webp`)}},280)})().catch(e=>{console.error(e),eO(/WebGL/i.test(String(e))?`需要支援 WebGL 2。請使用較新的瀏覽器並開啟硬體加速。`:`街景載入失敗。請確認資源完整後再試一次。`)});