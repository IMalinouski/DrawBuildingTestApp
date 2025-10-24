import { useDispatch } from "react-redux";
import { CalcBoxProps } from "../utils/calcBoxProps";
import { Vector2, Vector3 } from "three";
import Box from "../meshes/Box";
import { setRectData } from "../../../redux/slices/rectDataSlice";
import { threeRectToStoreRectData } from "../../../redux/rectDataMapper";
import LineDrawer from "../drawElements/LineDrawer";


const DrawBuilding = () => {
    
    const dispatch = useDispatch();

    const toRender = (start: Vector3, end: Vector3) => {
        return <Box opacity={0.3} {...CalcBoxProps(start, end)}/>;
    };

    const onComplete = (start: Vector3, end: Vector3) => {
        dispatch(setRectData(threeRectToStoreRectData(CalcBoxProps(start, end))));
    };

    return (
        <LineDrawer 
            spacePosition={new Vector3(0, 0.01, 0)}
            spaceSize={new Vector2(10, 10)}
            spaceRotation={new Vector3(-Math.PI / 2, 0, 0)}
            onComplete={onComplete} 
            toRender={toRender}/>
    );
};

export default DrawBuilding;