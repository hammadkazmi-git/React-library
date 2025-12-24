import React, { useState } from "react";
import { Button, Card, Modal } from "./";

function App() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <Card title="Demo Card">
        <Button variant="primary" onClick={() => setModalOpen(true)}>
          Open Modal
        </Button>
      </Card>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
        This is modal content.
      </Modal>
    </>
  );
}

export default App;
