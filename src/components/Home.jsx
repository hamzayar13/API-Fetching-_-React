import { useContext } from "react";
import { Postcontext } from "../store/Post-store";
import { NavLink } from "react-router-dom";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
const Home = () => {
  const { posts, handleDelete } = useContext(Postcontext);
  const handleLogOut = async () => {
    try {
      await signOut(auth);
      console.log("Logged Out Successfully");
    } catch (error) {
      console.error("Sign out Error", error.message);
    }
  };
  return (
    <>
      <div className="d-flex justify-content-between align-items-center my-4">
        <div>
          <h2 className="mb-1">All Posts</h2>
        </div>
        <NavLink to={"/add"} className="btn btn-success">
          + Add New Post
        </NavLink>
      </div>
      <ul className="list-container">
        {posts.map((post) => (
          <li className="list" key={post.id}>
            <div className="card d-flex flex-column" style={{ width: "18rem" }}>
              <div className="card-body flex-grow-1">
                <div className="card-title">
                  <h5 className="card-title">{post.title}</h5>
                </div>
                <p className="card-text">{post.body}</p>
              </div>
              <div className="card-footer">
                <button
                  className="btn btn-primary btn-delete"
                  onClick={() => handleDelete(post.id)}
                >
                  Delete
                </button>
                <NavLink
                  to={`/edit/${post.id}`}
                  className="btn btn-primary btn-edit"
                >
                  Edit Post
                </NavLink>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <button className="btn btn-primary logout" onClick={handleLogOut}>
        Log out
      </button>
    </>
  );
};

export default Home;
