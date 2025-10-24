import type { ThreeEvent } from "@react-three/fiber";
import { useState, type JSX } from "react";
import type { Vector2, Vector3 } from "three";
import TraceLine from "../meshes/traceLine/TraceLine";
import TriggerPlane from "../meshes/TriggerPlane";

interface LineDrawerProps {
    spacePosition: Vector3;
    spaceSize: Vector2;
    spaceRotation: Vector3;
    onComplete: (start: Vector3, end: Vector3) => void;
    toRender:  ((start: Vector3, end: Vector3) => JSX.Element) | null;
}

enum Mouse {
    Left = 0,
    Right = 2
};

const LineDrawer = ({spacePosition, spaceSize, spaceRotation, onComplete = (()=>{}), toRender = null} : LineDrawerProps) => {
    const [startPoint, setStartPoint] = useState<Vector3 | null>();
    const [endPoint, setEndPoint] = useState<Vector3 | null>();

    const clickHandler = (event : ThreeEvent<"pointerdown">) => {
        if (event.button === Mouse.Right) {
            setStartPoint(null);
            setEndPoint(null);
        }
        else if (event.button === Mouse.Left && !startPoint) {
            setStartPoint(event.point);
        }
        else if (event.button === Mouse.Left && startPoint && endPoint) {
            onComplete(startPoint, endPoint);
            setStartPoint(null);
            setEndPoint(null);
        }
    }

    const MoveHandler = (event : ThreeEvent<"pointermove">) => {
        if (startPoint) setEndPoint(event.point);
    };

    return (
        <>
            {(startPoint && endPoint) && <TraceLine start={startPoint} end={endPoint} />}
            {(startPoint && endPoint && toRender) && toRender(startPoint, endPoint)}
            <TriggerPlane 
                position={spacePosition}
                size={spaceSize}
                rotation={spaceRotation}
                onClick={clickHandler}
                onMove={MoveHandler} />
        </>
    );

};

export default LineDrawer;