import { Badge, Button, Card, Col, Container, Row } from "react-bootstrap";

import Description from "./description.jsx";
import Image from "./image.jsx";
import Name from "./name.jsx";
import Price from "./price.jsx";

const firstName = "";

function App() {
  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "48px 16px",
        background:
          "radial-gradient(circle at top, rgba(255, 199, 95, 0.28), transparent 30%), linear-gradient(135deg, #0f172a 0%, #111827 48%, #1f2937 100%)",
      }}>
      <Container>
        <Row
          className="justify-content-center align-items-center"
          style={{ minHeight: "calc(100vh - 96px)" }}>
          <Col xs={12} md={9} lg={6}>
            <Card
              className="border-0 shadow-lg overflow-hidden"
              style={{
                borderRadius: "28px",
                background: "rgba(255, 255, 255, 0.94)",
                backdropFilter: "blur(18px)",
              }}>
              <div
                style={{
                  padding: "14px 18px",
                  background: "linear-gradient(90deg, #f97316, #fb7185)",
                }}>
                <Badge
                  bg="light"
                  text="dark"
                  className="px-3 py-2 rounded-pill">
                  Featured Product
                </Badge>
              </div>

              <Image />

              <Card.Body className="p-4 p-md-5 text-center">
                <Name />
                <div className="my-3">
                  <Price />
                </div>
                <Description />

                <Button
                  variant="dark"
                  className="mt-4 px-4 py-2 rounded-pill"
                  style={{ letterSpacing: "0.04em" }}>
                  Add to Cart
                </Button>
              </Card.Body>
            </Card>

            <section className="text-center mt-4 text-white">
              <h2 className="fw-semibold mb-2">
                Hello, {firstName ? firstName : "there!"}
              </h2>

              {firstName && (
                <div className="d-flex justify-content-center mt-3">
                  <img
                    src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=240&q=80"
                    alt={`${firstName} profile`}
                    style={{
                      width: "120px",
                      height: "120px",
                      objectFit: "cover",
                      borderRadius: "999px",
                      border: "4px solid rgba(255,255,255,0.7)",
                      boxShadow: "0 18px 40px rgba(0,0,0,0.28)",
                    }}
                  />
                </div>
              )}
            </section>
          </Col>
        </Row>
      </Container>
    </main>
  );
}

export default App;
