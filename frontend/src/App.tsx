import { useEffect } from "react";
import RouteCompoenent from "./routes/RouteComponent";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "./app/store";
import { restoreSession } from "./features/auth/authThunk";

const App = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  return <RouteCompoenent />;
};

export default App;
