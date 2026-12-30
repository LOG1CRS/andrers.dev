/**
 * The hall. One light, one word of glass, one concrete room.
 *
 * The light crosses the glass and lands on the concrete as the NEXT word. Everything is
 * traced in one pass: the room is analytic, the glass is an extruded distance field.
 */
export const hallFragment = (q: { fog: number; dispersion: boolean; reflection: boolean }) => /* glsl */ `
#define FOG ${q.fog}
${q.dispersion ? "#define DISPERSION" : ""}
${q.reflection ? "#define REFLECTION" : ""}

uniform vec2 uRes;
uniform float uTime;
uniform vec3 uCam, uLook, uLight;
uniform float uFov;
uniform vec2 uHalf;     // half size of the texture block, world units
uniform vec2 uGlass;    // centre of the glass
uniform float uFloor;
uniform float uMorph;   // glass0 -> glass1, cast0 -> cast1
uniform float uBlur;    // how far the projection is from focus
uniform float uPower;   // strength of the projection
uniform float uSolid;   // 0 no glass, 1 glass present
uniform float uWarm;    // hidden detail
uniform sampler2D tGlass0, tGlass1, tCast0, tCast1;
out vec4 o;

const float WALL = -6.;
const float DEPTH = .2;

float hash(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }

float field(sampler2D a, sampler2D b, vec2 p){
  vec2 q = clamp(p, -uHalf*.985, uHalf*.985);
  vec2 uv = q/(2.*uHalf)+.5;
  float d = uMorph <= .001 ? texture(a,uv).r : uMorph >= .999 ? texture(b,uv).r
          : mix(texture(a,uv).r, texture(b,uv).r, uMorph);
  return d + length(p-q);
}
float castField(vec2 p){ return field(tCast0, tCast1, p); }
float glassField(vec2 p){ return field(tGlass0, tGlass1, p) + (1.-uSolid)*.3; }

// where the light that reaches P crossed the plane of the glass
vec2 through(vec3 P){ float s = uLight.z/(uLight.z-P.z); return uLight.xy+(P.xy-uLight.xy)*s-uGlass; }

const vec3 PETROL = vec3(.30,.66,.82);
vec3 tint(){ return mix(PETROL, vec3(1.,.74,.42), uWarm); }

float shaft(vec3 P){
  if (P.z > -.05) return 0.;
  float d = castField(through(P));
  float w = .03 + uBlur*.5;
  return smoothstep(w,-w,d) * uPower;
}

// light focused by the glass on a surface at P
vec3 focused(vec3 P, float rough){
  if (P.z > -.02) return vec3(0);
  vec2 q = through(P);
  float n = noise(q*2.2+uTime*.12)-.5, m = noise(q*2.2+17.-uTime*.1)-.5;
  q += vec2(n,m)*(.015+uBlur*.55);
  float w = .008+uBlur*.34+rough;
  float d = castField(q);
  float core = smoothstep(w,-w,d);
  // glass gathers light at its edges: a bright caustic line follows the contour
  float rim = exp(-abs(d+.012)/(.010+w*.7));
  float a = noise(q*vec2(7.,5.)+n*4.+uTime*.15), b = noise(q*vec2(6.,9.)-m*4.-uTime*.11);
  float web = pow(1.-abs(a-b),9.);
  float D = length(P-uLight);
  float fall = 29./(6.+D*D*.42);
  // the beam is hotter at its heart and breathes slowly across the word
  fall *= .55+.75*exp(-dot(q,q)*.45)+.25*sin(q.x*1.7-uTime*.35);
  float body = core*(.62+.55*web) + rim*(.8/(1.+uBlur*7.+rough*14.)) + .035*exp(-max(d,0.)*3.5);
  vec3 c = body*tint();
#ifdef DISPERSION
  // white light splits: sand on one side of each stroke, deep blue on the other
  vec2 e = vec2(.016+uBlur*.06,.004);
  c += max(smoothstep(w,-w,castField(q+e))-core,0.)*vec3(1.,.78,.5)*.5;
  c += max(smoothstep(w,-w,castField(q-e))-core,0.)*vec3(.04,.22,.75)*.7;
#endif
  return c*fall*uPower;
}

// board-marked concrete: panels, joints and tie holes
float concrete(vec2 p){
  vec2 cell = vec2(3.6,1.8);
  vec2 id = floor(p/cell), f = (p/cell-id)*cell;
  vec2 e = min(f, cell-f);
  float j = smoothstep(.0,.022,min(e.x,e.y));
  vec2 h = abs(f-cell*.5)-vec2(cell.x*.25,cell.y*.25);
  float hole = smoothstep(.028,.045,length(h));
  float g = .78+.16*hash(id)+.34*(noise(p*.9)-.5)+.20*(noise(p*vec2(2.,13.))-.5)+.10*(noise(p*46.)-.5);
  return g*mix(.55,1.,j)*mix(.45,1.,hole);
}

float slab(vec3 ro, vec3 inv, vec3 lo, vec3 hi, out vec3 n){
  vec3 a=(lo-ro)*inv, b=(hi-ro)*inv, t0=min(a,b), t1=max(a,b);
  float tn=max(max(t0.x,t0.y),t0.z), tf=min(min(t1.x,t1.y),t1.z);
  n = -sign(inv)*step(t0.yzx,t0.xyz)*step(t0.zxy,t0.xyz);
  return (tn>tf||tn<0.)?1e5:tn;
}

const float PLINTH = .62;
float hitRoom(vec3 ro, vec3 rd, out vec3 n){
  float t = 1e5; n = vec3(0,0,1);
  if (rd.z<0.){ t=(WALL-ro.z)/rd.z; }
  if (rd.y<0.){ float f=(uFloor-ro.y)/rd.y; if(f>0.&&f<t){ t=f; n=vec3(0,1,0);} }
  vec3 inv = 1./(rd+vec3(1e-5)), m;
  for(int i=0;i<4;i++){
    float s = i<2 ? -1. : 1.;
    float k = float(i%2);
    vec3 c = vec3(s*(6.6+k*1.7), 0., -4.2+k*2.9);
    float h = slab(ro,inv,c+vec3(-.7,-9.,-.85),c+vec3(.7,14.,.85),m);
    if(h<t){ t=h; n=m; }
  }
  // the plinth that holds the word
  vec3 pc=vec3(uGlass.x,uFloor,0.);
  float h=slab(ro,inv,pc-vec3(uHalf.x-.12,1.,.46),pc+vec3(uHalf.x-.12,PLINTH,.46),m);
  if(h<t){ t=h; n=m; }
  return t;
}

vec3 surface(vec3 P, vec3 n, float rough){
  vec2 uv = abs(n.y)>.5 ? P.xz : abs(n.x)>.5 ? P.zy : P.xy;
  float k = concrete(uv+vec2(1.2,.35));
  vec3 L = uLight-P; float D2 = dot(L,L); L/=sqrt(D2);
  float nl = max(dot(n,L),0.);
  // a cold wash from an opening high on the right
  float sky = exp(-length((P-vec3(5.5,8.5,-5.))*vec3(.8,1.,.6))*.33);
  vec3 c = vec3(.055,.19,.28)*sky*sky*1.5*(.35+.65*max(dot(n,normalize(vec3(.4,.8,.7))),0.));
  c += vec3(.0010,.0050,.0092);
  c += tint()*nl*.20/(1.+D2*.62);
  c += focused(P,rough)*mix(.25,1.,nl)*.95;
  return c*k;
}

vec3 room(vec3 ro, vec3 rd, float rough){
  vec3 n; float t = min(hitRoom(ro,rd,n),40.);
  vec3 P = ro+rd*t;
  vec3 c = surface(P,n,rough);
  return mix(vec3(.002,.009,.016), c, exp(-max(t-9.,0.)*.09));
}

// ---- glass -------------------------------------------------------------------------
float solid(vec3 p){
  float d = glassField(p.xy-uGlass);
  const float r=.035;
  vec2 w = vec2(d+r, abs(p.z)-DEPTH+r);
  return min(max(w.x,w.y),0.)+length(max(w,0.))-r;
}
vec3 gnormal(vec3 p){
  vec2 e=vec2(.009,0);
  return normalize(vec3(solid(p+e.xyy)-solid(p-e.xyy), solid(p+e.yxy)-solid(p-e.yxy), solid(p+e.yyx)-solid(p-e.yyx)));
}
bool box(vec3 ro, vec3 rd, out float tn, out float tf){
  vec3 inv=1./(rd+vec3(1e-5)), c=vec3(uGlass,0.), h=vec3(uHalf-.18,DEPTH+.01);
  vec3 a=(c-h-ro)*inv, b=(c+h-ro)*inv, t0=min(a,b), t1=max(a,b);
  tn=max(max(max(t0.x,t0.y),t0.z),0.); tf=min(min(t1.x,t1.y),t1.z);
  return tn<tf;
}
float march(vec3 ro, vec3 rd){
  float t,tf; if(uSolid<.02||!box(ro,rd,t,tf)) return -1.;
  for(int i=0;i<44;i++){
    float d=solid(ro+rd*t);
    if(d<.0015) return t;
    t+=max(d*.92,.002); if(t>tf) return -1.;
  }
  return -1.;
}

vec3 glass(vec3 ro, vec3 rd, float t){
  vec3 p=ro+rd*t, n=gnormal(p);
  float fr=.04+.96*pow(1.-max(dot(-rd,n),0.),5.);
  vec3 refl=room(p+n*.01,reflect(rd,n),.05);
  vec3 L=normalize(uLight-p), H=normalize(L-rd);
  float lp=1./(1.+dot(uLight-p,uLight-p)*.35);

  // cross the body of the letter
  vec3 r=refract(rd,n,1./1.47), q=p-n*.012; float len=0.;
  vec3 m=n;
  for(int b=0;b<2;b++){
    for(int i=0;i<22;i++){ float d=-solid(q); if(d<.002&&len>.03) break; float s=max(d,.006); q+=r*s; len+=s; }
    m=-gnormal(q);
    if(dot(refract(r,m,1.47),vec3(1))!=0.) break;
    r=reflect(r,m); q+=m*.02; len+=.02;
  }
  vec3 tr;
#ifdef DISPERSION
  vec3 r0=refract(r,m,1.457), r1=refract(r,m,1.47), r2=refract(r,m,1.483);
  if(dot(r0,r0)<.1) r0=r; if(dot(r1,r1)<.1) r1=r; if(dot(r2,r2)<.1) r2=r;
  tr=vec3(room(q,r0,.02).r,room(q,r1,.02).g,room(q,r2,.02).b);
#else
  vec3 r1=refract(r,m,1.47); if(dot(r1,r1)<.1) r1=r;
  tr=room(q,r1,.03);
#endif
  vec3 absorb=exp(-len*vec3(2.6,.95,.6));
  float edge=pow(1.-abs(dot(n,-rd)),2.);
  float side=1.-abs(n.z);
  vec3 c=tr*absorb*1.5+refl*fr*1.6;
  // light trapped in the body and on the bevels
  c+=tint()*(.012+1.5*side*max(dot(n,L),0.)+.10*edge)*lp;
  c+=vec3(1.,.93,.80)*pow(max(dot(n,H),0.),420.)*.55*lp;
  c+=vec3(1.,.80,.55)*side*pow(max(dot(reflect(rd,n),L),0.),10.)*1.1*lp;
  c+=vec3(.10,.30,.42)*.5*pow(max(n.y*.8+n.x*.5,0.),2.);
  return c;
}

vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }

void main(){
  vec2 px=gl_FragCoord.xy, uv=(px*2.-uRes)/uRes.y;
  vec3 f=normalize(uLook-uCam), r=normalize(cross(f,vec3(0,1,0))), u=cross(r,f);
  vec3 rd=normalize(f+(uv.x*r+uv.y*u)*tan(uFov*.5));
  vec3 ro=uCam;

  vec3 n; float t=hitRoom(ro,rd,n);
  float g=march(ro,rd);
  vec3 c;
  if(g>0.&&g<t){ c=glass(ro,rd,g); t=g; }
  else {
    vec3 P=ro+rd*t;
    c=mix(vec3(.002,.009,.016),surface(P,n,0.),exp(-max(t-9.,0.)*.09));
#ifdef REFLECTION
    if(n.y>.5){ // polished floor
      vec3 bump=normalize(vec3((noise(P.xz*3.)-.5)*.02,1.,(noise(P.xz*3.+9.)-.5)*.02));
      vec3 rr=reflect(rd,bump);
      float fr=.05+.75*pow(1.-max(dot(-rd,bump),0.),4.);
      vec3 q=P+vec3(0,.004,0);
      float h=march(q,rr);
      vec3 m;
      if(h>0.){ vec3 s=q+rr*h; vec3 gn=gnormal(s); vec3 L=normalize(uLight-s);
        m=tint()*(.05+.5*(1.-abs(gn.z))+.5*pow(max(dot(gn,normalize(L-rr)),0.),40.))/(1.+dot(uLight-s,uLight-s)*.35)+room(s,refract(rr,gn,.7),.06)*.5; }
      else m=room(q,rr,.09);
      c+=m*fr;
    }
#endif
  }

  // dust makes the light visible between the glass and the wall
  float jitter=fract(52.9829189*fract(dot(px,vec2(.06711056,.00583715)))+uTime*7.);
  float t0=max((0.-ro.z)/rd.z,0.);
  float span=t-t0;
  if(span>.05){
    float sum=0.;
    for(int i=0;i<FOG;i++){
      float s=(float(i)+jitter)/float(FOG);
      vec3 P=ro+rd*(t0+span*s);
      sum+=shaft(P)/(1.+dot(P-uLight,P-uLight)*.16);
    }
    c+=tint()*sum/float(FOG)*span*.15;
  }

  c*=1.-.28*dot(uv*vec2(.55,.7),uv*vec2(.55,.7));
  c=aces(c*1.35);
  c=pow(c,vec3(1./2.2));
  // grain, as in the reference, also hides banding
  c+=(hash(px+fract(uTime)*61.)-.5)*.032;
  o=vec4(c,1);
}`;
