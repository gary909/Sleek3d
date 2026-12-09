import * as THREE from "three";

// Angle of a point around the vertical axis through the pivot, used by the yaw
// handles. Positive turns from +Z towards +X, which matches a positive +Y turn.
export function yawAngle(centre, point) {
  return Math.atan2(point.x - centre.x, point.z - centre.z);
}

export function snapAngle(angle, step) {
  if (!(step > 0)) return angle;
  return Math.round(angle / step) * step;
}

// Spin every object around the pivot: positions orbit it and orientations are
// premultiplied, so a multi-selection rotates as one rigid piece.
export function applyRotation(snapshots, pivot, axis, angle) {
  const q = new THREE.Quaternion().setFromAxisAngle(axis, angle);
  snapshots.forEach(({ object, position, quaternion }) => {
    const offset = new THREE.Vector3().subVectors(position, pivot).applyQuaternion(q);
    object.position.copy(pivot).add(offset);
    object.quaternion.copy(q).multiply(quaternion);
  });
}

export function restoreRotations(snapshots) {
  snapshots.forEach(({ object, position, quaternion, turnY, turnX, turnZ }) => {
    object.position.copy(position);
    object.quaternion.copy(quaternion);
    if (turnY !== undefined) object.userData.turnY = turnY;
    if (turnX !== undefined) object.userData.turnX = turnX;
    if (turnZ !== undefined) object.userData.turnZ = turnZ;
  });
}
