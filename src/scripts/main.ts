// Page behaviour, in the order it is set up. Each module wires itself up on import.
import './lang-switch'; // first: restores the reading position before smooth scrolling starts
import './smooth-scroll';
import './nav-highlight';
import './rooms-marquee';
import './demos';
import './reveal';
import './trail';
import './to-top';
import './sky';
import './projects-slider';
import './boot'; // the boot screen; cyber waits for it before the hero intro
import './cyber';
import './terminal';
import './motion';
import './tilt';

// three.js scenes load on their own chunk, after the page is up, and only with a real GPU:
// a software renderer (SwiftShader, llvmpipe) would draw them on the CPU and slow the whole page
import { reduceMotion } from './env';
const hasGpu = () => {
  const gl = document.createElement('canvas').getContext('webgl2');
  if (!gl) return false;
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return !/swiftshader|llvmpipe|softpipe|software/i.test(name);
};
if (!reduceMotion && hasGpu()) {
  const load = () => import('./three-fx');
  if ('requestIdleCallback' in window) requestIdleCallback(load, { timeout: 2000 }); else setTimeout(load, 300);
}
