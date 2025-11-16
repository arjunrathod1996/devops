import { Button, Container, Typography } from "@mui/material";

function App() {
  return (
    <Container maxWidth="sm" style={{ marginTop: "40px" }}>
      <Typography variant="h4" fontWeight={600} gutterBottom>
        React + TypeScript + Vite + Material UI 🚀
      </Typography>

      <Button variant="contained" color="primary">
        Click Me
      </Button>
    </Container>
  );
}

export default App;
