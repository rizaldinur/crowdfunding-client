import { IconButton, Link, styled, Toolbar, Typography } from "@mui/material";
import { AppBar as MuiAppBar } from "@mui/material";
import { drawerWidth } from "../../routes/layouts/AdminDashboardLayout";
import { Menu } from "@mui/icons-material";

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
  transition: theme.transitions.create(["margin", "width"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  borderBottom: "1px solid",
  borderColor: theme.palette.divider,
  variants: [
    {
      props: ({ open }) => open,
      style: {
        width: `calc(100% - ${drawerWidth}px)`,
        marginLeft: `${drawerWidth}px`,
        transition: theme.transitions.create(["margin", "width"], {
          easing: theme.transitions.easing.easeOut,
          duration: theme.transitions.duration.enteringScreen,
        }),
      },
    },
  ],
}));

function AdminAppBar({ open, onClick }) {
  return (
    <AppBar
      position="fixed"
      open={open}
      elevation={0}
      sx={{ bgcolor: "background.default" }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          onClick={() => onClick()}
          edge="start"
          sx={[
            {
              mr: 2,
            },
            open && { display: "none" },
          ]}
        >
          <Menu />
        </IconButton>
        <Link variant="h6" underline="none" href="#" noWrap>
          RUANG MODAL
        </Link>
      </Toolbar>
    </AppBar>
  );
}

export default AdminAppBar;
