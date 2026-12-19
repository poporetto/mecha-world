import * as THREE from 'three';

// A periodic tile shared across creatures and equipment. R is scale relief,
// G is grain, B is a sparse layer of fine scratches. Mipmaps fade the relief
// before it starts to shimmer at city-scale camera distances.
let tile: THREE.DataTexture | undefined;
function surfaceTile() {
  if (tile) return tile;
  const size = 256, cells = 12;
  const pixels = new Uint8Array(size * size * 4);
  let seed = 233;
  const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const seeds = Array.from({ length: cells*cells }, () => [random(), random(), random()]);
  for (let y = 0; y < size; ++y) for (let x = 0; x < size; ++x) {
    const u = x/size*cells, v = y/size*cells;
    let nearest = 10, second = 10, weight = 0;
    for (let j = Math.floor(v)-1; j <= Math.floor(v)+1; ++j) {
      for (let i = Math.floor(u)-1; i <= Math.floor(u)+1; ++i) {
        const [a,b,c] = seeds[(j+cells)%cells*cells + (i+cells)%cells];
        const dx = u-i-0.15-a*0.7, dy = v-j-0.15-b*0.7;
        const d = dx*dx + dy*dy;
        if (d < nearest) { second = nearest; nearest = d; weight = c; }
        else if (d < second) second = d;
      }
    }
    const grain = random();
    const dome = Math.min(1, Math.sqrt(second)-Math.sqrt(nearest));
    const relief = Math.min(1, dome*6) * (0.45+0.22*weight+0.22*dome) + grain*0.1;
    pixels.set([relief*255, grain*255, 0, 255], (y*size+x)*4);
  }
  for (let i = 0; i < 181; ++i) {
    const x = random()*size, y = random()*size, angle = random()*Math.PI;
    const length = 3 + random()**4*47;
    for (let j = 0; j < length; j++) {
      const u = Math.floor(x+j*Math.cos(angle)+size)%size;
      const v = Math.floor(y+j*Math.sin(angle))%size;
      pixels[(v*size+u)*4+2] = Math.sin(j/length*Math.PI)*220;
    }
  }
  tile = new THREE.DataTexture(pixels,size,size);
  tile.wrapS = tile.wrapT = THREE.RepeatWrapping;
  tile.generateMipmaps = true;
  tile.minFilter = THREE.LinearMipmapLinearFilter;
  tile.magFilter = THREE.LinearFilter;
  tile.needsUpdate = true;
  return tile;
}

// Project in part-local space so the grain follows the skeleton. Blending
// three projections avoids UV seams across the signed-distance sculpts.
export function surfaceDetail(shader: THREE.WebGLProgramParametersWithUniforms, hide: boolean) {
  shader.uniforms.uSurface = {value: surfaceTile()};
  const varyings = 'varying vec3 vPartPoint; varying vec3 vPartNormal;\n';
  shader.vertexShader = varyings + shader.vertexShader.replace('#include <begin_vertex>', `
    #include <begin_vertex>
    vPartPoint = position * ${hide ? '0.39' : '1.6'};
    vPartNormal = normal;
  `);
  shader.fragmentShader = varyings + 'uniform sampler2D uSurface;\n' + shader.fragmentShader
    .replace('#include <color_fragment>', `
      #include <color_fragment>
      vec3 w = abs(vPartNormal);
      w *= w;
      w *= w;
      w /= max(0.0001, w.x + w.y + w.z);
      vec3 grain = texture2D(uSurface, vPartPoint.yz).rgb*w.x
                 + texture2D(uSurface, vPartPoint.xz).rgb*w.y
                 + texture2D(uSurface, vPartPoint.xy).rgb*w.z;
      ${hide ? `
        diffuseColor.rgb *= 0.58 + grain.r*0.68;
        float relief = grain.r*0.026;
      ` : `
        diffuseColor.rgb *= 0.94 + grain.g*0.08;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.47,0.52,0.6), grain.b*0.165);
        float relief = (grain.g-grain.b)*0.00032;
      `}
    `)
    .replace('#include <roughnessmap_fragment>', `
      #include <roughnessmap_fragment>
      roughnessFactor = clamp(roughnessFactor + (grain.g-0.5)*0.23 + grain.b*0.21,0.14,1.0);
    `)
    .replace('#include <normal_fragment_maps>', `
      #include <normal_fragment_maps>
      vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
      vec3 r1 = cross(dy,normal), r2 = cross(normal,dx);
      float det = dot(dx,r1);
      vec3 grad = dFdx(relief)*r1 + dFdy(relief)*r2;
      normal = normalize(normal - grad*sign(det)/max(abs(det),0.000001));
    `);
}
