import { useSelector } from "react-redux";
import type { RootState } from "../../redux/store";
import DrawBuilding from "./actionsComponents/DrawBuilding";
import Box from "./meshes/Box";
import { storeRectToThreeStoreRectData } from "../../redux/rectDataMapper";
import { ActionType } from "../../redux/types/ActionType";


const Interactor = () => {
    const rectData = useSelector((state : RootState) => state.rectData.value);
    const targetAction = useSelector((state : RootState) => state.targetAction.value);

    return (
        <>
            {rectData && 
            <Box 
                {...storeRectToThreeStoreRectData(rectData)}
                useHover={targetAction === ActionType.Pick ? true : false} />}
            {targetAction === ActionType.CreateRect && <DrawBuilding />}
        </>
    );
};

export default Interactor;