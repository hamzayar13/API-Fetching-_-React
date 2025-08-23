export const initialState = {
  posts: [],
  newPost: { title: "", body: "" },
};
export const reducer = (state, action) => {
  switch (action.type) {
    case "SET-POSTS": {
      return { ...state, posts: action.payload };
    }
    case "ADD-POSTS": {
      return {
        ...state,
        posts: [action.payload, ...state.posts],
        newPost: { title: "", body: "" },
      };
    }
    case "DELETE-POST": {
      return {
        ...state,
        posts: state.posts.filter((post) => post.id !== action.payload),
      };
    }
    case "UPDATE": {
      return {
        ...state,
        posts: state.posts.map((post) =>
          post.id === action.payload.id ? { ...post, ...action.payload } : post
        ),
      };
    }
    case "NEW-POST": {
      return {
        ...state,
        newPost: action.payload,
      };
    }
  }
};
