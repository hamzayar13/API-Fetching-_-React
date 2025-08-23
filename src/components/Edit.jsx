import React, { useReducer, useEffect, useContext } from "react";
import { Postcontext } from "../store/Post-store";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";

const initialState = { title: "", body: "" };

const reducer = (state, action) => {
  switch (action.type) {
    case "UPDATE-POST":
      return { ...state, [action.name]: action.value };
    case "SET-POST":
      return { title: action.payload.title, body: action.payload.body };
    default:
      return state;
  }
};

const Edit = () => {
  const [editData, dispatch] = useReducer(reducer, initialState);
  const { posts, handleEdit } = useContext(Postcontext);
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((post) => post.id === Number(id));

  useEffect(() => {
    if (post) {
      dispatch({
        type: "SET-POST",
        payload: {
          title: post.title,
          body: post.body,
        },
      });
    }
  }, [post]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch({ type: "UPDATE-POST", name, value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editData.title === post.title && editData.body === post.body) {
      alert("Edit Something");
      return;
    }
    if (!editData.title || !editData.body) {
      alert("Please fill in both title and body");
      return;
    }
    handleEdit({
      id: Number(id),
      title: editData.title,
      body: editData.body,
    });
    navigate("/");
  };

  if (!post) {
    return (
      <Container className="mt-4">
        <h2>Post not found</h2>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <h1>Edit Post</h1>
      <Row className="justify-content-md-center">
        <Col md={6}>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formTitle">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={editData.title}
                onChange={handleChange}
                placeholder="Enter title"
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBody">
              <Form.Label>Body</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                name="body"
                value={editData.body}
                onChange={handleChange}
                placeholder="Enter body"
              />
            </Form.Group>
            <Button variant="primary" type="submit">
              Update Post
            </Button>
            <Button
              variant="secondary"
              className="ms-2"
              onClick={() => navigate("/")}
            >
              Cancel
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default Edit;
