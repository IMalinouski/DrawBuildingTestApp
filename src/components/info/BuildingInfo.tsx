import { useSelector } from "react-redux";
import type { RootState } from "../../redux/store";
import { Card } from "antd";

const BuildingInfo = () => {
    const info = useSelector((state : RootState) => state.rectData.value);

    return (
        <>
        <Card title="Building Info" style={{marginBottom: "30px"}}>
            {info?  
            <>
                <p>position: {`[${info?.position.map(el => el.toFixed(3)).join(" ", )}]`}</p>
                <p>size: {`[${info?.size.map(el => el.toFixed(3)).join(" ", )}]`}</p>
                <p>rotation: {`[${info?.rotation.map(el => el.toFixed(3)).join(" ", )}]`}</p>
            </> : <p>there is no building on the plane</p>}
        </Card>
        <Card title="controls">
            <p>1th LMB: start draw line inside border</p>
            <p>2th LMB: create building</p>
            <p>RMB(while drawing): cancel drawing</p>
            <p>RMB: rotate scene</p>
        </Card>
        </>
    )
};

export default BuildingInfo;