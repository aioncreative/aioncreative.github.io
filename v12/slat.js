/* AION slat renderer — per the SAVARRA build spec.
   slatCanvas(canvas, {bg, fill, dpr}) -> SC. SC.add(def) -> layer.
   def: {img|canvas, x,y,w,h (fractions of canvas, y measured from TOP), cols,rows,
         bp,wp,gamma,threshold,cut,minW,maxW (fractions of one cell),invert implied by bp>wp,
         flipX,flipY,alpha,bgOpacity,fillOpacity,fit}
   Levels: rgb=pow(rgb,gamma); rgb=clamp((rgb*255-bp)/(wp-bp)); br=avg(rgb)*alpha.
   br>threshold/255 -> bg. else lw=((1-br)*(maxW-minW)+minW); fill where |cellX-.5|<lw/2.
   BP256/WP255 draws nothing (lw negative); tweening bp/wp from there "draws art in". */
(function(){
"use strict";
var VERT="attribute vec2 aPos;varying vec2 vUv;void main(){vUv=aPos*0.5+0.5;gl_Position=vec4(aPos,0.0,1.0);}";
var FRAG=[
"#extension GL_OES_standard_derivatives : enable",
"precision mediump float;",
"varying vec2 vUv;",
"uniform sampler2D uTex;",
"uniform vec2 uGrid;",
"uniform vec2 uScale;",
"uniform vec2 uTexel;",
"uniform float uBP,uWP,uGamma,uThreshold,uCut,uAlpha,uFlipX,uFlipY,uMinW,uMaxW,uBgOp,uFillOp;",
"uniform vec3 uFill;",
"uniform vec3 uBg;",
"float lumCut(vec2 uv){",
"  vec3 c=texture2D(uTex,uv).rgb;",
"  return (c.r<uCut&&c.g<uCut&&c.b<uCut)?0.0:1.0;",
"}",
"void main(){",
"  vec2 cell=floor(vUv*uGrid);",
"  vec2 cuv=(cell+0.5)/uGrid;",
"  cuv=cuv*uScale+(1.0-uScale)*0.5;",
"  if(uFlipX>0.5)cuv.x=1.0-cuv.x;",
"  if(uFlipY>0.5)cuv.y=1.0-cuv.y;",
"  vec4 s=texture2D(uTex,cuv);",
"  float ok=lumCut(cuv);",
"  ok*=lumCut(cuv+vec2(uTexel.x,0.0));",
"  ok*=lumCut(cuv-vec2(uTexel.x,0.0));",
"  ok*=lumCut(cuv+vec2(0.0,uTexel.y));",
"  ok*=lumCut(cuv-vec2(0.0,uTexel.y));",
"  if(s.a<0.01||ok<0.5){",
"    if(uBgOp>0.003){gl_FragColor=vec4(uBg,uBgOp);}else{discard;}",
"  }else{",
"    vec3 rgb=pow(s.rgb,vec3(uGamma));",
"    rgb=clamp((rgb*255.0-uBP)/(uWP-uBP),0.0,1.0);",
"    float br=(rgb.r+rgb.g+rgb.b)/3.0*s.a*uAlpha;",
"    float lw=((1.0-br)*(uMaxW-uMinW)+uMinW);",
"    float local=fract(vUv.x*uGrid.x);",
"    float d=abs(local-0.5);",
"    float aa=fwidth(local)*1.2+0.0015;",
"    float a=1.0-smoothstep(lw*0.5-aa,lw*0.5+aa,d);",
"    if(a<0.004){",
"      if(uBgOp>0.003){gl_FragColor=vec4(uBg,uBgOp);}else{discard;}",
"    }else{",
"      gl_FragColor=vec4(uFill,a*uFillOp);",
"    }",
"  }",
"}"].join("\n");

function hex2rgb(h){return [parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];}

/* draw source down to target size with repeated halving, on black */
function averaged(source,sw,sh,tw,th,fit){
  var aspect=sw/sh, tAspect=tw/th;
  var dw=tw,dh=th,dx=0,dy=0;
  if(fit!=="stretch"){
    if(aspect>tAspect){dh=Math.round(th*tAspect/aspect);dh=th*0+th;dh=th; }
  }
  /* cover-fit crop */
  var cw=sw,ch=sh,cx=0,cy=0;
  if(fit!=="stretch"){
    if(aspect>tAspect){cw=Math.round(sh*tAspect);cx=Math.round((sw-cw)/2);}
    else{ch=Math.round(sw/tAspect);cy=Math.round((sh-ch)/2);}
  }
  var cur=source,cd=document.createElement("canvas");
  var w=cw,h=ch;
  while(w>tw*2&&h>th*2){w=Math.max(tw,Math.floor(w/2));h=Math.max(th,Math.floor(h/2));
    var c=document.createElement("canvas");c.width=w;c.height=h;
    var g=c.getContext("2d");g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";
    g.fillStyle="#000";g.fillRect(0,0,w,h);
    if(cur===source){g.drawImage(cur,cx,cy,cw,ch,0,0,w,h);}else{g.drawImage(cur,0,0,w,h);}
    cur=c;
  }
  cd.width=tw;cd.height=th;
  var g2=cd.getContext("2d");g2.imageSmoothingEnabled=true;g2.imageSmoothingQuality="high";
  g2.fillStyle="#000";g2.fillRect(0,0,tw,th);
  g2.drawImage(cur,0,0,tw,th);
  return cd;
}

function SC(canvas,opts){
  opts=opts||{};
  this.canvas=canvas;
  this.dpr=Math.min(window.devicePixelRatio||1,opts.dpr||1.5);
  this.layers=[];
  this.fill=hex2rgb(opts.fill||"#1c130c");
  this.bg=hex2rgb(opts.bg||"#000000");
  var gl=this.gl=canvas.getContext("webgl",{alpha:true,antialias:false,premultipliedAlpha:false});
  if(!gl){canvas.style.display="none";this.dead=true;return;}
  function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);
    if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){throw new Error(gl.getShaderInfoLog(o));}return o;}
  gl.getExtension("OES_standard_derivatives");
  var p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,VERT));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FRAG));
  gl.linkProgram(p);gl.useProgram(p);this.prog=p;
  var buf=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buf);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  var loc=gl.getAttribLocation(p,"aPos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  gl.disable(gl.DEPTH_TEST);
  this.u={};
  var self=this;
  ["uTex","uGrid","uScale","uTexel","uBP","uWP","uGamma","uThreshold","uCut","uAlpha","uFlipX","uFlipY","uMinW","uMaxW","uBgOp","uFillOp","uFill","uBg"].forEach(function(n){self.u[n]=gl.getUniformLocation(p,n)});
  this.visible=true;
  var self2=this;
  if("IntersectionObserver" in window){
    new IntersectionObserver(function(es){self2.visible=es[0].isIntersecting},{rootMargin:"20% 0px 20% 0px"}).observe(canvas);
  }
  if("ResizeObserver" in window){
    new ResizeObserver(function(){self2.resize()}).observe(canvas);
  }
  this.resize();
}
SC.prototype.resize=function(){
  if(this.dead)return;
  var r=this.canvas.getBoundingClientRect();
  this.canvas.width=Math.max(2,Math.round(r.width*this.dpr));
  this.canvas.height=Math.max(2,Math.round(r.height*this.dpr));
  this.render();
};
SC.prototype.add=function(def){
  if(this.dead)return null;
  var gl=this.gl;
  var layer=Object.assign({cols:100,rows:100,bp:0,wp:255,gamma:1,threshold:255,cut:0.035,
    minW:-0.02,maxW:1.02,alpha:1,bgOpacity:0,fillOpacity:1,flipX:false,flipY:false,fit:"cover",ready:false},def);
  var tex=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,0]));
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  layer.tex=tex;
  var self=this;
  function upload(srcCanvas){
    gl.bindTexture(gl.TEXTURE_2D,tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,srcCanvas);
    layer.tw=srcCanvas.width;layer.th=srcCanvas.height;layer.ready=true;
    if(layer.onready)layer.onready(layer);
    self.render();
  }
  if(def.canvas){
    upload(averaged(def.canvas,def.canvas.width,def.canvas.height,layer.cols*3,layer.rows*3,"stretch"));
  }else{
    var img=new Image();
    img.crossOrigin="anonymous";
    img.onload=function(){upload(averaged(img,img.naturalWidth,img.naturalHeight,layer.cols*3,layer.rows*3,layer.fit))};
    img.src=def.img;
  }
  this.layers.push(layer);
  return layer;
};
SC.prototype.render=function(){
  if(this.dead)return;
  var gl=this.gl,W=this.canvas.width,H=this.canvas.height;
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  for(var i=0;i<this.layers.length;i++){
    var L=this.layers[i];
    if(!L.ready)continue;
    var rx=L.x*W, rh=L.h*H;
    var ry=H-(L.y*H)-rh; /* y measured from top */
    var rw=L.w*W;
    gl.viewport(Math.round(rx),Math.round(ry),Math.max(1,Math.round(rw)),Math.max(1,Math.round(rh)));
    gl.bindTexture(gl.TEXTURE_2D,L.tex);
    gl.uniform1i(this.u.uTex,0);
    gl.uniform2f(this.u.uGrid,L.cols,L.rows);
    gl.uniform2f(this.u.uScale,1,1);
    gl.uniform2f(this.u.uTexel,1/(L.tw||1),1/(L.th||1));
    gl.uniform1f(this.u.uBP,L.bp);
    gl.uniform1f(this.u.uWP,L.wp);
    gl.uniform1f(this.u.uGamma,L.gamma);
    gl.uniform1f(this.u.uThreshold,L.threshold);
    gl.uniform1f(this.u.uCut,L.cut);
    gl.uniform1f(this.u.uAlpha,L.alpha);
    gl.uniform1f(this.u.uFlipX,L.flipX?1:0);
    gl.uniform1f(this.u.uFlipY,L.flipY?1:0);
    gl.uniform1f(this.u.uMinW,L.minW);
    gl.uniform1f(this.u.uMaxW,L.maxW);
    gl.uniform1f(this.u.uBgOp,L.bgOpacity);
    gl.uniform1f(this.u.uFillOp,L.fillOpacity);
    gl.uniform3f(this.u.uFill,this.fill[0],this.fill[1],this.fill[2]);
    gl.uniform3f(this.u.uBg,this.bg[0],this.bg[1],this.bg[2]);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  }
  gl.viewport(0,0,W,H);
};
/* drive at 60fps while visible (spec): call once, uses gsap ticker if present else rAF */
SC.prototype.drive=function(){
  if(this.dead)return;
  var self=this;
  if(window.gsap&&gsap.ticker){
    gsap.ticker.add(function(){if(self.visible)self.render();});
  }else{
    (function loop(){requestAnimationFrame(loop);if(self.visible)self.render();})();
  }
};
window.slatCanvas=function(canvas,opts){return new SC(canvas,opts)};
})();
