/**
 * The optical bench. Fourteen rays, one per plant, cross without agreeing until one block
 * of glass gives them the same direction; three beams leave it, one per product.
 * Works in CSS pixels, with y growing downwards.
 */
export const benchFragment = /* glsl */ `
uniform vec2 uRes;
uniform float uPx, uP, uTime;
uniform vec4 uSlab;   // x0 y0 x1 y1
uniform vec4 uLand;   // x of the three beams, and y where they land
uniform vec4 uText;   // block of text the rays must respect
uniform vec3 uSel;    // strength of each beam
out vec4 o;

float hash(float n){ return fract(sin(n*91.345)*47453.5453); }
float hash2(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float seg(vec2 p, vec2 a, vec2 b, out float k){ vec2 v=b-a; k=clamp(dot(p-a,v)/dot(v,v),0.,1.); return length(p-a-v*k); }
float ray(float d, float w){ return exp(-d*d/(w*w)) + .30*exp(-d/(w*5.)) + .07*exp(-d/(w*26.)); }

void main(){
  vec2 V=uRes/uPx, p=vec2(gl_FragCoord.x, uRes.y-gl_FragCoord.y)/uPx;
  vec3 petrol=vec3(.30,.66,.82), sand=vec3(1.,.80,.55);
  float x0=uSlab.x, x1=uSlab.z, y0=uSlab.y, y1=uSlab.w;
  float glassOn=smoothstep(.26,.44,uP), out3=smoothstep(.62,.84,uP);
  vec3 c=vec3(0);
  bool inside=p.x>x0&&p.x<x1&&p.y>y0&&p.y<y1;

  for(int i=0;i<14;i++){
    float f=float(i), k;
    float al=smoothstep(0.,1.,clamp((uP-.30-f*.008)/.22,0.,1.));
    float xi=mix(x0,x1,(f+.5)/14.);
    float drift=sin(uTime*(.10+.08*hash(f+3.))+f*2.4)*.05;
    vec2 a=mix(vec2(V.x*(hash(f+1.)*1.5-.25+drift),-30.), vec2(xi,-30.), al);
    vec2 b=mix(vec2(V.x*(hash(f+20.)*1.5-.25-drift),V.y+30.), vec2(xi,y0), al);
    float d=seg(p,a,b,k);
    float own=.45+.55*hash(f+7.);
    float I=mix(own*.55,.75,al)*(.8+.2*sin(k*9.-uTime*1.6+f*1.7));
    vec3 hue=mix(mix(petrol,mix(vec3(.12,.34,.62),sand*.75,hash(f+11.)),.75),petrol,al);
    if(!(inside&&al>.5)) c+=hue*ray(d,1.25)*I;
    // within the glass each ray bends towards its product
    if(al>.98){
      float g=floor(f*3./14.), lx=g<1.?uLand.x:g<2.?uLand.y:uLand.z;
      float e=smoothstep(.5,.72,uP);
      vec2 q=vec2(mix(xi,lx+(f-(g+.5)*14./3.+.5)*5.,e),y1);
      float d2=seg(p,vec2(xi,y0),q,k);
      if(inside) c+=petrol*ray(d2,1.1)*.8*mix(.6,1.,g<1.?uSel.x:g<2.?uSel.y:uSel.z);
    }
  }
  vec2 tq=max(abs(p-(uText.xy+uText.zw)*.5)-(uText.zw-uText.xy)*.5,0.);
  c*=mix(.13,1.,smoothstep(0.,110.,length(tq)));
  // three beams
  for(int j=0;j<3;j++){
    float lx=j==0?uLand.x:j==1?uLand.y:uLand.z, s=j==0?uSel.x:j==1?uSel.y:uSel.z;
    float reach=mix(y1,uLand.w,out3), t=(p.y-y1)/max(uLand.w-y1,1.);
    if(p.y>y1&&p.y<reach+60.){
      float w=mix(13.,30.+16.*s,clamp(t,0.,1.));
      float d=abs(p.x-lx);
      float body=smoothstep(w,w*.35,d)*(1.-.45*t)*smoothstep(reach,reach-10.,p.y);
      float hair=exp(-pow(abs(d-w*.72)/1.6,2.))*smoothstep(reach,reach-10.,p.y);
      c+=petrol*(body*.62+hair*.35)*mix(.28,1.25,s)*out3;
      vec2 e=(p-vec2(lx,uLand.w))/vec2(w*1.7,5.);
      c+=mix(petrol,vec3(.9,.98,1.),.35)*exp(-dot(e,e))*mix(.35,1.6,s)*smoothstep(.8,1.,out3);
    }
  }
  // the block of glass
  if(glassOn>0.){
    vec2 h=vec2(x1-x0,y1-y0)*.5, q=abs(p-vec2(x0+x1,y0+y1)*.5)-h;
    float d=max(q.x,q.y);
    if(d<0.){
      float v=(p.y-y0)/(y1-y0);
      c*=mix(1.,.55,glassOn);
      c+=vec3(.02,.075,.11)*glassOn*(1.2-v);
      c+=petrol*glassOn*(exp(d/2.)*.55+exp(d/9.)*.10);
      c+=sand*glassOn*.35*exp(-(p.y-y0)/1.5)*(.4+.6*sin(p.x*.012+1.)*sin(p.x*.012+1.));
    } else c+=petrol*glassOn*.10*exp(-d/22.);
  }
  c+=vec3(.0002,.0018,.0042);
  c=1.-exp(-c*1.25);
  c=pow(c,vec3(1./2.2));
  c+=(hash2(gl_FragCoord.xy+fract(uTime)*61.)-.5)*.028;
  o=vec4(c,1);
}`;
