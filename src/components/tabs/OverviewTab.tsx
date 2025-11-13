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
