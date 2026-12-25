import { Navigate, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Home from "./components/Home";
import AddPosts from "./components/AddPosts";
import { Auth_Context } from "./store/Auth-Context";
import WithLoading from "./components/WithLoading";
import "./App.css";
import Edit from "./components/Edit";
import { useContext } from "react";

// Created once, outside App, so a re-render does not throw away their state.
const HomeDelay = WithLoading(Home);
const EditDelay = WithLoading(Edit);

function App() {
  const { user, loading } = useContext(Auth_Context);

  if (loading) return null;

  return (
    <>
      {!user && <Login />}
      <Routes>
        <Route
          path="/posts"
          element={user ? <HomeDelay /> : <Navigate to="/" />}
        />
        <Route
          path="/add"
          element={user ? <AddPosts /> : <Navigate to="/" />}
        />
        <Route
          path="/edit/:id"
          element={user ? <EditDelay /> : <Navigate to="/" />}
        />
        <Route path="*" element={<Navigate to={user ? "/posts" : "/"} />} />
      </Routes>
    </>
  );
}

export default App;
