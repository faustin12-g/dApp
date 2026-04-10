import React from "react";
import { ContractProvider } from "./context/ContractContext";
import AppContent from "./AppContent";

const App = () => {
return (
<ContractProvider>
<AppContent />
</ContractProvider>
);
};

export default App;
