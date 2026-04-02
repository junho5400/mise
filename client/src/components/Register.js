import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const PageWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background: #f9fafb;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const BrandPanel = styled.div`
  flex: 0 0 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1a1a2e;
  position: relative;
  overflow: hidden;
  min-height: 60vh;

  @media (max-width: 768px) {
    display: none;
  }
`;

const BrandOrb1 = styled.div`
  position: absolute;
  width: 400px;
  height: 400px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(196, 93, 62, 0.15) 0%, transparent 70%);
  top: -100px;
  right: -80px;
  pointer-events: none;
`;

const BrandOrb2 = styled.div`
  position: absolute;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(196, 93, 62, 0.1) 0%, transparent 70%);
  bottom: -60px;
  left: -40px;
  pointer-events: none;
`;

const BrandContent = styled.div`
  text-align: center;
  z-index: 1;
`;

const AccentBar = styled.div`
  width: 48px;
  height: 4px;
  background: #c45d3e;
  border-radius: 2px;
  margin: 0 auto 20px;
`;

const BrandName = styled.h1`
  font-family: 'Playfair Display', serif;
  font-size: 56px;
  font-weight: 700;
  color: #fff;
  margin: 0;
  letter-spacing: 1px;
`;

const BrandTagline = styled.p`
  color: rgba(255, 255, 255, 0.5);
  font-size: 16px;
  margin-top: 12px;
  font-weight: 400;
  max-width: 300px;
`;

const FormPanel = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 24px;
`;

const FormCard = styled(motion.div)`
  background: #fff;
  padding: 48px;
  border-radius: 24px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);
  width: 100%;
  max-width: 420px;
`;

const Title = styled.h2`
  font-family: 'Playfair Display', serif;
  color: #1a1a2e;
  font-size: 28px;
  font-weight: 700;
  margin: 0 0 6px;
`;

const Subtitle = styled.p`
  color: #6b7280;
  font-size: 15px;
  margin: 0 0 32px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 6px;
`;

const Input = styled.input`
  padding: 12px 16px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  font-size: 15px;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    outline: none;
    border-color: #c45d3e;
    box-shadow: 0 0 0 3px rgba(196, 93, 62, 0.1);
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

const SubmitButton = styled.button`
  padding: 14px;
  background: #1a1a2e;
  color: #fff;
  border: none;
  border-radius: 100px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;
  margin-top: 4px;

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const ErrorMessage = styled.p`
  color: #dc2626;
  text-align: center;
  font-size: 14px;
  margin: 0 0 16px;
`;

const BottomText = styled.p`
  text-align: center;
  color: #6b7280;
  font-size: 14px;
  margin-top: 24px;
`;

const StyledLink = styled(Link)`
  color: #c45d3e;
  text-decoration: none;
  font-weight: 500;

  &:hover {
    text-decoration: underline;
  }
`;

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsLoading(true);

    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create account. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageWrapper>
      <BrandPanel>
        <BrandOrb1 />
        <BrandOrb2 />
        <BrandContent>
          <AccentBar />
          <BrandName>mise</BrandName>
          <BrandTagline>Join the kitchen. Discover recipes crafted just for you.</BrandTagline>
        </BrandContent>
      </BrandPanel>

      <FormPanel>
        <FormCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <Title>Create your account</Title>
          <Subtitle>Start your culinary journey with mise</Subtitle>

          <Form onSubmit={handleSubmit}>
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              type="text"
              placeholder="Your full name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Minimum 8 characters"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="Re-enter your password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            {error && <ErrorMessage>{error}</ErrorMessage>}

            <SubmitButton type="submit" disabled={isLoading}>
              {isLoading ? 'Creating account...' : 'Create Account'}
            </SubmitButton>
          </Form>

          <BottomText>
            Already have an account?{' '}
            <StyledLink to="/login">Log In</StyledLink>
          </BottomText>
        </FormCard>
      </FormPanel>
    </PageWrapper>
  );
};

export default Register;
