import { DoubleSide } from 'three';

const Ground = ({color = "#8edea3"} : {color? : string}) => {
    return (
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[20, 20]} />
            <meshStandardMaterial color={color} side={ DoubleSide }/>
        </mesh>
    );
};

export default Ground;