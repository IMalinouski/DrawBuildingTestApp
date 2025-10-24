import type { Vector3 } from "three";

interface PointProps {
    position: Vector3;
    color?: string;
}

const Point = ({position, color = "orange"} : PointProps) => {
    return (
        <mesh position={position}>
            <sphereGeometry args={[0.1, 10, 10]}/>
            <meshBasicMaterial color={color}/>
        </mesh>
    )
};

export default Point;