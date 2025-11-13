// src/types/index.ts
export interface User {
  id: string;
  email: string;
  name: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials extends LoginCredentials {
  name: string;
}

// src/context/AuthContext.tsx
import React, { createContext, useContext, useState, ReactNode } from "react";
import { User } from "../types";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      // Simulate API call
      if (email && password.length >= 6) {
        setUser({
          id: "1",
          email,
          name: email.split("@")[0],
        });
      } else {
        throw new Error("Invalid credentials");
      }
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, password: string, name: string) => {
    setLoading(true);
    try {
      if (email && password.length >= 6 && name) {
        setUser({
          id: "1",
          email,
          name,
        });
      } else {
        throw new Error("Invalid registration data");
      }
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

// src/components/ProtectedRoute.tsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { CircularProgress, Box } from "@mui/material";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }

  return user ? <>{children}</> : <Navigate to="/login" replace />;
};

// src/pages/LoginPage.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Paper, TextField, Button, Box, Typography, Alert } from "@mui/material";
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
        <Paper sx={{ p: 4, width: "100%", boxShadow: 2 }}>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} fullWidth required variant="outlined" />
            <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} fullWidth required variant="outlined" />
            <Button variant="contained" type="submit" disabled={loading} sx={{ mt: 2, py: 1.5 }}>
              {loading ? "Logging in..." : "Login"}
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

// src/pages/RegisterPage.tsx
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
        <Paper sx={{ p: 4, width: "100%", boxShadow: 2 }}>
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
            <Button variant="contained" type="submit" disabled={loading} sx={{ mt: 2, py: 1.5 }}>
              {loading ? "Registering..." : "Register"}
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

// src/pages/Dashboard.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, AppBar, Toolbar, Typography, Button, Container, Tabs, Tab, Paper, Card, CardContent, Grid } from "@mui/material";
import { useAuth } from "../context/AuthContext";
import { OverviewTab } from "../components/tabs/OverviewTab";
import { AnalyticsTab } from "../components/tabs/AnalyticsTab";
import { JobsTab } from "../components/tabs/JobsTab";
import { SettingsTab } from "../components/tabs/SettingsTab";

export const Dashboard: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const renderTabContent = () => {
    switch (tabValue) {
      case 0:
        return <OverviewTab />;
      case 1:
        return <AnalyticsTab />;
      case 2:
        return <JobsTab />;
      case 3:
        return <SettingsTab />;
      default:
        return <OverviewTab />;
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh", bgcolor: "#f5f5f5" }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            Management Dashboard
          </Typography>
          <Typography sx={{ mr: 3, fontSize: "0.95rem" }}>
            Welcome, <strong>{user?.name}</strong>
          </Typography>
          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4, flex: 1 }}>
        <Paper sx={{ mb: 3 }}>
          <Tabs value={tabValue} onChange={handleTabChange} indicatorColor="primary" textColor="primary">
            <Tab label="Overview" />
            <Tab label="Analytics" />
            <Tab label="Jobs" />
            <Tab label="Settings" />
          </Tabs>
        </Paper>

        <Box sx={{ pt: 2 }}>{renderTabContent()}</Box>
      </Container>
    </Box>
  );
};

// src/components/tabs/OverviewTab.tsx
import React from "react";
import { Grid, Card, CardContent, Typography } from "@mui/material";

export const OverviewTab: React.FC = () => (
  <Grid container spacing={3}>
    <Grid item xs={12} sm={6} md={3}>
      <Card>
        <CardContent>
          <Typography color="textSecondary" gutterBottom>
            Total Users
          </Typography>
          <Typography variant="h5">1,234</Typography>
        </CardContent>
      </Card>
    </Grid>
    <Grid item xs={12} sm={6} md={3}>
      <Card>
        <CardContent>
          <Typography color="textSecondary" gutterBottom>
            Active Sessions
          </Typography>
          <Typography variant="h5">567</Typography>
        </CardContent>
      </Card>
    </Grid>
    <Grid item xs={12} sm={6} md={3}>
      <Card>
        <CardContent>
          <Typography color="textSecondary" gutterBottom>
            Revenue
          </Typography>
          <Typography variant="h5">$12,450</Typography>
        </CardContent>
      </Card>
    </Grid>
    <Grid item xs={12} sm={6} md={3}>
      <Card>
        <CardContent>
          <Typography color="textSecondary" gutterBottom>
            Conversion Rate
          </Typography>
          <Typography variant="h5">3.2%</Typography>
        </CardContent>
      </Card>
    </Grid>
  </Grid>
);

// src/components/tabs/AnalyticsTab.tsx
import React from "react";
import { Card, CardContent, Typography, Box, LinearProgress, Grid } from "@mui/material";

export const AnalyticsTab: React.FC = () => (
  <Grid container spacing={3}>
    <Grid item xs={12}>
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Analytics Overview
          </Typography>
          <Box sx={{ mt: 3 }}>
            <Typography variant="body2" gutterBottom>
              Traffic this month: 45%
            </Typography>
            <LinearProgress variant="determinate" value={45} sx={{ mb: 2 }} />
            <Typography variant="body2" gutterBottom>
              Engagement rate: 78%
            </Typography>
            <LinearProgress variant="determinate" value={78} sx={{ mb: 2 }} />
            <Typography variant="body2" gutterBottom>
              User retention: 92%
            </Typography>
            <LinearProgress variant="determinate" value={92} />
          </Box>
        </CardContent>
      </Card>
    </Grid>
  </Grid>
);

// src/types/index.ts (update to include)
export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  status: "open" | "closed" | "pending";
  type: "full-time" | "part-time" | "contract";
  postedDate: string;
  applicants: number;
}

// src/components/tabs/JobsTab.tsx
import React, { useState, useMemo } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Grid,
  Chip,
  TableSortLabel,
  Paper,
} from "@mui/material";
import { Job } from "../../types";

type SortField = "title" | "company" | "salary" | "applicants" | "postedDate";
type SortOrder = "asc" | "desc";

const MOCK_JOBS: Job[] = [
  {
    id: "1",
    title: "Senior React Developer",
    company: "Tech Corp",
    location: "San Francisco, CA",
    salary: "$120,000 - $160,000",
    status: "open",
    type: "full-time",
    postedDate: "2025-11-01",
    applicants: 24,
  },
  {
    id: "2",
    title: "UI/UX Designer",
    company: "Design Studio",
    location: "New York, NY",
    salary: "$90,000 - $130,000",
    status: "open",
    type: "full-time",
    postedDate: "2025-10-28",
    applicants: 18,
  },
  {
    id: "3",
    title: "Junior Python Developer",
    company: "StartUp Inc",
    location: "Remote",
    salary: "$60,000 - $85,000",
    status: "open",
    type: "full-time",
    postedDate: "2025-10-25",
    applicants: 42,
  },
  {
    id: "4",
    title: "DevOps Engineer",
    company: "Cloud Systems",
    location: "Austin, TX",
    salary: "$110,000 - $150,000",
    status: "closed",
    type: "full-time",
    postedDate: "2025-10-15",
    applicants: 35,
  },
  {
    id: "5",
    title: "Frontend Contractor",
    company: "Web Agency",
    location: "Remote",
    salary: "$50 - $75/hr",
    status: "pending",
    type: "contract",
    postedDate: "2025-11-03",
    applicants: 12,
  },
  {
    id: "6",
    title: "Product Manager",
    company: "Tech Corp",
    location: "San Francisco, CA",
    salary: "$130,000 - $180,000",
    status: "open",
    type: "full-time",
    postedDate: "2025-10-30",
    applicants: 28,
  },
  {
    id: "7",
    title: "Part-time QA Tester",
    company: "Quality First",
    location: "Boston, MA",
    salary: "$25 - $35/hr",
    status: "open",
    type: "part-time",
    postedDate: "2025-11-02",
    applicants: 15,
  },
  {
    id: "8",
    title: "Full Stack Developer",
    company: "FinTech Solutions",
    location: "Chicago, IL",
    salary: "$100,000 - $140,000",
    status: "open",
    type: "full-time",
    postedDate: "2025-10-22",
    applicants: 31,
  },
];

const getStatusColor = (status: Job["status"]) => {
  switch (status) {
    case "open":
      return "success";
    case "closed":
      return "error";
    case "pending":
      return "warning";
    default:
      return "default";
  }
};

const getStatusLabel = (status: Job["status"]) => {
  return status.charAt(0).toUpperCase() + status.slice(1);
};

export const JobsTab: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [typeFilter, setTypeFilter] = useState<string>("");
  const [sortField, setSortField] = useState<SortField>("postedDate");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  const filteredAndSortedJobs = useMemo(() => {
    let result = [...MOCK_JOBS];

    // Apply text search
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(job => job.title.toLowerCase().includes(term) || job.company.toLowerCase().includes(term) || job.location.toLowerCase().includes(term));
    }

    // Apply status filter
    if (statusFilter) {
      result = result.filter(job => job.status === statusFilter);
    }

    // Apply type filter
    if (typeFilter) {
      result = result.filter(job => job.type === typeFilter);
    }

    // Apply sorting
    result.sort((a, b) => {
      let aVal: string | number = "";
      let bVal: string | number = "";

      switch (sortField) {
        case "title":
          aVal = a.title;
          bVal = b.title;
          break;
        case "company":
          aVal = a.company;
          bVal = b.company;
          break;
        case "applicants":
          aVal = a.applicants;
          bVal = b.applicants;
          break;
        case "salary":
          aVal = a.salary;
          bVal = b.salary;
          break;
        case "postedDate":
          aVal = a.postedDate;
          bVal = b.postedDate;
          break;
      }

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortOrder === "asc" ? aVal - bVal : bVal - aVal;
      }

      const comparison = String(aVal).localeCompare(String(bVal));
      return sortOrder === "asc" ? comparison : -comparison;
    });

    return result;
  }, [searchTerm, statusFilter, typeFilter, sortField, sortOrder]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      {/* Filters Card */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Filter & Search
          </Typography>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6} md={3}>
              <TextField fullWidth size="small" label="Search jobs" placeholder="Title, company, location..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} variant="outlined" />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Status</InputLabel>
                <Select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} label="Status">
                  <MenuItem value="">All Status</MenuItem>
                  <MenuItem value="open">Open</MenuItem>
                  <MenuItem value="closed">Closed</MenuItem>
                  <MenuItem value="pending">Pending</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Job Type</InputLabel>
                <Select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} label="Job Type">
                  <MenuItem value="">All Types</MenuItem>
                  <MenuItem value="full-time">Full-time</MenuItem>
                  <MenuItem value="part-time">Part-time</MenuItem>
                  <MenuItem value="contract">Contract</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                Found: {filteredAndSortedJobs.length} job(s)
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Jobs Table */}
      <Card>
        <CardContent sx={{ p: 0 }}>
          <TableContainer component={Paper} sx={{ boxShadow: "none", border: "none" }}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "#f5f5f5" }}>
                  <TableCell>
                    <TableSortLabel active={sortField === "title"} direction={sortField === "title" ? sortOrder : "asc"} onClick={() => handleSort("title")}>
                      Job Title
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>
                    <TableSortLabel active={sortField === "company"} direction={sortField === "company" ? sortOrder : "asc"} onClick={() => handleSort("company")}>
                      Company
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>Location</TableCell>
                  <TableCell>
                    <TableSortLabel active={sortField === "salary"} direction={sortField === "salary" ? sortOrder : "asc"} onClick={() => handleSort("salary")}>
                      Salary
                    </TableSortLabel>
                  </TableCell>
                  <TableCell align="center">Type</TableCell>
                  <TableCell align="center">Status</TableCell>
                  <TableCell align="center">
                    <TableSortLabel active={sortField === "applicants"} direction={sortField === "applicants" ? sortOrder : "asc"} onClick={() => handleSort("applicants")}>
                      Applicants
                    </TableSortLabel>
                  </TableCell>
                  <TableCell align="center">
                    <TableSortLabel active={sortField === "postedDate"} direction={sortField === "postedDate" ? sortOrder : "asc"} onClick={() => handleSort("postedDate")}>
                      Posted
                    </TableSortLabel>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredAndSortedJobs.length > 0 ? (
                  filteredAndSortedJobs.map(job => (
                    <TableRow key={job.id} hover sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {job.title}
                        </Typography>
                      </TableCell>
                      <TableCell>{job.company}</TableCell>
                      <TableCell>{job.location}</TableCell>
                      <TableCell>{job.salary}</TableCell>
                      <TableCell align="center">
                        <Chip label={job.type === "full-time" ? "Full-time" : job.type === "part-time" ? "Part-time" : "Contract"} size="small" variant="outlined" />
                      </TableCell>
                      <TableCell align="center">
                        <Chip label={getStatusLabel(job.status)} size="small" color={getStatusColor(job.status)} />
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {job.applicants}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="body2" sx={{ color: "text.secondary" }}>
                          {new Date(job.postedDate).toLocaleDateString()}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
                      <Typography variant="body2" sx={{ color: "text.secondary" }}>
                        No jobs found matching your criteria
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
};

// src/components/tabs/SettingsTab.tsx
import React, { useState } from "react";
import { Card, CardContent, Typography, FormControlLabel, Switch, Box, Button, Alert } from "@mui/material";

export const SettingsTab: React.FC = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Application Settings
        </Typography>
        {saved && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Settings saved successfully!
          </Alert>
        )}
        <Box sx={{ mt: 3 }}>
          <FormControlLabel control={<Switch checked={notifications} onChange={e => setNotifications(e.target.checked)} />} label="Enable Notifications" />
          <Box sx={{ mt: 2 }}>
            <FormControlLabel control={<Switch checked={darkMode} onChange={e => setDarkMode(e.target.checked)} />} label="Dark Mode" />
          </Box>
          <Button variant="contained" onClick={handleSave} sx={{ mt: 3 }}>
            Save Settings
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

// src/App.tsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { Dashboard } from "./pages/Dashboard";

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;

// src/main.tsx (or index.tsx)
import React from "react";
import ReactDOM from "react-dom/client";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import App from "./App";
import "./index.css";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#dc004e",
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
