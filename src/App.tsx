import { Layout, theme } from "antd";
import Scene from "./components/scene/Scene";
import ActionNav from "./components/navigation/ActionNav";
import BuildingInfo from "./components/info/BuildingInfo";

const { Header, Content, Sider, Footer} = Layout;

function App() {
  const {
    token: { colorBgContainer, borderRadiusLG }
  } = theme.useToken();

  return (
    <Layout style={{display: "flex", minHeight: "100vh"}}>
      <Header>
        <ActionNav />
      </Header>
      <div style={{padding: "30px", flex: "1 1 auto"}}>
        <Layout>
          <Sider width={300} style={{backgroundColor: "transparent"}}>
            <BuildingInfo />
          </Sider>
          <Content 
            style={{minHeight: 700, marginLeft: "30px", backgroundColor: colorBgContainer, borderRadius: borderRadiusLG}}>
            <Scene />
          </Content>
        </Layout>
      </div>
      <Footer style={{textAlign: "center"}}>
        Building Drawer ©2025 Created by MIL
      </Footer>
    </Layout>
  );
}

export default App
