import { useState } from "react";
import type { Vector3 } from "three";

export interface BoxProps {
    size: Vector3
    position: Vector3;
    rotation: Vector3;
    useHover?: boolean;
    opacity?: number;
}

const Box = ({size, position, rotation, useHover = false, opacity = 1} : BoxProps) => {
    const [hovered, setHovered] = useState(false);

    return (
        <mesh
            position={[...position.toArray()]}
            rotation={[...rotation.toArray()]}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}>
            <boxGeometry args={[...size.toArray()]} />
            <meshStandardMaterial 
                color={(useHover && hovered) ? "orange" : "#ebebeb"} 
                transparent opacity={opacity} />
        </mesh>
    );
};

export default Box;