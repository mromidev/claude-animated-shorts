// World: shared lights, two sets (formal office / classroom memory) and the character billboards of the current shot.
import * as THREE from "three";
import { onStage, poseAt, shotAt } from "./timeline";
import { ToonSprite, radialTex } from "./kit";
import { Classroom, Office } from "./sets";

export class World {
  root = new THREE.Group(); office = new Office(); room = new Classroom(); toons: ToonSprite[];
  constructor() {
    const r = this.root;
    r.add(new THREE.HemisphereLight("#d9d0f2", "#5a4048", 1.7));
    const key = new THREE.DirectionalLight("#FFE2BE", 2.1); key.position.set(-3.5, 5.5, 6); key.target.position.set(-0.5, 0, -1); key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -7, right: 7, top: 6, bottom: -6, near: 0.5, far: 24 });
    key.shadow.bias = -0.0004; key.shadow.normalBias = 0.03; key.shadow.radius = 5; r.add(key, key.target);
    const sh = radialTex("rgba(255,255,255,1)", "rgba(255,255,255,0)");
    this.toons = [new ToonSprite("alan", sh, 1), new ToonSprite("interviewer", sh, 1.02), new ToonSprite("teacher", sh, 0.97)];
    r.add(this.office.root, this.room.root); for (const t of this.toons) r.add(t.shadow, t.mesh);
  }
  update(f: number, cam: THREE.PerspectiveCamera) {
    const pose = poseAt(f), set = shotAt(f).set;
    cam.position.set(...pose.p); cam.up.set(0, 1, 0); cam.lookAt(...pose.t);
    if (cam.fov !== pose.fov) { cam.fov = pose.fov; cam.updateProjectionMatrix(); }
    this.office.root.visible = set === "office"; this.room.root.visible = set === "class";
    for (const t of this.toons) { const on = onStage(t.who, f); t.mesh.visible = t.shadow.visible = on; if (on) t.update(f, cam); }
    this.office.update(f);
    return pose;
  }
}
