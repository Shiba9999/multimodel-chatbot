import React, { useState } from "react";
import {
  Drawer,
  IconButton,
  TextField,
  Button,
  Typography,
  FormControl,
  InputAdornment,
  OutlinedInput,
  InputLabel,
  MenuItem,
  Select,
  Box,
  Stack,
  Divider,
  List,
  ListItem,
  ListItemText,
  Collapse,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import InfoOutlined from "@mui/icons-material/InfoOutlined";
import Add from "@mui/icons-material/Add";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import DescriptionOutlined from "@mui/icons-material/DescriptionOutlined";
import UploadOutlined from "@mui/icons-material/UploadFileOutlined";
import HistoryOutlined from "@mui/icons-material/HistoryOutlined";
import CloudDoneOutlined from "@mui/icons-material/CloudDoneOutlined";
import AutoAwesomeOutlined from "@mui/icons-material/AutoAwesomeOutlined";

const docs = [
  "PDFs",
  "Word Docs",
  "Excel Sheets",
  "PowerPoint",
  "Images (JPG, PNG)",
  "Audio",
  "Video",
];

const recentConversations = [
  { id: "r1", title: "Quarterly summary draft" },
  { id: "r2", title: "Compare two product screenshots" },
  { id: "r3", title: "Extract table from pricing PDF" }
];

export default function Sidebar({ open, onToggle, isMobile }) {
  const [apiKey, setApiKey] = useState("");
  const [showApi, setShowApi] = useState(false);
  const [model, setModel] = useState("gpt-4o-mini");
  const [selectedFileName, setSelectedFileName] = useState("");
  const [listOpen, setListOpen] = useState(true);
  const [recentOpen, setRecentOpen] = useState(true);

  const paperClass = () => {
    let c = "custom-sidebar";
    if (!open) c += " collapsed";
    if (isMobile && open) c += " mobile-open";
    return c;
  };

  // Helper for filename truncation
  const getCleanFileName = (name) =>
    name.length > 30 ? `${name.slice(0, 16)}...${name.slice(-10)}` : name;

  return (
    <Drawer
      variant={isMobile ? "temporary" : "permanent"}
      open={isMobile ? open : true}
      onClose={isMobile ? onToggle : undefined}
      PaperProps={{ className: paperClass() }}
    >
      <Box className="sidebar-content" p={0.5}>
        <Box className="sidebar-top" display="flex" alignItems="center" justifyContent="space-between" px={2} pt={1} pb={open ? 1 : 0}>
          <Typography className="sidebar-title" fontWeight={700} fontSize={open ? 18 : 0} sx={{ opacity: open ? 1 : 0, minWidth: open ? 100 : 0 }}>Workspace</Typography>
          <IconButton onClick={onToggle} size="small" color="inherit" aria-label="toggle sidebar">
            <MenuIcon />
          </IconButton>
        </Box>

        {/* Compact icon stack */}
        {!open && (
          <Box className="sidebar-icon-stack" display="flex" flexDirection="column" alignItems="center" my={1} gap={1}>
            <IconButton size="small"><MenuIcon fontSize="small" /></IconButton>
            <IconButton size="small"><InfoOutlined fontSize="small" /></IconButton>
            <IconButton size="small"><Add fontSize="small" /></IconButton>
            <IconButton size="small"><HistoryOutlined fontSize="small" /></IconButton>
          </Box>
        )}

        {/* Connect API */}
        {open && (
          <Box className="sidebar-block" px={2} pt={2} pb={2}>
            <Stack direction="row" alignItems="center" spacing={1} mb={1}>
              <InfoOutlined fontSize="small" color="primary" />
              <Typography fontWeight={600}>Connect API</Typography>
            </Stack>
            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <span className={`dot ${apiKey ? "ok" : ""}`} />
              <Typography variant="caption" color={apiKey ? "primary" : "text.secondary"}>
                {apiKey ? "API key connected" : "No API key connected"}
              </Typography>
            </Box>
            <Stack spacing={2}>
              {/* API Key Input */}
              <FormControl variant="outlined" size="small" fullWidth>
                <InputLabel htmlFor="api-key">OpenAI API Key</InputLabel>
                <OutlinedInput
                  id="api-key"
                  type={showApi ? "text" : "password"}
                  value={apiKey}
                  onChange={e => setApiKey(e.target.value)}
                  label="OpenAI API Key"
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        aria-label="toggle API key visibility"
                        onClick={() => setShowApi((show) => !show)}
                        edge="end"
                      >
                        {showApi ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  }
                  autoComplete="off"
                />
              </FormControl>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                sx={{ textTransform: "none", fontWeight: 500 }}
                disableElevation
                onClick={() => {
                  if (!apiKey) {
                    alert("Please enter an API Key before validating.");
                  } else {
                    alert("Validating API Key: " + apiKey);
                  }
                }}
              >
                Validate
              </Button>
              {/* Model Selector */}
              <FormControl size="small" fullWidth>
                <InputLabel id="model-label">Model</InputLabel>
                <Select
                  labelId="model-label"
                  id="model-select"
                  value={model}
                  label="Model"
                  onChange={e => setModel(e.target.value)}
                >
                  <MenuItem value="gpt-4o-mini">GPT‑4o Mini</MenuItem>
                  <MenuItem value="gpt-4o">GPT‑4o</MenuItem>
                  <MenuItem value="gpt-4.1">GPT‑4.1</MenuItem>
                </Select>
              </FormControl>
              {/* Validate Button */}
              
            </Stack>
          </Box>
        )}


        {/* Upload File Block */}
        {open && (
          <Box className="sidebar-block" px={2} pt={1} pb={1}>
            <Stack direction="row" alignItems="center" spacing={1} mb={1}>
              <UploadOutlined fontSize="small" color="success" />
              <Typography fontWeight={600}>Upload File</Typography>
            </Stack>
            <Button
              fullWidth
              variant="outlined"
              color="success"
              startIcon={<UploadOutlined />}
              component="label"
              sx={{
                textTransform: "none",
                fontWeight: 500,
                borderRadius: 2,
                minHeight: 42
              }}
            >
              Upload File
              <input
                type="file"
                hidden
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) setSelectedFileName(file.name);
                }}
              />
            </Button>
            {selectedFileName && (
              <Typography
                variant="body2"
                noWrap
                my={1}
                sx={{ wordBreak: "break-all" }}
                title={selectedFileName}
                color="text.secondary"
              >
                {getCleanFileName(selectedFileName)}
              </Typography>
            )}
          </Box>
        )}

        {/* Conversations Section */}
        {open && (
          <Box className="sidebar-block" px={2} pt={1} pb={1}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <DescriptionOutlined fontSize="small" color="info" />
              <Typography fontWeight={600}>Conversations</Typography>
            </Stack>
            <Typography variant="caption" color="text.secondary" mt={0.5}>
              Start fresh or continue where you left off.
            </Typography>
            <Stack direction="row" spacing={1} my={1}>
              <Button variant="contained" color="primary" size="small" startIcon={<Add />} sx={{ fontWeight: 500, textTransform: "none" }}>
                New Conversation
              </Button>
              <Button variant="outlined" color="primary" size="small" startIcon={<HistoryOutlined />} sx={{ fontWeight: 500, textTransform: "none" }}>
                View History
              </Button>
            </Stack>
            <Box
              className="list-toggle-row"
              onClick={() => setRecentOpen(!recentOpen)}
              role="button"
              tabIndex={0}
              sx={{ cursor: "pointer", display: "flex", alignItems: "center", mb: 0.5 }}
              aria-label="toggle recent"
              onKeyDown={e => e.key === "Enter" && setRecentOpen(!recentOpen)}
            >
              <Typography variant="body2" color="primary">
                {recentOpen ? "Hide" : "Show"} recent
              </Typography>
              {recentOpen ? <ExpandLess /> : <ExpandMore />}
            </Box>
            <Collapse in={recentOpen}>
              <List dense sx={{ pl: 0 }}>
                {recentConversations.map((c) => (
                  <ListItem key={c.id} button>
                    <ListItemText primary={c.title} primaryTypographyProps={{ fontSize: 13 }} />
                  </ListItem>
                ))}
              </List>
            </Collapse>
          </Box>
        )}

        {/* Files & Content */}
        {open && (
          <Box className="sidebar-block" px={2} pt={1} pb={1}>
            <Stack direction="row" alignItems="center" spacing={1} mb={1}>
              <CloudDoneOutlined fontSize="small" color="secondary" />
              <Typography fontWeight={600}>Content & Files</Typography>
            </Stack>
            <Box
              className="list-toggle-row"
              onClick={() => setListOpen(!listOpen)}
              role="button"
              tabIndex={0}
              sx={{ cursor: "pointer", display: "flex", alignItems: "center" }}
              aria-label="toggle document list"
              onKeyDown={e => e.key === "Enter" && setListOpen(!listOpen)}
            >
              <Typography variant="body2" color="primary">
                {listOpen ? "Hide" : "Show"} supported formats
              </Typography>
              {listOpen ? <ExpandLess /> : <ExpandMore />}
            </Box>
            <Collapse in={listOpen}>
              <List dense>
                {docs.map((d) => (
                  <ListItem key={d} button>
                    <ListItemText primary={d} primaryTypographyProps={{ fontSize: 13 }} />
                  </ListItem>
                ))}
              </List>
            </Collapse>
          </Box>
        )}

        {/* Quick Actions */}
        {open && (
          <Box className="sidebar-block" px={2} pt={1} pb={1}>
            <Stack direction="row" alignItems="center" spacing={1} mb={1}>
              <AutoAwesomeOutlined fontSize="small" color="warning" />
              <Typography fontWeight={600}>Quick start</Typography>
            </Stack>
            <ul className="tips-list" style={{ margin: 0, paddingLeft: 16 }}>
              <li>Summarize a long PDF into an executive brief</li>
              <li>Compare two screenshots and list key differences</li>
              <li>Extract tables from a document into CSV</li>
            </ul>
          </Box>
        )}

        <Divider className="sidebar-divider" sx={{ mt: 1 }} />
      </Box>
    </Drawer>
  );
}
