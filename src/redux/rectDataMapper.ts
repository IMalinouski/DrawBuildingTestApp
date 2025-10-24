import {Vector3} from "three";

export interface ThreeRectData {
    position: Vector3;
    rotation: Vector3;
    size: Vector3;
}

export interface StoreRectData {
    position: [number, number, number];
    rotation: [number, number, number];
    size: [number, number, number];
}

export const threeRectToStoreRectData = (threeRectData : ThreeRectData) : StoreRectData => {
    return {
        position: threeRectData.position.toArray(),
        rotation: threeRectData.rotation.toArray(),
        size: threeRectData.size.toArray()
    };
}

export const storeRectToThreeStoreRectData = (storeRectData : StoreRectData) : ThreeRectData => {
    return {
        position: new Vector3(...storeRectData.position),
        rotation: new Vector3(...storeRectData.rotation),
        size: new Vector3(...storeRectData.size)
    };
};