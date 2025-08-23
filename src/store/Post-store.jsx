import { createContext, useEffect, useReducer } from "react";
import { initialState, reducer } from "./Post-reducer";
import { useNavigate } from "react-router-dom";

export const Postcontext = createContext([]);

const Post_store = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts"
        );
        if (!response.ok) {
          throw new Error("Failed to fecth Posts");
        }
        const data = await response.json();
        dispatch({ type: "SET-POSTS", payload: data.slice(0, 8) });
      } catch (error) {
        console.error("Error : ", error);
      }
    };
    fetchPosts();
  }, []);
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (state.newPost.title === "" || state.newPost.body === "") {
      alert("Enter Something");
      return;
    }
    const uniqueId = Date.now();
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          headers: { "Content-type": "application/json" },
          body: JSON.stringify({
            title: state.newPost.title,
            body: state.newPost.body,
          }),
        }
      );
      if (!response.ok) {
        throw new Error("Failed to Add post");
      }
      const data = await response.json();
      const postWithId = { ...data, id: uniqueId };
      dispatch({ type: "ADD-POSTS", payload: postWithId });
    } catch (error) {
      console.error("Error : ", error);
    }
    navigate("/");
  };
  const handleDelete = async (id) => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        {
          method: "DELETE",
        }
      );
      if (!response.ok) {
        throw new Error("Failed to Delete");
      }
      dispatch({ type: "DELETE-POST", payload: id });
    } catch (error) {
      console.error("Error : ", error);
    }
  };
  const handleEdit = (post) => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${post.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: post.id,
        title: post.title,
        body: post.body,
      }),
    })
      .then((response) => response.json())
      .catch((error) => console.log("Error:", error));

    // try {
    // const response = await fetch(
    //   `https://jsonplaceholder.typicode.com/posts/${post.id}`,
    //   {
    //     method: "PUT",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify({
    //       id: post.id,
    //       title: post.title,
    //       body: post.body,
    //     }),
    //   }
    // );
    // if (!response.ok) {
    //   throw "Failed to Edit post";
    // }
    dispatch({
      type: "UPDATE",
      payload: { id: post.id, title: post.title, body: post.body },
    });
    // } catch (error) {
    // console.error("Error : ", error);
    // }
  };
  const setNewPost = (newPost) => {
    dispatch({ type: "NEW-POST", payload: newPost });
  };
  return (
    <>
      <Postcontext.Provider
        value={{
          posts: state.posts,
          handleSubmit,
          newPost: state.newPost,
          setNewPost,
          handleDelete,
          handleEdit,
        }}
      >
        {children}
      </Postcontext.Provider>
    </>
  );
};

export default Post_store;
