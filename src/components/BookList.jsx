import { Component } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  ButtonGroup,
} from "react-bootstrap";
import fantasy from "../data/fantasy.json";

/* formatta i numeri come prezzi in euro all'italiana */
const euro = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
});

/* griglia di card generata dal file json */
class BookList extends Component {
  state = {
    ordine: "nessuno", // all'avvio i libri restano nell'ordine del json
  };

  render() {
    const libriOrdinati = [...fantasy]; // copia, sort modificherebbe l'array originale

    if (this.state.ordine === "titolo") {
      libriOrdinati.sort((a, b) => a.title.localeCompare(b.title));
    } else if (this.state.ordine === "prezzoAsc") {
      libriOrdinati.sort((a, b) => a.price - b.price);
    } else if (this.state.ordine === "prezzoDesc") {
      libriOrdinati.sort((a, b) => b.price - a.price);
    }
    return (
      <Container className="mb-4">
        <div className="d-flex justify-content-start mb-4">
          <ButtonGroup>
            <Button
              variant={
                this.state.ordine === "titolo" ? "primary" : "outline-primary"
              } // pieno se è quello attivo
              onClick={() => this.setState({ ordine: "titolo" })}
            >
              Titolo
            </Button>
            <Button
              variant={
                this.state.ordine === "prezzoAsc"
                  ? "primary"
                  : "outline-primary"
              }
              onClick={() => this.setState({ ordine: "prezzoAsc" })}
            >
              Prezzo ascendente
            </Button>
            <Button
              variant={
                this.state.ordine === "prezzoDesc"
                  ? "primary"
                  : "outline-primary"
              }
              onClick={() => this.setState({ ordine: "prezzoDesc" })}
            >
              Prezzo discendente
            </Button>
          </ButtonGroup>
        </div>

        <Row className="g-4">
          {libriOrdinati.map((libro) => (
            <Col xs={12} md={6} lg={4} xl={3} key={libro.asin}>
              {" "}
              <Card className="h-100">
                <Card.Img
                  variant="top"
                  src={libro.img}
                  alt={libro.title}
                  style={{ height: "350px", objectFit: "cover" }} // copertine tutte alte uguali
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="fs-6">{libro.title}</Card.Title>
                  <Card.Text className="mt-auto">
                    {euro.format(libro.price)}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    );
  }
}

export default BookList;
