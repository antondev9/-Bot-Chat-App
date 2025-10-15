import React, { Suspense } from "react";
import "./styles.css";
import Loading from "./components/loading";

const Chat = React.lazy(() => import("./components/chat/Chat"));

export default function App() {
  return (
    <div className="App">
      <Suspense fallback={<Loading />}>
        <Chat />
      </Suspense>
    </div>
  );
}
