import { Object3D, Vector3 } from "three";

// meh
const W = 3;
const H = 0.3;

export const CalcBoxProps = (start: Vector3, end: Vector3) => {
    const size = new Vector3(W, H, start.distanceTo(end));
    const position = new Vector3().lerpVectors(start, end, 0.5);

    const tempObj = new Object3D();
    tempObj.position.copy(position);
    tempObj.lookAt(end);
    
    position.y += H / 2;
    const rotation = new Vector3().setFromEuler(tempObj.rotation);
    return {size, position, rotation};
};