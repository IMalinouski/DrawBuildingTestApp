import type { Vector3 } from "three";
import Point from "./Point";
import { Line } from "@react-three/drei";

interface TraceLineProps {
    start: Vector3;
    end: Vector3;
    color?: string
}

const TraceLine = ({start, end, color = "orange"} : TraceLineProps) => {
    return (
        <>
            <Point position={start} color={color} />
            <Line points={[start, end]} color={color} />
            <Point position={end} color={color} />
        </>
    );
};

export default TraceLine;