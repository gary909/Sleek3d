// Screen-space scale shared by the on-object overlays (resize frame, rotation
// arcs, drag ruler): how many world units one pixel covers, and the constant
// on-screen height their readout chips all use.

export const CHIP_PX_H = 20; // readout chip height in screen pixels, at any zoom

export function worldPerPixel(camera, distance, viewportHeight) {
  if (!(viewportHeight > 0)) return 0;
  if (camera.isOrthographicCamera) {
    return ((camera.top - camera.bottom) / camera.zoom) / viewportHeight;
  }
  const halfFov = (camera.fov * Math.PI) / 360; // fov is vertical, in degrees
  return (2 * distance * Math.tan(halfFov)) / viewportHeight;
}
