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
