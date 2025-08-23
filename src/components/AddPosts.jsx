import { useContext } from "react";
import { Postcontext } from "../store/Post-store";

const AddPosts = () => {
  const { handleSubmit, newPost, setNewPost } = useContext(Postcontext);

  return (
    <div className="container my-5" style={{ maxWidth: "600px" }}>
      <h2 className="mb-4 text-center fw-bold">Add a New Post</h2>

      <form
        onSubmit={(e) => handleSubmit(e)}
        className="p-4 shadow rounded bg-light"
      >
        <div className="mb-3">
          <label className="form-label fw-semibold">Title</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter a catchy title"
            value={newPost.title}
            onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Post</label>
          <textarea
            className="form-control"
            rows="4"
            placeholder="What's on your mind?"
            value={newPost.body}
            onChange={(e) => setNewPost({ ...newPost, body: e.target.value })}
          ></textarea>
        </div>

        <div className="text-end">
          <button type="submit" className="btn btn-primary px-4">
            Post
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddPosts;
