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
  Tabs,
  Tab,
  Button,
  Alert,
} from "@mui/material";
import { type Job } from "../../types";

type SortField = "title" | "company" | "salary" | "applicants" | "postedDate";
type SortOrder = "asc" | "desc";

type JobFormData = Pick<Job, "title" | "company" | "location" | "salary" | "status" | "type">;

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
  const [jobs, setJobs] = useState<Job[]>(MOCK_JOBS);
  const [tabValue, setTabValue] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [typeFilter, setTypeFilter] = useState<string>("");
  const [sortField, setSortField] = useState<SortField>("postedDate");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [successMessage, setSuccessMessage] = useState("");
  const initialFormData: JobFormData = {
    title: "",
    company: "",
    location: "",
    salary: "",
    status: "open",
    type: "full-time",
  };
  const [formData, setFormData] = useState(initialFormData);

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

  const handleAddJob = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.company || !formData.location || !formData.salary) {
      alert("Please fill in all fields");
      return;
    }

    const newJob: Job = {
      id: String(jobs.length + 1),
      ...formData,
      postedDate: new Date().toISOString().split("T")[0],
      applicants: 0,
    };

    setJobs([newJob, ...jobs]);
    setFormData({
      title: "",
      company: "",
      location: "",
      salary: "",
      status: "open",
      type: "full-time",
    });
    setSuccessMessage("Job added successfully!");
    setTimeout(() => setSuccessMessage(""), 3000);
    setTabValue(0);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      {/* Tabs */}
      <Card>
        <Tabs value={tabValue} onChange={(_, value) => setTabValue(value)}>
          <Tab label="Jobs List" />
          <Tab label="Add New Job" />
        </Tabs>
      </Card>

      {/* Jobs List Tab */}
      {tabValue === 0 && (
        <>
          {successMessage && <Alert severity="success">{successMessage}</Alert>}
          {/* Filters Card */}
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Filter & Search
              </Typography>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                  <TextField fullWidth size="small" label="Search jobs" placeholder="Title, company, location..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} variant="outlined" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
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
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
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
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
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
        </>
      )}

      {/* Add New Job Tab */}
      {tabValue === 1 && (
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Add New Job
            </Typography>
            <Box component="form" onSubmit={handleAddJob} sx={{ mt: 3 }}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth label="Job Title" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth label="Company" value={formData.company} onChange={e => setFormData({ ...formData, company: e.target.value })} required />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth label="Location" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} required />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth label="Salary" value={formData.salary} onChange={e => setFormData({ ...formData, salary: e.target.value })} placeholder="e.g., $100,000 - $150,000" required />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <FormControl fullWidth>
                    <InputLabel>Job Type</InputLabel>
                    <Select value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value as Job["type"] })} label="Job Type">
                      <MenuItem value="full-time">Full-time</MenuItem>
                      <MenuItem value="part-time">Part-time</MenuItem>
                      <MenuItem value="contract">Contract</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <FormControl fullWidth>
                    <InputLabel>Status</InputLabel>
                    <Select value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value as Job["status"] })} label="Status">
                      <MenuItem value="open">Open</MenuItem>
                      <MenuItem value="closed">Closed</MenuItem>
                      <MenuItem value="pending">Pending</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <Box sx={{ display: "flex", gap: 2 }}>
                    <Button variant="contained" type="submit">
                      Add Job
                    </Button>
                    <Button
                      variant="outlined"
                      onClick={() => {
                        setFormData({
                          title: "",
                          company: "",
                          location: "",
                          salary: "",
                          status: "open",
                          type: "full-time",
                        });
                      }}>
                      Clear
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};
