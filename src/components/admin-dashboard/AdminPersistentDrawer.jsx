import { ChevronLeft, ChevronRight, FolderShared } from "@mui/icons-material";
import {
  alpha,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  styled,
  Typography,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import { drawerWidth } from "../../routes/layouts/AdminDashboardLayout";

const drawerItems = [
  { path: "projects", name: "Proyek", icon: <FolderShared /> },
];

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
  justifyContent: "flex-end",
}));

const StyledListItemButton = styled(ListItemButton)(({ theme }) => ({
  "&.Mui-selected": {
    background: alpha(theme.palette.secondary.dark, 0.3),
    "&:hover": {
      background: alpha(theme.palette.common.white, 0.08),
    },
  },
}));

function AdminPersistentDrawer({ open, onClose }) {
  const theme = useTheme();
  const [selected, setSelected] = useState("");

  return (
    <Drawer
      variant="persistent"
      anchor="left"
      open={open}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
      }}
      slotProps={{
        paper: {
          sx: {
            width: drawerWidth,
            boxSizing: "border-box",
            bgcolor: "secondary.main",
            color: "secondary.contrast",
          },
        },
      }}
    >
      <DrawerHeader>
        <Typography variant="h6" sx={{ mr: "auto" }}>
          Admin Dashboard
        </Typography>
        <IconButton onClick={() => onClose()}>
          {theme.direction === "ltr" ? <ChevronLeft /> : <ChevronRight />}
        </IconButton>
      </DrawerHeader>
      <Divider />
      <List>
        {drawerItems.map((item) => (
          <ListItem key={item.name} disablePadding>
            <StyledListItemButton
              selected={item.path === selected}
              onClick={() => setSelected(item.path)}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.name} />
            </StyledListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
}

export { DrawerHeader };
export default AdminPersistentDrawer;
