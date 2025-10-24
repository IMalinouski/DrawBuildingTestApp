import { MOUSE } from "three";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Ground from "./meshes/Ground";
import Interactor from "./Interactor";

const Scene = () => {
    
    return (
        <Canvas camera={{position: [-10, 10, 10]}}>
            <ambientLight intensity={Math.PI / 2} />
            <directionalLight position={[3.3, 1.0, 4.4]} intensity={Math.PI * 2}/>
            <Ground />
            <Interactor />
            <OrbitControls mouseButtons={{RIGHT: MOUSE.ROTATE}} enablePan={false} />
        </Canvas>
    );
};

export default Scene;