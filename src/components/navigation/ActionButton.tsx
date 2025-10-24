import { Button } from "antd";
import type { ReactNode } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../redux/store";
import { changeTargetAction } from "../../redux/slices/targetActionSlice";
import type { ActionType } from "../../redux/types/ActionType";

interface ActionButtonProps {
    action: ActionType;
    icon: ReactNode
}

const ActionButton = ({action, icon} : ActionButtonProps) => {
    const targetAction = useSelector((state : RootState) => state.targetAction.value);
    const dispatch = useDispatch();
    return (
        <Button
            onClick={() => dispatch(changeTargetAction(action))} 
            style={{margin: "0 10px"}}
            variant={action === targetAction ? "solid" : "dashed"}
            color="primary"
            icon={icon} />
    );
};
export default ActionButton;