import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Tabs,
  Tab,
  Paper,
  Card,
  CardContent,
  Grid,
} from "@mui/material";
import { useAuth } from "../context/AuthContext";
import { OverviewTab } from "../components/tabs/OverviewTab";
import { AnalyticsTab } from "../components/tabs/AnalyticsTab";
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
        return <SettingsTab />;
      default:
        return <OverviewTab />;
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        bgcolor: "#f5f5f5",
      }}>
      <AppBar position="static">
        <Toolbar>
          <Typography
            variant="h6"
            sx={{ flexGrow: 1, fontWeight: 600 }}>
            Management Dashboard
          </Typography>
          <Typography sx={{ mr: 3, fontSize: "0.95rem" }}>
            Welcome, <strong>{user?.name}</strong>
          </Typography>
          <Button
            color="inherit"
            onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container
        maxWidth="lg"
        sx={{ py: 4, flex: 1 }}>
        <Paper sx={{ mb: 3 }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            indicatorColor="primary"
            textColor="primary">
            <Tab label="Overview" />
            <Tab label="Analytics" />
            <Tab label="Settings" />
          </Tabs>
        </Paper>

        <Box sx={{ pt: 2 }}>{renderTabContent()}</Box>
      </Container>
    </Box>
  );
};
