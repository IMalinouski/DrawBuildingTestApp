import type { ThreeEvent } from "@react-three/fiber";
import type { Vector2, Vector3 } from "three";

interface TriggerPlaneProps {
    position: Vector3;
    size: Vector2;
    rotation: Vector3;
    onClick: (event: ThreeEvent<"pointerdown">) => void;
    onMove: (event: ThreeEvent<"pointermove">) => void;
}

const TriggerPlane = ({position, size, rotation, onClick, onMove} : TriggerPlaneProps) => {
    return (
        <mesh 
        position={position}
        rotation={[rotation.x, rotation.y, rotation.z]}
        onPointerDown={onClick}
        onPointerMove={onMove}>
            <planeGeometry args={[size.x, size.y]} />
            <meshBasicMaterial color={"white"} wireframe={true}/>           
        </mesh>
    );
};

export default TriggerPlane;