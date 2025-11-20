import { useState } from "react";
import Auth from "./component/Auth";
import MasterProfileUI from "./component/MasterProfileUI";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <>
      {!isAuthenticated ? (
        <Auth onLogin={() => setIsAuthenticated(true)} />
      ) : (
        <MasterProfileUI />
      )}
    </>
  );
}