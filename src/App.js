import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Navbar, Container, Card, Form, Button } from "react-bootstrap";

function App() {
  return (
    <>
      <div className="App">
        {/* Navbar */}
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand href="#">My React App</Navbar.Brand>
          </Container>
        </Navbar>

        {/* Heading */}
        <h1 className="text-center mt-4">Welcome to My App</h1>

        {/* Cards */}
        
         <Container className="d-flex justify-content-around mt-4 flex-wrap">
  <Card style={{ width: "18rem" }} className="mb-3">
    <Card.Body>
      <Card.Title>Card 1</Card.Title>
      <Card.Text>This is the first card.</Card.Text>
    </Card.Body>
  </Card>

  <Card style={{ width: "18rem" }} className="mb-3">
    <Card.Body>
      <Card.Title>Card 2</Card.Title>
      <Card.Text>This is the second card.</Card.Text>
    </Card.Body>
  </Card>

  <Card style={{ width: "18rem" }} className="mb-3">
    <Card.Body>
      <Card.Title>Card 3</Card.Title>
      <Card.Text>This is the third card.</Card.Text>
    </Card.Body>
  </Card>
</Container>


    {/* Form Section */}
<Container className="mt-4" style={{ maxWidth: "500px" }}>
  <h2 className="text-center mb-3">Contact Us</h2>
  <Form>
    <Form.Group className="mb-3" controlId="formBasicEmail">
      <Form.Label>Email address</Form.Label>
      <Form.Control type="email" placeholder="Enter email" />
    </Form.Group>

    <Form.Group className="mb-3" controlId="formBasicPassword">
      <Form.Label>Password</Form.Label>
      <Form.Control type="password" placeholder="Password" />
    </Form.Group>

    <Button variant="primary" type="submit" className="w-100">
      Submit
    </Button>
  </Form>
</Container>


      </div>
    </>
  );
}

export default App;
