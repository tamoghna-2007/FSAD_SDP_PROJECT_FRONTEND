import {
  AppBar,
  Avatar,
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
  Button,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { ROUTES } from '../../constants/routes'
import { useAuth } from '../../contexts/AuthContext'

const drawerWidth = 250

const linkStyle = {
  color: 'inherit',
  textDecoration: 'none',
}

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { auth, logout, isAdmin } = useAuth()
  const location = useLocation()
  const moduleNav = isAdmin
    ? [
        { label: 'Dashboard', path: ROUTES.dashboard },
        { label: 'Users', path: ROUTES.users },
        { label: 'Groups', path: ROUTES.groups },
        { label: 'Projects', path: ROUTES.projects },
        { label: 'Tasks', path: ROUTES.tasks },
        { label: 'Submissions', path: ROUTES.submissions },
      ]
    : [
        { label: 'Dashboard', path: ROUTES.dashboard },
        { label: 'Projects', path: ROUTES.projects },
        { label: 'Tasks', path: ROUTES.tasks },
        { label: 'Submissions', path: ROUTES.submissions },
      ]

  const drawer = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2, color: 'primary.main', fontWeight: 700 }}>
        FSAD Control Room
      </Typography>
      <List>
        {moduleNav.map((item) => (
          <NavLink key={item.path} to={item.path} style={linkStyle}>
            <ListItemButton selected={location.pathname === item.path} sx={{ borderRadius: 2, mb: 0.5 }}>
              <ListItemText primary={item.label} />
            </ListItemButton>
          </NavLink>
        ))}
      </List>
    </Box>
  )

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          background: 'linear-gradient(90deg, #115e59 0%, #0f766e 60%, #0d9488 100%)',
        }}
      >
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={() => setMobileOpen(true)} sx={{ mr: 2, display: { sm: 'none' } }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Student Development Portal
          </Typography>
          <Avatar sx={{ bgcolor: 'secondary.main', mr: 1 }}>{auth?.name?.[0] || 'U'}</Avatar>
          <Typography sx={{ mr: 2, display: { xs: 'none', md: 'block' } }}>
            {auth?.name || 'User'} ({auth?.role || 'USER'})
          </Typography>
          <Button
            color="inherit"
            onClick={logout}
            component={NavLink}
            to={ROUTES.login}
            sx={{ border: '1px solid rgba(255,255,255,0.35)' }}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, md: 3 },
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          mt: 8,
        }}
      >
        <Outlet />
      </Box>
    </Box>
  )
}
