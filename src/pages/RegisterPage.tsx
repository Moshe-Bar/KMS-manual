import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Paper, TextField, Button, Box, Typography, Alert } from "@mui/material";
import { useAuth } from "../context/AuthContext";

export const RegisterPage: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      await register(email, password, name);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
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
          Register
        </Typography>
        <Paper sx={{ p: 4, width: "100%", boxShadow: 3, borderRadius: 2 }}>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField label="Full Name" value={name} onChange={e => setName(e.target.value)} fullWidth required />
            <TextField label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} fullWidth required />
            <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} fullWidth required helperText="At least 6 characters" />
            <TextField label="Confirm Password" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} fullWidth required />
            <Button variant="contained" type="submit" disabled={loading} sx={{ mt: 2, py: 1.5, fontWeight: "bold" }}>
              {loading ? <CircularProgress size={24} /> : "Register"}
            </Button>
          </Box>
          <Box sx={{ mt: 3, textAlign: "center" }}>
            <Typography variant="body2">
              Already have an account?{" "}
              <Button onClick={() => navigate("/login")} sx={{ textTransform: "none" }}>
                Login here
              </Button>
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};
