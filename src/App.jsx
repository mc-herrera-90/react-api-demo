import { useState, useEffect } from "react";
import { Container, Row, Col, Card, ListGroup } from "react-bootstrap";
import { getCharacters } from "./services/api";

function App() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadCharacters() {
    const datos = await getCharacters(42);
    setCharacters(datos);
    setLoading(false);
  }

  function formatoStatus(character) {
    if (character.status === 'Alive') {
      return '🟢 Vivo'
    } else if(character.status === 'unknown') {
      return '🥷🏻 Desconocido'
    } else {
      return '🔴 Muerto'
    }
  }

  useEffect(() => {
    loadCharacters();
  }, [characters]);

  return loading ? <p>Cargando...</p> :
 (
    <>
      <h1>Listado</h1>
      <Container>
        <Row className="g-3">
          {characters.map((character) => (
            <Col xs={12} md={6} lg={4} key={character.id}>
              <Card>
                <Card.Img src={character.image} />
                <Card.Body>
                  <Card.Title>{character.name}</Card.Title>
                  <ListGroup>
                    <ListGroup.Item>{ formatoStatus(character) }</ListGroup.Item>
                    <ListGroup.Item>{ character.location.name }</ListGroup.Item>
                    <ListGroup.Item>{ character.gender }</ListGroup.Item>
                  </ListGroup>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  )
}

export default App;
