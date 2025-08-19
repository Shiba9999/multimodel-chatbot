import React, { useState } from "react";
import {
  Drawer,
  IconButton,
  TextField,
  Button,
  Typography,
  List,
  ListItem,
  ListItemText,
  Collapse,
  Divider
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import InfoOutlined from "@mui/icons-material/InfoOutlined";
import Add from "@mui/icons-material/Add";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import DescriptionOutlined from "@mui/icons-material/DescriptionOutlined";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";

const docs = [
  "PDF Documents",
  "Word Documents",
  "Excel Spreadsheets",
  "PowerPoint Presentations",
  "Images (JPG, PNG)",
  "Audio Files",
  "Video Files",
];

export default function Sidebar({ open, onToggle, isMobile }) {
  const [apiKey, setApiKey] = useState("");
  const [show, setShow] = useState(false);
  const [listOpen, setListOpen] = useState(true);

  const paperClass = () => {
    let c = "custom-sidebar";
    if (!open) c += " collapsed";
    if (isMobile && open) c += " mobile-open";
    return c;
  };

  return (
    <Drawer
      variant={isMobile ? "temporary" : "permanent"}
      open={isMobile ? open : true}
      onClose={isMobile ? onToggle : undefined}
      PaperProps={{ className: paperClass() }}
    >
      <div className="sidebar-content">
        <div className="sidebar-top">
          <Typography className="sidebar-title">{open ? "Navigation" : ""}</Typography>
          <IconButton onClick={onToggle} size="small" color="inherit" aria-label="toggle sidebar">
            <MenuIcon />
          </IconButton>
        </div>

        {open ? (
          <div className="sidebar-block">
            <div className="section-header">
              <div className="section-icon"><InfoOutlined fontSize="small" /></div>
              <div className="section-title">OpenAI API Configuration</div>
            </div>

            <div className="sidebar-field">
              <TextField
                label="API Key"
                type={show ? "text" : "password"}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                fullWidth
                size="small"
                variant="filled"
                InputProps={{
                  endAdornment: (
                    <IconButton
                      size="small"
                      onClick={() => setShow(!show)}
                      color="inherit"
                      aria-label="toggle api key visibility"
                    >
                      {show ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  ),
                }}
              />
            </div>
          </div>
        ) : (
          <div className="sidebar-icon-stack">
            <button className="sidebar-icon-btn active" aria-label="menu"><MenuIcon fontSize="small" /></button>
            <button className="sidebar-icon-btn" aria-label="info"><InfoOutlined fontSize="small" /></button>
          </div>
        )}

        {open ? (
          <div className="sidebar-block">
            <div className="section-header">
              <div className="section-icon"><DescriptionOutlined fontSize="small" /></div>
              <div className="section-title">Chat Session Management</div>
            </div>
            <Button className="custom-btn-gradient" startIcon={<Add />}>
              New Chat
            </Button>
          </div>
        ) : (
          <div className="sidebar-icon-stack">
            <button className="sidebar-icon-btn" aria-label="new chat"><Add fontSize="small" /></button>
          </div>
        )}

        {open ? (
          <div className="sidebar-block">
            <div className="section-header">
              <div className="section-icon"><InfoOutlined fontSize="small" /></div>
              <div className="section-title">Document Types</div>
            </div>

            <div
              className="list-toggle-row"
              onClick={() => setListOpen(!listOpen)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setListOpen(!listOpen)}
              aria-label="toggle document list"
            >
              <Typography className="list-toggle-text">{listOpen ? "Hide list" : "Show list"}</Typography>
              {listOpen ? <ExpandLess /> : <ExpandMore />}
            </div>

            <Collapse in={listOpen}>
              <List dense className="sidebar-list">
                {docs.map((d) => (
                  <ListItem key={d} button>
                    <ListItemText primary={d} primaryTypographyProps={{ fontSize: 13 }} />
                  </ListItem>
                ))}
              </List>
            </Collapse>
          </div>
        ) : (
          <div className="sidebar-icon-stack">
            <button className="sidebar-icon-btn" aria-label="docs"><DescriptionOutlined fontSize="small" /></button>
          </div>
        )}

        <Divider className="sidebar-divider" />
      </div>
    </Drawer>
  );
}
