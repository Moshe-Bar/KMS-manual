import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Paper, TextField, Button, Box, Typography, Alert, CircularProgress } from "@mui/material";
import { useAuth } from "../context/AuthContext";

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          mt: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          minHeight: "100vh",
        }}>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
          Login
        </Typography>
        <Paper sx={{ p: 4, width: "100%", boxShadow: 3, borderRadius: 2 }}>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} fullWidth required variant="outlined" />
            <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} fullWidth required variant="outlined" />
            <Button variant="contained" type="submit" disabled={loading} sx={{ mt: 2, py: 1.5, fontWeight: "bold" }}>
              {loading ? <CircularProgress size={24} /> : "Login"}
            </Button>
          </Box>
          <Box sx={{ mt: 3, textAlign: "center" }}>
            <Typography variant="body2">
              Don't have an account?{" "}
              <Button onClick={() => navigate("/register")} sx={{ textTransform: "none" }}>
                Register here
              </Button>
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};
