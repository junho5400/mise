import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled, { css } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const NavbarContainer = styled.header`
  position: ${props => props.$transparent ? 'absolute' : 'sticky'};
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 0 40px;
  height: 64px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: ${props => props.$transparent ? 'transparent' : '#ffffff'};
  border-bottom: ${props => props.$transparent ? 'none' : '1px solid #e5e7eb'};

  @media (max-width: 768px) {
    padding: 0 20px;
  }
`;

const Logo = styled(Link)`
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 32px;
  color: ${props => props.$light ? '#ffffff' : '#1a1a2e'};
  font-weight: 700;
  text-decoration: none;
  letter-spacing: -0.01em;

  &:hover { opacity: 0.8; }
`;

const NavRight = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`;

const NavLink = styled(Link)`
  color: ${props => props.$light ? 'rgba(255,255,255,0.7)' : '#6b7280'};
  text-decoration: none;
  font-size: 15px;
  font-weight: 500;
  transition: color 0.2s;

  &:hover, &.active {
    color: ${props => props.$light ? '#ffffff' : '#1a1a2e'};
  }
`;

const SignInLink = styled(Link)`
  color: ${props => props.$light ? 'rgba(255,255,255,0.7)' : '#6b7280'};
  text-decoration: none;
  font-size: 15px;
  font-weight: 500;
  transition: color 0.2s;

  &:hover { color: ${props => props.$light ? '#ffffff' : '#1a1a2e'}; }
`;

const SignUpLink = styled(Link)`
  color: ${props => props.$light ? 'rgba(255,255,255,0.7)' : '#6b7280'};
  text-decoration: none;
  font-size: 15px;
  font-weight: 500;
  transition: color 0.2s;

  &:hover { color: ${props => props.$light ? '#ffffff' : '#1a1a2e'}; }
`;

const UserMenu = styled.div`
  position: relative;
`;

const UserButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  font-size: 14px;
  font-weight: 500;
  color: ${props => props.$light ? '#ffffff' : '#1a1a2e'};
  font-family: 'DM Sans', sans-serif;
`;

const UserAvatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 6px;
  background: ${props => props.$light ? 'rgba(255,255,255,0.2)' : '#1a1a2e'};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 12px;
  font-family: 'DM Sans', sans-serif;
  letter-spacing: 0.02em;
`;

const DropdownMenu = styled(motion.div)`
  position: absolute;
  top: calc(100% + 12px);
  right: 0;
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.04);
  min-width: 200px;
  overflow: hidden;
  z-index: 10;
`;

const DropdownLabel = styled.div`
  padding: 12px 16px 8px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #9ca3af;
  font-family: 'DM Sans', sans-serif;
`;

const DropdownItem = styled(Link)`
  display: block;
  padding: 10px 16px;
  color: #374151;
  text-decoration: none;
  font-size: 14px;
  font-family: 'DM Sans', sans-serif;
  transition: background 0.15s;

  &:hover { background: #f9fafb; }
`;

const DropdownDivider = styled.div`
  height: 1px;
  background: #e5e7eb;
  margin: 4px 0;
`;

const DropdownButton = styled.button`
  display: block;
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  padding: 10px 16px;
  color: #c45d3e;
  cursor: pointer;
  font-size: 14px;
  font-family: 'DM Sans', sans-serif;
  transition: background 0.15s;

  &:hover { background: #f9fafb; }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  color: ${props => props.$light ? '#ffffff' : '#1a1a2e'};
  padding: 4px;

  @media (max-width: 768px) {
    display: block;
  }
`;

const DesktopOnly = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;

  @media (max-width: 768px) {
    display: none;
  }
`;

const MobileMenu = styled(motion.div)`
  display: none;
  position: fixed;
  top: 64px;
  left: 0;
  right: 0;
  bottom: 0;
  background: #ffffff;
  z-index: 99;
  padding: 24px;
  flex-direction: column;
  gap: 0;

  @media (max-width: 768px) {
    display: flex;
  }
`;

const MobileNavLink = styled(Link)`
  color: #1a1a2e;
  text-decoration: none;
  font-size: 16px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  padding: 16px 0;
  border-bottom: 1px solid #f3f4f6;
  display: block;
`;

const dropdownVariants = {
  hidden: { opacity: 0, y: -4 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.15 } },
};

const EnhancedNavigation = ({ isAuthenticated, user, onLogout }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isLanding = location.pathname === '/';
  const isLight = isLanding;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownOpen && !event.target.closest('.user-menu')) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [dropdownOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const getUserInitials = () => {
    if (!user || !user.name) return 'U';
    const parts = user.name.split(' ');
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <NavbarContainer $transparent={isLight}>
      <Logo to="/" $light={isLight}>mise</Logo>

      <NavRight>
        <DesktopOnly>
          {isAuthenticated && (
            <NavLink to="/chat" $light={isLight} className={location.pathname === '/chat' ? 'active' : ''}>
              Chat
            </NavLink>
          )}

          {isAuthenticated ? (
            <UserMenu className="user-menu">
              <UserButton $light={isLight} onClick={() => setDropdownOpen(!dropdownOpen)}>
                <UserAvatar $light={isLight}>{getUserInitials()}</UserAvatar>
              </UserButton>

              <AnimatePresence>
                {dropdownOpen && (
                  <DropdownMenu initial="hidden" animate="visible" exit="hidden" variants={dropdownVariants}>
                    <DropdownLabel>Account</DropdownLabel>
                    <DropdownItem to="/recipes">Saved Recipes</DropdownItem>
                    <DropdownItem to="/preferences">Preferences</DropdownItem>
                    <DropdownItem to="/fridge">My Fridge</DropdownItem>
                    <DropdownItem to="/shopping-list">Shopping List</DropdownItem>
                    <DropdownDivider />
                    <DropdownButton onClick={() => { setDropdownOpen(false); onLogout(); }}>
                      Sign out
                    </DropdownButton>
                  </DropdownMenu>
                )}
              </AnimatePresence>
            </UserMenu>
          ) : (
            <>
              <SignInLink to="/login" $light={isLight}>Sign in</SignInLink>
              <SignUpLink to="/register" $light={isLight}>Sign up</SignUpLink>
            </>
          )}
        </DesktopOnly>

        <MobileMenuButton
          $light={isLight}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileMenuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          )}
        </MobileMenuButton>
      </NavRight>

      <AnimatePresence>
        {mobileMenuOpen && (
          <MobileMenu initial={{ opacity: 0, x: '100%' }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: '100%' }} transition={{ duration: 0.3 }}>
            <MobileNavLink to="/">Home</MobileNavLink>
            {isAuthenticated && <MobileNavLink to="/chat">Chat</MobileNavLink>}
            {isAuthenticated ? (
              <>
                <MobileNavLink to="/recipes">Saved Recipes</MobileNavLink>
                <MobileNavLink to="/preferences">Preferences</MobileNavLink>
                <MobileNavLink to="/fridge">My Fridge</MobileNavLink>
                <MobileNavLink to="/shopping-list">Shopping List</MobileNavLink>
                <MobileNavLink as="button" onClick={onLogout} style={{ color: '#c45d3e', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left', width: '100%' }}>
                  Sign out
                </MobileNavLink>
              </>
            ) : (
              <>
                <MobileNavLink to="/login">Sign in</MobileNavLink>
                <MobileNavLink to="/register">Sign up</MobileNavLink>
              </>
            )}
          </MobileMenu>
        )}
      </AnimatePresence>
    </NavbarContainer>
  );
};

export default EnhancedNavigation;
