import { useContext, useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { auth } from "../firebase";
import { Auth_Context } from "../store/Auth-Context";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { Navigate, useNavigate } from "react-router-dom";

const Login = () => {
  const { user } = useContext(Auth_Context);
  const navigate = useNavigate();
  const [isSignin, setIsSignin] = useState(true);
  const [inputData, setInputData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    cnic: "",
    phone: "",
  });
  const [error, setError] = useState("");
  const handleSigninMethod = () => {
    setIsSignin(!isSignin);
  };
  if (user) {
    return <Navigate to="/posts" replace />;
  }
  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setInputData((data) => ({ ...data, [name]: value }));
  };
  const validateSignup = () => {
    if (!/^\d{13}$/.test(inputData.cnic)) {
      setError("CNIC must be exactly 13 digits, without dashes");
      return false;
    }

    if (!/^\d{11}$/.test(inputData.phone)) {
      setError("Phone number must be exactly 11 digits");
      return false;
    }

    if (inputData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }

    if (inputData.password !== inputData.confirmPassword) {
      setError("Passwords do not match");
      return false;
    }

    return true;
  };
  const handleOnSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (isSignin) {
        await signInWithEmailAndPassword(
          auth,
          inputData.email,
          inputData.password
        );
        console.log("Sign in Successfully");
        navigate("/posts");
      } else {
        if (!validateSignup()) return;
        await createUserWithEmailAndPassword(
          auth,
          inputData.email,
          inputData.password
        );
        console.log("Sign up Successfully");
        navigate("/posts");
      }
    } catch (error) {
      console.error("Authentication Errror", error.message);
      setError(error.message);
    }
  };
  return (
    <>
      <section className="auth-container">
        <Container>
          <Row className="justify-content-md-center">
            <Col md={6} lg={4}>
              <Card className="auth-card">
                <Card.Body>
                  {isSignin ? (
                    <>
                      <h2 className="auth-title">Sign In</h2>
                      <Form onSubmit={handleOnSubmit}>
                        <Form.Group className="mb-3" controlId="email">
                          <Form.Label>Email</Form.Label>
                          <Form.Control
                            type="email"
                            name="email"
                            value={inputData.email}
                            placeholder="Enter email here"
                            onChange={handleOnChange}
                          />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="password">
                          <Form.Label>Password</Form.Label>
                          <Form.Control
                            type="password"
                            placeholder="Enter password"
                            name="password"
                            value={inputData.password}
                            onChange={handleOnChange}
                          />
                        </Form.Group>
                        <Button
                          variant="primary"
                          type="submit"
                          className="w-100 mb-3"
                        >
                          Sign In
                        </Button>
                        {error && (
                          <p className="text-danger text-center mt-2">
                            Incorrect email or password
                          </p>
                        )}
                        <p className="text-center">
                          Don't have an account?
                          <span
                            className="toggle-link"
                            onClick={handleSigninMethod}
                          >
                            Create new account
                          </span>
                        </p>
                      </Form>
                    </>
                  ) : (
                    <>
                      <h2 className="auth-title">Sign Up</h2>
                      <Form onSubmit={handleOnSubmit}>
                        <Form.Group className="mb-3" controlId="name">
                          <Form.Label>Name</Form.Label>
                          <Form.Control
                            type="text"
                            name="name"
                            placeholder="Enter name here"
                          />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="email">
                          <Form.Label>Email</Form.Label>
                          <Form.Control
                            type="email"
                            name="email"
                            value={inputData.email}
                            placeholder="Enter email here"
                            onChange={handleOnChange}
                          />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="cnic">
                          <Form.Label>CNIC</Form.Label>
                          <Form.Control
                            type="text"
                            name="cnic"
                            maxLength={13}
                            value={inputData.cnic}
                            onChange={handleOnChange}
                            placeholder="Enter CNIC"
                          />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="phone">
                          <Form.Label>Phone</Form.Label>
                          <Form.Control
                            type="text"
                            name="phone"
                            maxLength={11}
                            value={inputData.phone}
                            onChange={handleOnChange}
                            placeholder="Enter Phone Number"
                          />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="dob">
                          <Form.Label>DOB</Form.Label>
                          <Form.Control type="date" name="date" />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="password">
                          <Form.Label>Password</Form.Label>
                          <Form.Control
                            type="password"
                            name="password"
                            value={inputData.password}
                            placeholder="Enter password"
                            onChange={handleOnChange}
                          />
                        </Form.Group>
                        <Form.Group
                          className="mb-3"
                          controlId="confirmPassword"
                        >
                          <Form.Label>Confirm Password</Form.Label>
                          <Form.Control
                            type="password"
                            name="confirmPassword"
                            value={inputData.confirmPassword}
                            onChange={handleOnChange}
                            placeholder="Confirm password"
                          />
                        </Form.Group>
                        <Button
                          variant="primary"
                          type="submit"
                          className="w-100 mb-3"
                        >
                          Sign Up
                        </Button>
                        {error && (
                          <p className="text-danger text-center mt-2">
                            {error}
                          </p>
                        )}
                        <p className="text-center">
                          Already have an account?
                          <span
                            className="toggle-link"
                            onClick={handleSigninMethod}
                          >
                            Sign In
                          </span>
                        </p>
                      </Form>
                    </>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Login;
