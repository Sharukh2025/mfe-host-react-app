import React, { Suspense } from "react";

// Dynamically import remote component
const RemoteApp = React.lazy(() => import("remoteApp1/App"));

function App() {
  return (
    <div>
      <h1>Host App</h1>

      <Suspense fallback={<div>Loading Remote...</div>}>
        <RemoteApp />
      </Suspense>
    </div>
  );
}

export default App;
