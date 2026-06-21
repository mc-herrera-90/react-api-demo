import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";

function App() {
  return (
    <Container>
      <Row>
        <Col className="border border-danger" xs={12} md={6} lg={4}>
          <img src="//robohash.org/1" alt="" />
        </Col>
      </Row>
    </Container>
  );
}

export default App;
