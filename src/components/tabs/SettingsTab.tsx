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
