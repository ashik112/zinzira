(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,91174,e=>{"use strict";let t,i,n,r;var o=e.i(87420),s=e.i(11315),a=e.i(61893),l=e.i(45462),c=e.i(50690),d=e.i(14036),f=e.i(76452),u=e.i(42826),p=e.i(56738),m=l,h=e.i(74085),y=e.i(1239),v=e.i(91720);let x=(0,y.f)({cellSize:.5,sectionSize:1,fadeDistance:100,fadeStrength:1,fadeFrom:1,cellThickness:.5,sectionThickness:1,cellColor:new m.Es,sectionColor:new m.Es,infiniteGrid:!1,followCamera:!1,worldCamProjPosition:new m.cE,worldPlanePosition:new m.cE},`
    varying vec3 localPosition;
    varying vec4 worldPosition;

    uniform vec3 worldCamProjPosition;
    uniform vec3 worldPlanePosition;
    uniform float fadeDistance;
    uniform bool infiniteGrid;
    uniform bool followCamera;

    void main() {
      localPosition = position.xzy;
      if (infiniteGrid) localPosition *= 1.0 + fadeDistance;
      
      worldPosition = modelMatrix * vec4(localPosition, 1.0);
      if (followCamera) {
        worldPosition.xyz += (worldCamProjPosition - worldPlanePosition);
        localPosition = (inverse(modelMatrix) * worldPosition).xyz;
      }

      gl_Position = projectionMatrix * viewMatrix * worldPosition;
    }
  `,`
    varying vec3 localPosition;
    varying vec4 worldPosition;

    uniform vec3 worldCamProjPosition;
    uniform float cellSize;
    uniform float sectionSize;
    uniform vec3 cellColor;
    uniform vec3 sectionColor;
    uniform float fadeDistance;
    uniform float fadeStrength;
    uniform float fadeFrom;
    uniform float cellThickness;
    uniform float sectionThickness;

    float getGrid(float size, float thickness) {
      vec2 r = localPosition.xz / size;
      vec2 grid = abs(fract(r - 0.5) - 0.5) / fwidth(r);
      float line = min(grid.x, grid.y) + 1.0 - thickness;
      return 1.0 - min(line, 1.0);
    }

    void main() {
      float g1 = getGrid(cellSize, cellThickness);
      float g2 = getGrid(sectionSize, sectionThickness);

      vec3 from = worldCamProjPosition*vec3(fadeFrom);
      float dist = distance(from, worldPosition.xyz);
      float d = 1.0 - min(dist / fadeDistance, 1.0);
      vec3 color = mix(cellColor, sectionColor, min(1.0, sectionThickness * g2));

      gl_FragColor = vec4(color, (g1 + g2) * pow(d, fadeStrength));
      gl_FragColor.a = mix(0.75 * gl_FragColor.a, gl_FragColor.a, g2);
      if (gl_FragColor.a <= 0.0) discard;

      #include <tonemapping_fragment>
      #include <${v.f>=154?"colorspace_fragment":"encodings_fragment"}>
    }
  `),g=a.forwardRef(({args:e,cellColor:t="#000000",sectionColor:i="#2080ff",cellSize:n=.5,sectionSize:r=1,followCamera:o=!1,infiniteGrid:s=!1,fadeDistance:l=100,fadeStrength:d=1,fadeFrom:f=1,cellThickness:u=.5,sectionThickness:y=1,side:v=m.tw,...g},w)=>{(0,h.f)({GridMaterial:x});let S=a.useRef(null);a.useImperativeHandle(w,()=>S.current,[]);let b=new m._m,E=new m.cE(0,1,0),M=new m.cE(0,0,0);return(0,c.f)(e=>{b.setFromNormalAndCoplanarPoint(E,M).applyMatrix4(S.current.matrixWorld);let t=S.current.material,i=t.uniforms.worldCamProjPosition,n=t.uniforms.worldPlanePosition;b.projectPoint(e.camera.position,i.value),n.value.set(0,0,0).applyMatrix4(S.current.matrixWorld)}),a.createElement("mesh",(0,p.f)({ref:S,frustumCulled:!1},g),a.createElement("gridMaterial",(0,p.f)({transparent:!0,"extensions-derivatives":!0,side:v},{cellSize:n,sectionSize:r,cellColor:t,sectionColor:i,cellThickness:u,sectionThickness:y},{fadeDistance:l,fadeStrength:d,fadeFrom:f,infiniteGrid:s,followCamera:o})),a.createElement("planeGeometry",{args:e}))});var w=e.i(22694);let S=new l.cE,b=new l.cE,E=new l.cE,M=new l.wq;function z(e,t,i){let n=S.setFromMatrixPosition(e.matrixWorld);n.project(t);let r=i.width/2,o=i.height/2;return[n.x*r+r,-(n.y*o)+o]}let P=e=>1e-10>Math.abs(e)?0:e;function A(e,t,i=""){let n="matrix3d(";for(let i=0;16!==i;i++)n+=P(t[i]*e.elements[i])+(15!==i?",":")");return i+n}let j=(n=[1,-1,1,1,1,-1,1,1,1,-1,1,1,1,-1,1,1],e=>A(e,n)),_=(r=e=>[1/e,1/e,1/e,1,-1/e,-1/e,-1/e,-1,1/e,1/e,1/e,1,1,1,1,1],(e,t)=>A(e,r(t),"translate(-50%,-50%)")),L=a.forwardRef(({children:e,eps:t=.001,style:i,className:n,prepend:r,center:o,fullscreen:s,portal:f,distanceFactor:u,sprite:m=!1,transform:h=!1,occlude:y,onOcclude:v,castShadow:x,receiveShadow:g,material:A,geometry:L,zIndexRange:C=[0x1000037,0],calculatePosition:O=z,as:U="div",wrapperClass:R,pointerEvents:T="auto",...B},W)=>{let{gl:D,camera:F,scene:k,size:I,raycaster:H,events:G,viewport:N}=(0,d.f)(),[V]=a.useState(()=>document.createElement(U)),q=a.useRef(null),$=a.useRef(null),Q=a.useRef(0),Z=a.useRef([0,0]),J=a.useRef(null),K=a.useRef(null),X=(null==f?void 0:f.current)||G.connected||D.domElement.parentNode,Y=a.useRef(null),ee=a.useRef(!1),et=a.useMemo(()=>{var e;return y&&"blending"!==y||Array.isArray(y)&&y.length&&(e=y[0])&&"object"==typeof e&&"current"in e},[y]);a.useLayoutEffect(()=>{let e=D.domElement;y&&"blending"===y?(e.style.zIndex=`${Math.floor(C[0]/2)}`,e.style.position="absolute",e.style.pointerEvents="none"):(e.style.zIndex=null,e.style.position=null,e.style.pointerEvents=null)},[y]),a.useLayoutEffect(()=>{if($.current){let e=q.current=w.createRoot(V);if(k.updateMatrixWorld(),h)V.style.cssText="position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;";else{let e=O($.current,F,I);V.style.cssText=`position:absolute;top:0;left:0;transform:translate3d(${e[0]}px,${e[1]}px,0);transform-origin:0 0;`}return X&&(r?X.prepend(V):X.appendChild(V)),()=>{X&&X.removeChild(V),e.unmount()}}},[X,h]),a.useLayoutEffect(()=>{R&&(V.className=R)},[R]);let ei=a.useMemo(()=>h?{position:"absolute",top:0,left:0,width:I.width,height:I.height,transformStyle:"preserve-3d",pointerEvents:"none"}:{position:"absolute",transform:o?"translate3d(-50%,-50%,0)":"none",...s&&{top:-I.height/2,left:-I.width/2,width:I.width,height:I.height},...i},[i,o,s,I,h]),en=a.useMemo(()=>({position:"absolute",pointerEvents:T}),[T]);a.useLayoutEffect(()=>{var t,r;ee.current=!1,h?null==(t=q.current)||t.render(a.createElement("div",{ref:J,style:ei},a.createElement("div",{ref:K,style:en},a.createElement("div",{ref:W,className:n,style:i,children:e})))):null==(r=q.current)||r.render(a.createElement("div",{ref:W,style:ei,className:n,children:e}))});let er=a.useRef(!0);(0,c.f)(e=>{if($.current){F.updateMatrixWorld(),$.current.updateWorldMatrix(!0,!1);let e=h?Z.current:O($.current,F,I);if(h||Math.abs(Q.current-F.zoom)>t||Math.abs(Z.current[0]-e[0])>t||Math.abs(Z.current[1]-e[1])>t){var i;let t,n,r,o,s=(i=$.current,t=S.setFromMatrixPosition(i.matrixWorld),n=b.setFromMatrixPosition(F.matrixWorld),r=t.sub(n),o=F.getWorldDirection(E),r.angleTo(o)>Math.PI/2),a=!1;et&&(Array.isArray(y)?a=y.map(e=>e.current):"blending"!==y&&(a=[k]));let c=er.current;a?er.current=function(e,t,i,n){let r=S.setFromMatrixPosition(e.matrixWorld),o=r.clone();o.project(t),M.set(o.x,o.y),i.setFromCamera(M,t);let s=i.intersectObjects(n,!0);if(s.length){let e=s[0].distance;return r.distanceTo(i.ray.origin)<e}return!0}($.current,F,H,a)&&!s:er.current=!s,c!==er.current&&(v?v(!er.current):V.style.display=er.current?"block":"none");let d=Math.floor(C[0]/2),f=y?et?[C[0],d]:[d-1,0]:C;if(V.style.zIndex=`${function(e,t,i){if(t instanceof l.zm||t instanceof l.Sc){let n=S.setFromMatrixPosition(e.matrixWorld),r=b.setFromMatrixPosition(t.matrixWorld),o=n.distanceTo(r),s=(i[1]-i[0])/(t.far-t.near),a=i[1]-s*t.far;return Math.round(s*o+a)}}($.current,F,f)}`,h){let[e,t]=[I.width/2,I.height/2],i=F.projectionMatrix.elements[5]*t,{isOrthographicCamera:n,top:r,left:o,bottom:s,right:a}=F,l=j(F.matrixWorldInverse),c=n?`scale(${i})translate(${P(-(a+o)/2)}px,${P((r+s)/2)}px)`:`translateZ(${i}px)`,d=$.current.matrixWorld;m&&((d=F.matrixWorldInverse.clone().transpose().copyPosition(d).scale($.current.scale)).elements[3]=d.elements[7]=d.elements[11]=0,d.elements[15]=1),V.style.width=I.width+"px",V.style.height=I.height+"px",V.style.perspective=n?"":`${i}px`,J.current&&K.current&&(J.current.style.transform=`${c}${l}translate(${e}px,${t}px)`,K.current.style.transform=_(d,1/((u||10)/400)))}else{let t=void 0===u?1:function(e,t){if(t instanceof l.Sc)return t.zoom;if(!(t instanceof l.zm))return 1;{let i=S.setFromMatrixPosition(e.matrixWorld),n=b.setFromMatrixPosition(t.matrixWorld);return 1/(2*Math.tan(t.fov*Math.PI/180/2)*i.distanceTo(n))}}($.current,F)*u;V.style.transform=`translate3d(${e[0]}px,${e[1]}px,0) scale(${t})`}Z.current=e,Q.current=F.zoom}}if(!et&&Y.current&&!ee.current)if(h){if(J.current){let e=J.current.children[0];if(null!=e&&e.clientWidth&&null!=e&&e.clientHeight){let{isOrthographicCamera:t}=F;if(t||L)B.scale&&(Array.isArray(B.scale)?B.scale instanceof l.cE?Y.current.scale.copy(B.scale.clone().divideScalar(1)):Y.current.scale.set(1/B.scale[0],1/B.scale[1],1/B.scale[2]):Y.current.scale.setScalar(1/B.scale));else{let t=(u||10)/400,i=e.clientWidth*t,n=e.clientHeight*t;Y.current.scale.set(i,n,1)}ee.current=!0}}}else{let t=V.children[0];if(null!=t&&t.clientWidth&&null!=t&&t.clientHeight){let e=1/N.factor,i=t.clientWidth*e,n=t.clientHeight*e;Y.current.scale.set(i,n,1),ee.current=!0}Y.current.lookAt(e.camera.position)}});let eo=a.useMemo(()=>({vertexShader:h?void 0:`
          /*
            This shader is from the THREE's SpriteMaterial.
            We need to turn the backing plane into a Sprite
            (make it always face the camera) if "transfrom"
            is false.
          */
          #include <common>

          void main() {
            vec2 center = vec2(0., 1.);
            float rotation = 0.0;

            // This is somewhat arbitrary, but it seems to work well
            // Need to figure out how to derive this dynamically if it even matters
            float size = 0.03;

            vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
            vec2 scale;
            scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
            scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

            bool isPerspective = isPerspectiveMatrix( projectionMatrix );
            if ( isPerspective ) scale *= - mvPosition.z;

            vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale * size;
            vec2 rotatedPosition;
            rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
            rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
            mvPosition.xy += rotatedPosition;

            gl_Position = projectionMatrix * mvPosition;
          }
      `,fragmentShader:`
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        }
      `}),[h]);return a.createElement("group",(0,p.f)({},B,{ref:$}),y&&!et&&a.createElement("mesh",{castShadow:x,receiveShadow:g,ref:Y},L||a.createElement("planeGeometry",null),A||a.createElement("shaderMaterial",{side:l.Vs,vertexShader:eo.vertexShader,fragmentShader:eo.fragmentShader})))});var C=e.i(29166);let O=a.forwardRef(({light:e,args:t,map:i,toneMapped:n=!1,color:r="white",form:o="rect",intensity:s=1,scale:c=1,target:d=[0,0,0],children:f,...u},m)=>{let h=a.useRef(null);return a.useImperativeHandle(m,()=>h.current,[]),a.useLayoutEffect(()=>{f||u.material||((0,C.f)(h.current.material,{color:r}),h.current.material.color.multiplyScalar(s))},[r,s,f,u.material]),a.useLayoutEffect(()=>{u.rotation||h.current.quaternion.identity(),d&&!u.rotation&&("boolean"==typeof d?h.current.lookAt(0,0,0):h.current.lookAt(Array.isArray(d)?new l.cE(...d):d))},[d,u.rotation]),c=Array.isArray(c)&&2===c.length?[c[0],c[1],1]:c,a.createElement("mesh",(0,p.f)({ref:h,scale:c},u),"circle"===o?a.createElement("ringGeometry",{args:t||[0,.5,64]}):"ring"===o?a.createElement("ringGeometry",{args:t||[.25,.5,64]}):"rect"===o||"plane"===o?a.createElement("planeGeometry",{args:t||[1,1]}):"box"===o?a.createElement("boxGeometry",{args:t||[1,1,1]}):a.createElement(o,{args:t}),f||a.createElement("meshBasicMaterial",{toneMapped:n,map:i,side:l.Vs}),e&&a.createElement("pointLight",(0,p.f)({castShadow:!0},e)))});var U=l,R=l;let T=new R.VQ,B=new R.cE;class W extends R.Kx{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new R.ki([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new R.ki([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return void 0!==t&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new R.hC(t,6,1);return this.setAttribute("instanceStart",new R.Zq(i,3,0)),this.setAttribute("instanceEnd",new R.Zq(i,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let i;e instanceof Float32Array?i=e:Array.isArray(e)&&(i=new Float32Array(e));let n=new R.hC(i,2*t,1);return this.setAttribute("instanceColorStart",new R.Zq(n,t,0)),this.setAttribute("instanceColorEnd",new R.Zq(n,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new R.nw(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new R.VQ);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;void 0!==e&&void 0!==t&&(this.boundingBox.setFromBufferAttribute(e),T.setFromBufferAttribute(t),this.boundingBox.union(T))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new R.L0),null===this.boundingBox&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(void 0!==e&&void 0!==t){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let n=0;for(let r=0,o=e.count;r<o;r++)B.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(B)),B.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(B));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}var D=l,F=e.i(35807),k=e.i(44383);class I extends D.Zg{constructor(e){super({type:"LineMaterial",uniforms:D.SP.clone(D.SP.merge([F.O.common,F.O.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new D.wq(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${k.f>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(e){!0===e?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(e){!!e!="USE_DASH"in this.defines&&(this.needsUpdate=!0),!0===e?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(e){!!e!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),!0===e?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}let H=k.f>=125?"uv1":"uv2",G=new U.$i,N=new U.cE,V=new U.cE,q=new U.$i,$=new U.$i,Q=new U.$i,Z=new U.cE,J=new U.nd,K=new U._i,X=new U.cE,Y=new U.VQ,ee=new U.L0,et=new U.$i;function ei(e,t,n){return et.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),et.multiplyScalar(1/et.w),et.x=i/n.width,et.y=i/n.height,et.applyMatrix4(e.projectionMatrixInverse),et.multiplyScalar(1/et.w),Math.abs(Math.max(et.x,et.y))}class en extends U.kE{constructor(e=new W,t=new I({color:0xffffff*Math.random()})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,n=new Float32Array(2*t.count);for(let e=0,r=0,o=t.count;e<o;e++,r+=2)N.fromBufferAttribute(t,e),V.fromBufferAttribute(i,e),n[r]=0===r?0:n[r-1],n[r+1]=n[r]+N.distanceTo(V);let r=new U.hC(n,2,1);return e.setAttribute("instanceDistanceStart",new U.Zq(r,1,0)),e.setAttribute("instanceDistanceEnd",new U.Zq(r,1,1)),this}raycast(e,n){let r,o,s=this.material.worldUnits,a=e.camera;null!==a||s||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let l=void 0!==e.params.Line2&&e.params.Line2.threshold||0;t=e.ray;let c=this.matrixWorld,d=this.geometry,f=this.material;if(i=f.linewidth+l,null===d.boundingSphere&&d.computeBoundingSphere(),ee.copy(d.boundingSphere).applyMatrix4(c),s)r=.5*i;else{let e=Math.max(a.near,ee.distanceToPoint(t.origin));r=ei(a,e,f.resolution)}if(ee.radius+=r,!1!==t.intersectsSphere(ee)){if(null===d.boundingBox&&d.computeBoundingBox(),Y.copy(d.boundingBox).applyMatrix4(c),s)o=.5*i;else{let e=Math.max(a.near,Y.distanceToPoint(t.origin));o=ei(a,e,f.resolution)}Y.expandByScalar(o),!1!==t.intersectsBox(Y)&&(s?function(e,n){let r=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,a=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count);for(let o=0;o<l;o++){K.start.fromBufferAttribute(s,o),K.end.fromBufferAttribute(a,o),K.applyMatrix4(r);let l=new U.cE,c=new U.cE;t.distanceSqToSegment(K.start,K.end,c,l),c.distanceTo(l)<.5*i&&n.push({point:c,pointOnLine:l,distance:t.origin.distanceTo(c),object:e,face:null,faceIndex:o,uv:null,[H]:null})}}(this,n):function(e,n,r){let o=n.projectionMatrix,s=e.material.resolution,a=e.matrixWorld,l=e.geometry,c=l.attributes.instanceStart,d=l.attributes.instanceEnd,f=Math.min(l.instanceCount,c.count),u=-n.near;t.at(1,Q),Q.w=1,Q.applyMatrix4(n.matrixWorldInverse),Q.applyMatrix4(o),Q.multiplyScalar(1/Q.w),Q.x*=s.x/2,Q.y*=s.y/2,Q.z=0,Z.copy(Q),J.multiplyMatrices(n.matrixWorldInverse,a);for(let n=0;n<f;n++){if(q.fromBufferAttribute(c,n),$.fromBufferAttribute(d,n),q.w=1,$.w=1,q.applyMatrix4(J),$.applyMatrix4(J),q.z>u&&$.z>u)continue;if(q.z>u){let e=q.z-$.z,t=(q.z-u)/e;q.lerp($,t)}else if($.z>u){let e=$.z-q.z,t=($.z-u)/e;$.lerp(q,t)}q.applyMatrix4(o),$.applyMatrix4(o),q.multiplyScalar(1/q.w),$.multiplyScalar(1/$.w),q.x*=s.x/2,q.y*=s.y/2,$.x*=s.x/2,$.y*=s.y/2,K.start.copy(q),K.start.z=0,K.end.copy($),K.end.z=0;let l=K.closestPointToPointParameter(Z,!0);K.at(l,X);let f=U.rB.lerp(q.z,$.z,l),p=f>=-1&&f<=1,m=Z.distanceTo(X)<.5*i;if(p&&m){K.start.fromBufferAttribute(c,n),K.end.fromBufferAttribute(d,n),K.start.applyMatrix4(a),K.end.applyMatrix4(a);let i=new U.cE,o=new U.cE;t.distanceSqToSegment(K.start,K.end,o,i),r.push({point:o,pointOnLine:i,distance:t.origin.distanceTo(o),object:e,face:null,faceIndex:n,uv:null,[H]:null})}}}(this,a,n))}}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(G),this.material.uniforms.resolution.value.set(G.z,G.w))}}class er extends W{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,i=new Float32Array(2*t);for(let n=0;n<t;n+=3)i[2*n]=e[n],i[2*n+1]=e[n+1],i[2*n+2]=e[n+2],i[2*n+3]=e[n+3],i[2*n+4]=e[n+4],i[2*n+5]=e[n+5];return super.setPositions(i),this}setColors(e,t=3){let i=e.length-t,n=new Float32Array(2*i);if(3===t)for(let r=0;r<i;r+=t)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];else for(let r=0;r<i;r+=t)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5],n[2*r+6]=e[r+6],n[2*r+7]=e[r+7];return super.setColors(n,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class eo extends en{constructor(e=new er,t=new I({color:0xffffff*Math.random()})){super(e,t),this.isLine2=!0,this.type="Line2"}}let es=a.forwardRef(function({points:e,color:t=0xffffff,vertexColors:i,linewidth:n,lineWidth:r,segments:o,dashed:s,...c},f){var u,m;let h=(0,d.f)(e=>e.size),y=a.useMemo(()=>o?new en:new eo,[o]),[v]=a.useState(()=>new I),x=(null==i||null==(u=i[0])?void 0:u.length)===4?4:3,g=a.useMemo(()=>{let n=o?new W:new er,r=e.map(e=>{let t=Array.isArray(e);return e instanceof l.cE||e instanceof l.$i?[e.x,e.y,e.z]:e instanceof l.wq?[e.x,e.y,0]:t&&3===e.length?[e[0],e[1],e[2]]:t&&2===e.length?[e[0],e[1],0]:e});if(n.setPositions(r.flat()),i){t=0xffffff;let e=i.map(e=>e instanceof l.Es?e.toArray():e);n.setColors(e.flat(),x)}return n},[e,o,i,x]);return a.useLayoutEffect(()=>{y.computeLineDistances()},[e,y]),a.useLayoutEffect(()=>{s?v.defines.USE_DASH="":delete v.defines.USE_DASH,v.needsUpdate=!0},[s,v]),a.useEffect(()=>()=>{g.dispose(),v.dispose()},[g]),a.createElement("primitive",(0,p.f)({object:y,ref:f},c),a.createElement("primitive",{object:g,attach:"geometry"}),a.createElement("primitive",(0,p.f)({object:v,attach:"material",color:t,vertexColors:!!i,resolution:[h.width,h.height],linewidth:null!=(m=null!=n?n:r)?m:1,dashed:s,transparent:4===x},c)))});var ea=e.i(18756);let el="#f1f0ee",ec="#1641de";var ed=e.i(86555);let ef=e=>[0,1,2,3,4,5,6,7].map(t=>new l.cE(1&t?e.max.x:e.min.x,2&t?e.max.y:e.min.y,4&t?e.max.z:e.min.z));class eu{mechs=[];parts=[];phases=[];length=0;t=0;live=!1;spinAt=[];spinSpeed=[];spinOn=[];phaseAt=-1;m=new l.nd;d=new l.nd;pos=new l.cE;q=new l.as;qb=new l.as;v=new l.cE;one=new l.cE(1,1,1);constructor(e,t,i){t.updateMatrixWorld(!0);let n=t.matrixWorld.clone().invert(),r=new l.VQ().setFromObject(t).applyMatrix4(n).min.y,o=new Map;t.traverse(e=>{e!==t&&e.name&&o.set(i(e.name),e)});let s=[...e.steps].sort((e,t)=>Object.keys(t.pieces).length-Object.keys(e.pieces).length),a=new Map;s.forEach((e,t)=>{for(let[i,r]of(this.mechs.push({name:e.name,spin:"spin"===e.kind,frames:e.frames,rest:e.rest,lo:e.lo,hi:e.hi}),Object.entries(e.pieces))){let e=o.get(i);if(!e||!e.parent)continue;let s=a.get(e);s||(s={node:e,moves:[],restPos:e.position.clone(),restQuat:e.quaternion.clone(),restScale:e.scale.clone(),fromRoot:n.clone().multiply(e.matrixWorld),parentInv:n.clone().multiply(e.parent.matrixWorld).invert(),corners:ef(function(e){let t=e.geometry;if(t)return t.boundingBox||t.computeBoundingBox(),t.boundingBox.clone();let i=e.matrixWorld.clone().invert();return new l.VQ().setFromObject(e).applyMatrix4(i)}(e))},a.set(e,s),this.parts.push(s)),s.moves.push({mech:t,frames:r})}}),this.spinAt=this.mechs.map(()=>0),this.spinSpeed=this.mechs.map(()=>0),this.spinOn=this.mechs.map(()=>!1);let c=e=>this.parts.some(t=>this.lowest(t,e)<r-1e-6),d=new Map(this.mechs.map((e,t)=>[e.name,t])),f=this.mechs.map(e=>e.rest);for(let t of e.cycle??[]){let e=[...f];for(let[i,n]of Object.entries(t.to??{})){let t=d.get(i);if(void 0===t||this.mechs[t].spin)continue;let r=this.mechs[t];e[t]="lo"===n?r.lo:"hi"===n?r.hi:r.rest}let i=[...f],n=t=>i.map((i,n)=>i+(e[n]-i)*t),r=1;for(;r>0&&[.25,.5,.75,1].some(e=>c(n(r*e)));)r=Math.max(0,r-.05);let o=n(r),s=this.mechs.map(e=>e.spin?t.spin?.[e.name]:void 0);this.phases.push({s:t.s,from:i,to:o,spin:s}),this.length+=t.s,f=o}}play(e){let t;if(!this.phases.length)return null;this.live=!0,this.t=(this.t+e)%this.length;let i=this.t,n=0;for(;n<this.phases.length-1&&i>=this.phases[n].s;)i-=this.phases[n++].s;let r=this.phases[n];n!==this.phaseAt&&r.spin.forEach((e,t)=>void 0!==e&&(this.spinOn[t]=e)),this.phaseAt=n,this.mechs.forEach((t,i)=>{if(!t.spin)return;let n=e/.8;this.spinSpeed[i]+=Math.max(-n,Math.min(n,!!this.spinOn[i]-this.spinSpeed[i])),this.spinAt[i]=(this.spinAt[i]+this.spinSpeed[i]*e*(t.frames-1)/1.6)%(t.frames-1)});let o=(t=Math.min(i/r.s,1))<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;this.pose(r.from.map((e,t)=>this.mechs[t].spin?this.spinAt[t]:e+(r.to[t]-e)*o));let s=this.mechs.filter((e,t)=>e.spin?this.spinSpeed[t]>0:Math.abs(r.to[t]-r.from[t])>1e-6);return s.length?s.map(e=>e.name).join(", "):null}rest(){if(this.live){for(let e of this.parts)e.node.position.copy(e.restPos),e.node.quaternion.copy(e.restQuat),e.node.scale.copy(e.restScale);this.live=!1}}stop(){this.rest(),this.t=0,this.spinAt=this.mechs.map(()=>0),this.spinSpeed=this.mechs.map(()=>0),this.spinOn=this.mechs.map(()=>!1),this.phaseAt=-1}motionOf(e,t,i){for(let{mech:n,frames:r}of(i.identity(),e.moves)){let e=t[n],o=Math.min(Math.floor(e),r.length-1),s=Math.min(o+1,r.length-1),a=e-o,l=r[o],c=r[s];this.pos.set(l[0]+(c[0]-l[0])*a,l[1]+(c[1]-l[1])*a,l[2]+(c[2]-l[2])*a),this.q.set(l[3],l[4],l[5],l[6]),this.qb.set(c[3],c[4],c[5],c[6]),this.q.slerp(this.qb,a),i.multiply(this.d.compose(this.pos,this.q,this.one))}return i}lowest(e,t){this.motionOf(e,t,this.m).multiply(e.fromRoot);let i=1/0;for(let t of e.corners)i=Math.min(i,this.v.copy(t).applyMatrix4(this.m).y);return i}pose(e){for(let t of this.parts)this.motionOf(t,e,this.m).premultiply(t.parentInv).multiply(t.fromRoot),this.m.decompose(t.node.position,t.node.quaternion,t.node.scale)}}let ep=e=>new l.cE(14*e,0,0),em={cy:1.6,r:1.6};function eh(e,t,i,n,r=!1){let o=l.rB.degToRad(n/2),s=t.r*(r?1:1.3)/Math.sin(Math.min(o,Math.atan(Math.tan(o)*i))),a=new l.cE(-.45,.3,1).normalize(),c=ep(e).add(new l.cE(0,.07+t.cy,0)),d=i<1?new l.cE(0,-(1.6*t.r),0):new l.cE(-(.9*t.r),0,0);return{position:c.clone().add(a.multiplyScalar(s)).add(d),target:c.clone().add(d)}}function ey({progress:e,count:t,still:i,apart:n}){let r=(0,d.f)(e=>e.camera),o=(0,d.f)(e=>e.size),s=o.width/o.height,f=(0,a.useMemo)(()=>Array.from({length:t},(e,t)=>({whole:eh(t,em,s,r.fov),open:eh(t,n[t]??em,s,r.fov,!0)})),[t,s,r.fov,n]),u=(0,a.useRef)(f[0].whole.target.clone()),p=(0,a.useMemo)(()=>new l.cE,[]),m=(0,a.useMemo)(()=>new l.cE,[]),h=(0,a.useMemo)(()=>({p:new l.cE,t:new l.cE}),[]),y=(0,a.useRef)(!1);return(0,c.f)((n,o)=>{let s=e.current??0,[a,l]=(0,ed.M)(s,t),c=Math.min(a+1,t-1),d=(0,ed.J)(s-a);if(h.p.lerpVectors(f[a].whole.position,f[a].open.position,d),h.t.lerpVectors(f[a].whole.target,f[a].open.target,d),p.lerpVectors(h.p,f[c].whole.position,l),m.lerpVectors(h.t,f[c].whole.target,l),i||!y.current)r.position.copy(p),u.current.copy(m),y.current=!0;else{let e=1-Math.exp(-(6*o));r.position.lerp(p,e),u.current.lerp(m,e)}r.lookAt(u.current)}),null}let ev=e=>(e??"").replace(/_/g," ").trim(),ex=e=>e>=2e3?`${(e/1e3).toFixed(2)} m`:`${Math.round(e)} mm`;function eg({from:e,to:t,tick:i,reach:n,label:r,labelRef:s}){let a=e.clone().add(t).multiplyScalar(.5),l=e=>[e.clone().addScaledVector(n,.88),e.clone().addScaledVector(n,-.3)];return(0,o.jsxs)("group",{children:[(0,o.jsx)(es,{points:l(e),color:ec,lineWidth:.8,transparent:!0}),(0,o.jsx)(es,{points:l(t),color:ec,lineWidth:.8,transparent:!0}),(0,o.jsx)(es,{points:[e,t],color:ec,lineWidth:1.2,transparent:!0}),(0,o.jsx)(es,{points:[e.clone().sub(i),e.clone().add(i)],color:ec,lineWidth:1.2,transparent:!0}),(0,o.jsx)(es,{points:[t.clone().sub(i),t.clone().add(i)],color:ec,lineWidth:1.2,transparent:!0}),(0,o.jsx)(L,{position:a,center:!0,zIndexRange:[5,0],children:(0,o.jsx)("div",{ref:s,className:"measure whitespace-nowrap rounded-full bg-paper/90 px-2 py-0.5 text-cobalt shadow-sm",children:r})})]})}function ew({url:e,motionUrl:t,index:i,progress:n,shown:r,still:s,onPart:d,onLoaded:f,onMotion:u}){let{scene:p}=(0,ea.f)(e),m=(0,a.useMemo)(()=>{let e=p.clone(!0);e.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)});let t=new l.VQ().setFromObject(e),i=t.getSize(new l.cE),n=t.getBoundingSphere(new l.L0),r=3.2/(2*n.radius);e.position.set(-n.center.x,-t.min.y,-n.center.z);let o=new l.C9;o.add(e),o.scale.setScalar(r),o.updateMatrixWorld(!0);let s=new l.VQ().setFromObject(o),a=[],c=s.clone();o.traverse(e=>{if(!e.isMesh||!e.parent)return;let t=new l.VQ().setFromObject(e),i=t.getCenter(new l.cE),n=e.parent.worldToLocal(i.clone()),r=new l.cE(.3*i.x,(i.y-s.min.y)*1.1+3.2*.1,.3*i.z);c.union(t.clone().translate(r));let o=e.parent.worldToLocal(i.clone().add(r)),d=e;for(;d&&!d.name;)d=d.parent;let f=t.getSize(new l.cE);a.push({mesh:e,home:e.position.clone(),out:o.sub(n),at:i,away:r,size:f.x*f.y*f.z,name:ev(d?.name)})});let d=new Float32Array(6*a.length);a.forEach((e,t)=>d.set([e.at.x,e.at.y,e.at.z,e.at.x,e.at.y,e.at.z],6*t));let f=new l.ld;f.setAttribute("position",new l.f5(d,3));let u=new l.a1(f,new l.NQ({color:ec,transparent:!0,opacity:0,depthWrite:!1}));u.frustumCulled=!1;let m=new Set,h=[...a].sort((e,t)=>t.size-e.size).filter(e=>e.name&&!m.has(e.name)&&m.add(e.name)).slice(0,5),y=(c.min.y+c.max.y)/2,v=0;for(let e of[c.min.x,c.max.x])for(let t of[c.min.y,c.max.y])for(let i of[c.min.z,c.max.z])v=Math.max(v,Math.hypot(e,t-y,i));let x={cy:y,r:v};return{holder:o,root:e,pieces:a,mm:i.multiplyScalar(1e3),fitted:s,apart:x,trails:u,named:h}},[p]);(0,a.useEffect)(()=>f(m.apart),[f,m.apart]);let[h,y]=(0,a.useState)(null);(0,a.useEffect)(()=>{if(!r||!t||h)return;let e=!1;return fetch(t).then(e=>e.ok?e.json():null).then(t=>{t&&!e&&y(new eu(t,m.root,ev))}).catch(()=>{}),()=>{e=!0}},[r,t,h,m.root]);let v=(0,a.useRef)(null),x=(0,a.useRef)([]),g=(0,a.useRef)(null),w=(0,a.useRef)([]),S=(0,a.useRef)([]);(0,c.f)((e,t)=>{let o=(0,ed.J)((n.current??0)-i),a=h&&r&&0===o&&!s;a||h?.stop();let l=m.trails.geometry.getAttribute("position");m.pieces.forEach((e,t)=>{e.mesh.position.copy(e.home).addScaledVector(e.out,o),l.setXYZ(2*t+1,e.at.x+e.away.x*o,e.at.y+e.away.y*o,e.at.z+e.away.z*o)}),l.needsUpdate=!0,m.trails.material.opacity=r?.35*o:0;let c=r?Math.max(0,2*o-1):0;m.named.forEach((e,t)=>{w.current[t]?.position.set(e.at.x+e.away.x*o,e.at.y+e.away.y*o,e.at.z+e.away.z*o);let i=S.current[t];i&&(i.style.opacity=String(c))});let d=a?h.play(t):null;d!==v.current&&(v.current=d,u(d));let f=r?Math.max(0,1-4*o):0;x.current.forEach(e=>{e&&(e.style.opacity=String(f))}),g.current?.traverse(e=>{let t=e.material;t&&(t.opacity=f)})});let{min:b,max:E}=m.fitted;return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)("primitive",{object:m.holder,"position-y":.07,onPointerMove:e=>{e.stopPropagation();let t=e.object;for(;t&&!t.name;)t=t.parent;d(t?.name?ev(t.name):null)},onPointerOut:()=>d(null)}),(0,o.jsx)("primitive",{object:m.trails,"position-y":.07}),(0,o.jsx)("group",{"position-y":.07,children:m.named.map((e,t)=>(0,o.jsx)("group",{ref:e=>{w.current[t]=e},children:(0,o.jsx)(L,{center:!0,zIndexRange:[5,0],children:(0,o.jsx)("div",{ref:e=>{S.current[t]=e},className:"label pointer-events-none whitespace-nowrap rounded-full bg-ink/85 px-2.5 py-1 text-paper opacity-0",children:e.name})})},e.name))}),(0,o.jsxs)("group",{ref:g,"position-y":.07,children:[(0,o.jsx)(eg,{from:new l.cE(b.x,.01,E.z+.18),to:new l.cE(E.x,.01,E.z+.18),tick:new l.cE(0,0,.07),reach:new l.cE(0,0,-.18),label:ex(m.mm.x),labelRef:e=>{x.current[0]=e}}),(0,o.jsx)(eg,{from:new l.cE(E.x+.18,.01,b.z),to:new l.cE(E.x+.18,.01,E.z),tick:new l.cE(.07,0,0),reach:new l.cE(-.18,0,0),label:ex(m.mm.z),labelRef:e=>{x.current[1]=e}}),(0,o.jsx)(eg,{from:new l.cE(E.x+.18,0,b.z-.18),to:new l.cE(E.x+.18,E.y-b.y,b.z-.18),tick:new l.cE(.07,0,0),reach:new l.cE(-.18,0,.18),label:ex(m.mm.y),labelRef:e=>{x.current[2]=e}})]})]})}function eS({index:e,url:t,motionUrl:i,still:n,onMotion:r,load:s,near:l,shown:d,spin:u,progress:p,turnRef:m,onPart:h,onLoaded:y}){let v=(0,a.useRef)(null),x=(0,a.useMemo)(()=>ep(e),[e]),g=(0,a.useCallback)(t=>y(e,t),[y,e]);return(0,c.f)((e,t)=>{let i=v.current;i&&(u&&(i.rotation.y+=.1*t),m?.current&&(i.rotation.y+=m.current,m.current=0))}),(0,o.jsxs)("group",{position:x,children:[(0,o.jsxs)("group",{ref:v,children:[(0,o.jsxs)("mesh",{"position-y":.035,receiveShadow:!0,castShadow:!0,children:[(0,o.jsx)("cylinderGeometry",{args:[1.75,1.75,.07,96]}),(0,o.jsx)("meshStandardMaterial",{color:"#dcdbd7",roughness:.5,metalness:.15})]}),(0,o.jsxs)("mesh",{"position-y":.07+.001,"rotation-x":-Math.PI/2,children:[(0,o.jsx)("ringGeometry",{args:[1.63,1.65,96]}),(0,o.jsx)("meshBasicMaterial",{color:ec,transparent:!0,opacity:.5})]}),s&&(0,o.jsx)(a.Suspense,{fallback:null,children:(0,o.jsx)(ew,{url:t,motionUrl:i,index:e,progress:p,shown:d,still:n,onPart:h,onLoaded:g,onMotion:r})})]}),l&&(0,o.jsx)(f.f,{"position-y":.002,scale:5.95,far:1.6*3.2,blur:2.6,opacity:.4,resolution:512,color:"#111419"})]})}function eb({urls:e,motions:t,progress:i,active:n,still:r,turnRef:s,onPart:d,onFirst:f,onMotion:p}){let[m,h]=(0,a.useState)(0),[y,v]=(0,a.useState)([]),x=(0,a.useCallback)((e,t)=>{h(t=>Math.max(t,e+1)),v(i=>{let n=i.slice();return n[e]=t,n}),0===e&&f()},[f]),w=(0,a.useRef)(null),S=(0,a.useMemo)(()=>new l.t,[]),b=(e.length-1)*14/2;return(0,c.f)(()=>{let[t,n]=(0,ed.M)(i.current??0,e.length),r=(t+n)*14;S.position.set(r,0,0),S.updateMatrixWorld(),w.current?.position.set(r-4,9,6)}),(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)("color",{attach:"background",args:[el]}),(0,o.jsx)("fog",{attach:"fog",args:[el,12,30]}),(0,o.jsx)("hemisphereLight",{args:["#ffffff","#e7e6e3",1.1]}),(0,o.jsx)("directionalLight",{ref:w,target:S,intensity:2.4,castShadow:!0,"shadow-mapSize":[2048,2048],"shadow-camera-left":-5,"shadow-camera-right":5,"shadow-camera-top":5,"shadow-camera-bottom":-5,"shadow-bias":-3e-4,"shadow-normalBias":.02}),(0,o.jsx)("primitive",{object:S}),(0,o.jsxs)(u.f,{resolution:256,frames:1,children:[(0,o.jsx)(O,{form:"rect",intensity:3,position:[0,6,4],"rotation-x":-Math.PI/3,scale:[10,4]}),(0,o.jsx)(O,{form:"rect",intensity:1.4,position:[-7,3,0],"rotation-y":Math.PI/2,scale:[6,4]}),(0,o.jsx)(O,{form:"rect",intensity:1,position:[7,3,-2],"rotation-y":-Math.PI/2,scale:[6,4]}),(0,o.jsx)(O,{form:"ring",intensity:.6,color:ec,position:[0,2,-8],scale:4})]}),(0,o.jsxs)("mesh",{"rotation-x":-Math.PI/2,position:[b,-.001,0],receiveShadow:!0,children:[(0,o.jsx)("planeGeometry",{args:[400,400]}),(0,o.jsx)("meshStandardMaterial",{color:el,roughness:1})]}),(0,o.jsx)(g,{position:[b,.001,0],args:[400,400],cellSize:.25,cellThickness:.6,cellColor:"#d9d8d3",sectionSize:1.25,sectionThickness:1,sectionColor:"#bcc4e6",fadeDistance:26,fadeStrength:1.6,infiniteGrid:!0}),e.map((e,a)=>(0,o.jsx)(eS,{index:a,url:e,load:a<=Math.max(m,n),near:1>=Math.abs(a-n),shown:a===n,spin:!r,still:r,motionUrl:t[a]??null,onMotion:p,progress:i,turnRef:n===a?s:null,onPart:d,onLoaded:x},e)),(0,o.jsx)(ey,{progress:i,count:e.length,still:r,apart:y})]})}e.s(["default",0,function(e){return(0,o.jsx)(s.f,{shadows:!0,dpr:[1,1.75],camera:{fov:32,near:.1,far:120},fallback:null,children:(0,o.jsx)(eb,{...e})})}],91174)},7386,function(e){e.n(e.i(91174))}]);