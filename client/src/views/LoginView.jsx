import React, { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Alert,
  CircularProgress,
  Fade
} from '@mui/material';
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  KeyRound,
  Puzzle,
  ShieldCheck,
  Layers,
  ArrowRight
} from 'lucide-react';
import { login } from '../services/api';
import licensingPluginHero from '../assets/licensing-plugin-hero.jpg';

export default function LoginView({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!email.trim() || !password) {
      setError('Please enter both email address and password.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await login(email.trim(), password);
      if (res.success && res.token) {
        onLoginSuccess(res.user);
      } else {
        setError(res.error || 'Authentication failed. Please verify credentials.');
      }
    } catch (err) {
      const msg = err.response?.data?.error || err.message || 'Unable to connect to authorization service.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        backgroundColor: '#f8fafc',
        overflow: 'hidden'
      }}
    >
      {/* ========================================================= */}
      {/* SECTION 1: AUTH FORM (Left Side)                         */}
      {/* ========================================================= */}
      <Box
        sx={{
          width: { xs: '100%', md: '50%', lg: '44%' },
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          p: { xs: 3, sm: 6, md: 6, lg: 8 },
          backgroundColor: '#ffffff',
          borderRight: { md: '1px solid #e2e8f0' },
          overflowY: 'auto'
        }}
      >
        <Box sx={{ maxWidth: 440, width: '100%' }}>
          {/* Brand Logo & Name */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(37, 99, 235, 0.3)',
                color: '#ffffff'
              }}
            >
              <KeyRound size={22} />
            </Box>
            <Box>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  color: '#0f172a',
                  lineHeight: 1.2,
                  letterSpacing: '-0.02em',
                  fontSize: '1.15rem'
                }}
              >
                QLM Portal
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: '#64748b',
                  fontSize: '0.75rem',
                  fontWeight: 600
                }}
              >
                License Management Dashboard
              </Typography>
            </Box>
          </Box>

          {/* Header Title */}
          <Box sx={{ mb: 3.5 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: '#0f172a',
                letterSpacing: '-0.03em',
                fontSize: { xs: '1.65rem', sm: '1.9rem' },
                mb: 1
              }}
            >
              Welcome back
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.5 }}
            >
              Sign in with your administrative account to access license telemetry and controls.
            </Typography>
          </Box>

          {/* Error Message */}
          {error && (
            <Fade in={Boolean(error)}>
              <Alert
                severity="error"
                sx={{
                  mb: 3,
                  backgroundColor: '#fef2f2',
                  color: '#991b1b',
                  border: '1px solid #fecaca',
                  borderRadius: 2,
                  fontSize: '0.875rem'
                }}
              >
                {error}
              </Alert>
            </Fade>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {/* Email Field */}
              <Box>
                <Typography
                  component="label"
                  htmlFor="login-email"
                  sx={{
                    display: 'block',
                    fontSize: '0.825rem',
                    fontWeight: 700,
                    color: '#334155',
                    mb: 0.8
                  }}
                >
                  Email Address
                </Typography>
                <TextField
                  id="login-email"
                  type="email"
                  fullWidth
                  placeholder="admin@ncircletech.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  autoComplete="email"
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <Mail size={18} color="#94a3b8" />
                        </InputAdornment>
                      )
                    }
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#f8fafc',
                      borderRadius: 2,
                      color: '#0f172a',
                      fontSize: '0.925rem',
                      '& fieldset': { borderColor: '#e2e8f0' },
                      '&:hover fieldset': { borderColor: '#94a3b8' },
                      '&.Mui-focused': {
                        backgroundColor: '#ffffff',
                        '& fieldset': {
                          borderColor: '#2563eb',
                          borderWidth: '2px'
                        }
                      }
                    }
                  }}
                />
              </Box>

              {/* Password Field with Hide / Unhide Toggle */}
              <Box>
                <Typography
                  component="label"
                  htmlFor="login-password"
                  sx={{
                    display: 'block',
                    fontSize: '0.825rem',
                    fontWeight: 700,
                    color: '#334155',
                    mb: 0.8
                  }}
                >
                  Password
                </Typography>
                <TextField
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  fullWidth
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  autoComplete="current-password"
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock size={18} color="#94a3b8" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            type="button"
                            onClick={() => setShowPassword(prev => !prev)}
                            edge="end"
                            size="small"
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            sx={{
                              color: showPassword ? '#2563eb' : '#64748b',
                              backgroundColor: showPassword ? 'rgba(37, 99, 235, 0.08)' : 'transparent',
                              borderRadius: '6px',
                              p: 0.6,
                              mr: 0.5,
                              '&:hover': {
                                color: '#0f172a',
                                backgroundColor: 'rgba(0, 0, 0, 0.06)'
                              }
                            }}
                          >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </IconButton>
                        </InputAdornment>
                      )
                    }
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#f8fafc',
                      borderRadius: 2,
                      color: '#0f172a',
                      fontSize: '0.925rem',
                      '& fieldset': { borderColor: '#e2e8f0' },
                      '&:hover fieldset': { borderColor: '#94a3b8' },
                      '&.Mui-focused': {
                        backgroundColor: '#ffffff',
                        '& fieldset': {
                          borderColor: '#2563eb',
                          borderWidth: '2px'
                        }
                      }
                    }
                  }}
                />
              </Box>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="contained"
                fullWidth
                disabled={loading}
                sx={{
                  mt: 1,
                  py: 1.4,
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  textTransform: 'none',
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                  boxShadow: '0 4px 14px rgba(37, 99, 235, 0.3)',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%)',
                    boxShadow: '0 6px 20px rgba(37, 99, 235, 0.45)',
                    transform: 'translateY(-1px)'
                  }
                }}
              >
                {loading ? (
                  <CircularProgress size={22} sx={{ color: '#ffffff' }} />
                ) : (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <span>Sign In to Dashboard</span>
                    <ArrowRight size={18} />
                  </Box>
                )}
              </Button>
            </Box>
          </form>
        </Box>
      </Box>

      {/* ========================================================= */}
      {/* SECTION 2: VISUAL SHOWCASE (Right Side)                   */}
      {/* ========================================================= */}
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          flex: 1,
          minHeight: '100vh',
          background:
            'linear-gradient(155deg, #09132e 0%, #142c6e 48%, #0c4a6e 100%)',
          position: 'relative',
          overflow: 'hidden',
          px: { md: 5, lg: 8 },
          py: { md: 4, lg: 6 },
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          color: '#ffffff'
        }}
      >
        {/* Subtle fine dot pattern */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(rgba(186, 230, 253, 0.12) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
            maskImage: 'radial-gradient(ellipse 80% 80% at 50% 45%, #000 25%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 45%, #000 25%, transparent 100%)',
            pointerEvents: 'none'
          }}
        />

        {/* Ambient lighting accents */}
        <Box
          sx={{
            position: 'absolute',
            top: '-8%',
            right: '-6%',
            width: '460px',
            height: '460px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, transparent 70%)',
            filter: 'blur(70px)',
            pointerEvents: 'none'
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: '-10%',
            left: '-6%',
            width: '420px',
            height: '420px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(251, 191, 36, 0.11) 0%, transparent 70%)',
            filter: 'blur(75px)',
            pointerEvents: 'none'
          }}
        />

        {/* Centered Gallery Showcase */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            maxWidth: 560,
            width: '100%',
            textAlign: 'center'
          }}
        >
          {/* Unobstructed Hero 3D Artwork Frame */}
          <Box
            sx={{
              position: 'relative',
              mb: 4,
              borderRadius: '24px',
              p: '1.5px',
              background:
                'linear-gradient(135deg, rgba(125, 211, 252, 0.38) 0%, rgba(255, 255, 255, 0.08) 50%, rgba(251, 191, 36, 0.28) 100%)',
              boxShadow: '0 32px 64px -20px rgba(2, 6, 23, 0.78)',
              '@keyframes gentleFloatArt': {
                '0%, 100%': { transform: 'translateY(0px)' },
                '50%': { transform: 'translateY(-6px)' }
              },
              animation: 'gentleFloatArt 7s ease-in-out infinite'
            }}
          >
            <Box
              sx={{
                borderRadius: '22.5px',
                overflow: 'hidden',
                backgroundColor: '#050b1f'
              }}
            >
              <Box
                component="img"
                src={licensingPluginHero}
                alt="Modular licensing plugin engine illustration"
                sx={{
                  display: 'block',
                  width: '100%',
                  height: { md: 260, lg: 310 },
                  objectFit: 'cover',
                  objectPosition: 'center'
                }}
              />
            </Box>
          </Box>

          {/* Subtle Eyebrow Pill */}
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.9,
              px: 1.6,
              py: 0.55,
              mb: 2,
              borderRadius: '999px',
              backgroundColor: 'rgba(15, 23, 42, 0.55)',
              border: '1px solid rgba(148, 163, 184, 0.24)',
              backdropFilter: 'blur(12px)'
            }}
          >
            <Puzzle size={13} color="#7dd3fc" />
            <Typography
              sx={{
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                color: '#e0f2fe'
              }}
            >
              QLM PLUGIN LICENSING
            </Typography>
          </Box>

          {/* Editorial Headline */}
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              fontSize: { md: '2.05rem', lg: '2.45rem' },
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
              mb: 1.5,
              color: '#f8fafc'
            }}
          >
            Modular Licensing.
            <Box
              component="span"
              sx={{
                display: 'block',
                mt: 0.25,
                background: 'linear-gradient(95deg, #f8fafc 0%, #7dd3fc 50%, #fde68a 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              Effortlessly Controlled.
            </Box>
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontSize: '0.94rem',
              lineHeight: 1.6,
              color: 'rgba(226, 232, 240, 0.82)',
              maxWidth: 460,
              mx: 'auto',
              mb: 3.5
            }}
          >
            Seamless activation keys, entitlement governance, and real-time lifecycle management across your software plugins.
          </Typography>

          {/* Clean Minimal Pill Chips */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: 1.2
            }}
          >
            {[
              { icon: KeyRound, label: 'Instant Activation Keys', color: '#7dd3fc' },
              { icon: Layers, label: 'Subscription & Perpetual', color: '#fde68a' },
              { icon: ShieldCheck, label: 'Enterprise Security', color: '#6ee7b7' }
            ].map((chip) => {
              const ChipIcon = chip.icon;
              return (
                <Box
                  key={chip.label}
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.8,
                    px: 1.5,
                    py: 0.75,
                    borderRadius: '999px',
                    backgroundColor: 'rgba(15, 23, 42, 0.48)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    boxShadow: '0 8px 20px -10px rgba(2, 6, 23, 0.6)'
                  }}
                >
                  <ChipIcon size={14} color={chip.color} />
                  <Typography sx={{ fontSize: '0.76rem', fontWeight: 600, color: '#f1f5f9' }}>
                    {chip.label}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
