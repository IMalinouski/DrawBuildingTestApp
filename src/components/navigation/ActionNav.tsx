import { ActionType } from "../../redux/types/ActionType";
import ActionButton from "./ActionButton";
import { PlusOutlined, SelectOutlined } from "@ant-design/icons";

const ActionNav = () => {
    return (
        <nav>
            <ActionButton action={ActionType.Pick} icon={<SelectOutlined />} />
            <ActionButton action={ActionType.CreateRect} icon={<PlusOutlined />} />
        </nav>
    );
};

export default ActionNav;