import { Outlet } from "react-router";
import CommonLayout from "./components/layouts/CommonLayout";

const App = () => {
  return (
    <CommonLayout>
      <p>heading</p>
      <Outlet />
    </CommonLayout>
  );
};

export default App;
