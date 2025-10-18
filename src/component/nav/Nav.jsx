import "./Nav.css";
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Image from 'react-bootstrap/Image';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function NavSearch() {
  return (
    <Navbar expand="lg" bg="light" className="shadow-sm">
      <Container fluid>
        {/* 🔹 LOGO + NOMBRE ALINEADOS */}
        <div className="d-flex align-items-center">
          <Image
            src="/react.svg"
            width="35"
            height="35"
            className="me-2"
            alt="Logo Colmena"
          />
          <Navbar.Brand href="#" className="fw-bold fs-4 text-dark">
            Colmena
          </Navbar.Brand>
        </div>

        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link href="#action1">Inicio</Nav.Link>
            <NavDropdown title="Listas" id="navbarScrollingDropdown">
              <NavDropdown.Item href="#action3">Tu Lista</NavDropdown.Item>
              <NavDropdown.Item href="#action4">
                Lista Compartida
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>

          {/* 🔹 BUSCADOR */}
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Buscar película..."
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">Buscar</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
