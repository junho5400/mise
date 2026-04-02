import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes, css } from 'styled-components';
import { motion, useInView } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

// ── Design Tokens ──────────────────────────────────────────────────────────────
const FONT_HEADING = "'Playfair Display', serif";
const FONT_BODY = "'DM Sans', sans-serif";
const COLOR_BG = '#ffffff';
const COLOR_PRIMARY = '#c45d3e';
const COLOR_DARK = '#1a1a2e';
const COLOR_SECONDARY = '#5a7d6a';
const COLOR_GOLD = '#b8860b';
const COLOR_BORDER = '#e5e7eb';

// ── Keyframes ──────────────────────────────────────────────────────────────────
const grainFlicker = keyframes`
  0%, 100% { opacity: 0.015; }
  50% { opacity: 0.012; }
`;

// ── RevealSection wrapper ──────────────────────────────────────────────────────
const RevealSection = ({ children, style }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      style={{
        opacity: isInView ? 1 : 0,
        y: isInView ? 0 : 40,
        transition: 'opacity 0.7s cubic-bezier(0.25,0.46,0.45,0.94), transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94)',
        transform: isInView ? 'translateY(0)' : 'translateY(40px)',
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
};

// ── Global Layout ──────────────────────────────────────────────────────────────
const PageWrapper = styled.div`
  background: ${COLOR_BG};
  font-family: ${FONT_BODY};
  color: ${COLOR_DARK};
  overflow-x: hidden;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 32px;

  @media (max-width: 768px) {
    padding: 0 20px;
  }
`;

// ── Grain Overlay ──────────────────────────────────────────────────────────────
const GrainOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 9999;
  animation: ${grainFlicker} 4s steps(1) infinite;

  svg {
    width: 100%;
    height: 100%;
  }
`;

// ── Hero Section ───────────────────────────────────────────────────────────────
const HeroSection = styled.section`
  background: linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.65)),
    url('https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=1920&q=80') center / cover no-repeat;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;

  @media (max-width: 768px) {
    min-height: 100vh;
  }
`;

const HeroInner = styled.div`
  max-width: 640px;
  margin: 0 auto;
  padding: 0 32px;

  @media (max-width: 768px) {
    padding: 0 20px;
  }
`;

const HeroTitle = styled(motion.h1)`
  font-family: ${FONT_HEADING};
  font-size: clamp(2.8rem, 5vw, 4.2rem);
  font-weight: 700;
  color: #ffffff;
  line-height: 1.15;
  margin: 0 0 24px;
`;

const TitleAccent = styled.span`
  color: ${COLOR_PRIMARY};
  font-style: italic;
  font-weight: 500;
`;

const HeroDescription = styled(motion.p)`
  font-family: ${FONT_BODY};
  font-size: 1.05rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.75);
  max-width: 480px;
  margin: 0 auto 40px;
`;

const HeroButtons = styled(motion.div)`
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
`;

const HeroBtnPrimary = styled(motion.button)`
  font-family: ${FONT_BODY};
  font-size: 0.95rem;
  font-weight: 600;
  padding: 16px 36px;
  border-radius: 6px;
  border: none;
  background: #ffffff;
  color: ${COLOR_DARK};
  cursor: pointer;
  text-decoration: none;
`;

const HeroBtnSecondary = styled(motion.button)`
  font-family: ${FONT_BODY};
  font-size: 0.95rem;
  font-weight: 600;
  padding: 16px 36px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  background: transparent;
  color: #ffffff;
  cursor: pointer;
  text-decoration: none;
`;

// ── Features Section ───────────────────────────────────────────────────────────
const FeaturesSection = styled.section`
  background: #f9fafb;
  border-top: 1px solid ${COLOR_BORDER};
  border-bottom: 1px solid ${COLOR_BORDER};
  padding: 100px 0;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: radial-gradient(${COLOR_BORDER} 1px, transparent 1px);
    background-size: 40px 40px;
    opacity: 0.4;
    pointer-events: none;
  }

  @media (max-width: 768px) {
    padding: 64px 0;
  }
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 72px;
`;

const SectionLabel = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-family: ${FONT_BODY};
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${COLOR_PRIMARY};
  margin-bottom: 16px;

  &::before {
    content: '';
    display: block;
    width: 24px;
    height: 1px;
    background: ${COLOR_PRIMARY};
  }
`;

const SectionTitle = styled.h2`
  font-family: ${FONT_HEADING};
  font-size: clamp(2rem, 4vw, 2.8rem);
  font-weight: 700;
  color: ${COLOR_DARK};
  margin: 0 0 12px;
`;

const SectionSubtitle = styled.p`
  font-family: ${FONT_BODY};
  font-size: 1.05rem;
  line-height: 1.6;
  color: #6b7280;
  max-width: 520px;
  margin: 0 auto;
`;

// ── Showcase Rows ──────────────────────────────────────────────────────────────
const ShowcaseRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;

  ${({ $reverse }) =>
    $reverse &&
    css`
      direction: rtl;
      & > * {
        direction: ltr;
      }
    `}

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 40px;
    direction: ltr;

    & > * {
      direction: ltr;
    }
  }
`;

const ShowcaseText = styled.div``;

const ShowcaseTag = styled.div`
  font-family: ${FONT_BODY};
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${COLOR_PRIMARY};
  margin-bottom: 12px;
`;

const ShowcaseTitle = styled.h3`
  font-family: ${FONT_HEADING};
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  font-weight: 700;
  color: ${COLOR_DARK};
  margin: 0 0 16px;
  line-height: 1.25;
`;

const ShowcaseDesc = styled.p`
  font-family: ${FONT_BODY};
  font-size: 1rem;
  line-height: 1.7;
  color: #6b7280;
  margin: 0;
`;

// ── Mockup Frame ───────────────────────────────────────────────────────────────
const MockupFrame = styled.div`
  background: #ffffff;
  border: 1px solid ${COLOR_BORDER};
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);
`;

const MockupFrameBar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-bottom: 1px solid ${COLOR_BORDER};
  background: #f9fafb;
`;

const MockupDot = styled.span`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({ color }) => color || '#e5e7eb'};
`;

const MockupFrameTitle = styled.span`
  font-family: ${FONT_BODY};
  font-size: 12px;
  font-weight: 600;
  color: #9ca3af;
  margin-left: 8px;
`;

// ── Chat Mockup ────────────────────────────────────────────────────────────────
const ChatMockupBody = styled.div`
  background: #fafafa;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ChatBubbleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: ${({ $isUser }) => ($isUser ? 'flex-end' : 'flex-start')};
  gap: 4px;
`;

const ChatSender = styled.span`
  font-family: ${FONT_BODY};
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ $isUser }) => ($isUser ? COLOR_PRIMARY : COLOR_SECONDARY)};
  padding: 0 4px;
`;

const ChatBubble = styled.div`
  font-family: ${FONT_BODY};
  font-size: 13px;
  line-height: 1.55;
  padding: 12px 16px;
  border-radius: ${({ $isUser }) => ($isUser ? '12px 12px 4px 12px' : '12px 12px 12px 4px')};
  max-width: 85%;
  color: ${COLOR_DARK};
  background: #ffffff;
  border: 1px solid ${COLOR_BORDER};
  ${({ $isUser }) =>
    $isUser &&
    css`
      background: #f3f4f6;
      border-color: #e5e7eb;
    `}
`;

const ChatInputBar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-top: 1px solid ${COLOR_BORDER};
  background: #ffffff;
`;

const ChatInputField = styled.div`
  flex: 1;
  background: #f3f4f6;
  border-radius: 12px;
  padding: 10px 16px;
  font-family: ${FONT_BODY};
  font-size: 13px;
  color: #9ca3af;
`;

const ChatSendBtn = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: linear-gradient(135deg, ${COLOR_PRIMARY}, #d4724e);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: 16px;
    height: 16px;
    color: #ffffff;
  }
`;

// ── Recipe Card Mockup ─────────────────────────────────────────────────────────
const RecipeGridMockup = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  padding: 20px;

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

const MiniRecipeCard = styled.div`
  background: #ffffff;
  border: 1px solid ${COLOR_BORDER};
  border-radius: 8px;
  padding: 16px;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${({ $accent }) => $accent || COLOR_PRIMARY};
  }
`;

const MiniRecipeName = styled.div`
  font-family: ${FONT_HEADING};
  font-size: 14px;
  font-weight: 600;
  color: ${COLOR_DARK};
  margin-bottom: 10px;
  line-height: 1.3;
`;

const MiniRecipeBadges = styled.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`;

const MiniRecipeBadge = styled.span`
  font-family: ${FONT_BODY};
  font-size: 10px;
  font-weight: 600;
  color: #6b7280;
  background: #f3f4f6;
  padding: 3px 8px;
  border-radius: 4px;
`;

// ── Preferences Mockup ─────────────────────────────────────────────────────────
const PrefsMockupBody = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const PrefTabs = styled.div`
  display: flex;
  border-bottom: 1px solid #e5e7eb;
  margin-bottom: 16px;
`;

const PrefTab = styled.span`
  font-family: ${FONT_BODY};
  font-size: 11px;
  font-weight: ${({ $active }) => ($active ? '600' : '500')};
  color: ${({ $active }) => ($active ? COLOR_DARK : '#9ca3af')};
  padding: 8px 12px;
  border-bottom: 2px solid ${({ $active }) => ($active ? COLOR_DARK : 'transparent')};
`;

const PrefTabCount = styled.span`
  font-size: 10px;
  margin-left: 4px;
  padding: 1px 5px;
  border-radius: 3px;
  background: ${({ $active }) => ($active ? COLOR_DARK : '#f3f4f6')};
  color: ${({ $active }) => ($active ? '#ffffff' : '#9ca3af')};
`;

const PrefDesc = styled.p`
  font-family: ${FONT_BODY};
  font-size: 11px;
  color: #9ca3af;
  margin: 0 0 12px;
`;

const PrefInputRow = styled.div`
  display: flex;
  gap: 6px;
  margin-bottom: 14px;
`;

const PrefInput = styled.div`
  flex: 1;
  padding: 7px 10px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  font-family: ${FONT_BODY};
  font-size: 11px;
  color: #c0c0c0;
`;

const PrefAddBtn = styled.div`
  padding: 7px 12px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  font-family: ${FONT_BODY};
  font-size: 11px;
  font-weight: 500;
  color: ${COLOR_DARK};
`;

const PrefTags = styled.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`;

const PrefTag = styled.span`
  font-family: ${FONT_BODY};
  font-size: 11px;
  font-weight: 500;
  padding: 5px 10px;
  border-radius: 4px;
  background: rgba(196, 93, 62, 0.08);
  color: ${COLOR_PRIMARY};
  display: flex;
  align-items: center;
  gap: 5px;
`;

const PrefTagX = styled.span`
  font-size: 9px;
  opacity: 0.5;
`;

// ── CTA Section ────────────────────────────────────────────────────────────────
const CTASection = styled.section`
  padding: 72px 0;
  text-align: center;
  background:
    url('/doodles-bg.png') center/cover no-repeat;
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 56px 0;
  }
`;

const CTATitle = styled.h2`
  font-family: ${FONT_HEADING};
  font-size: clamp(2rem, 4vw, 2.8rem);
  font-weight: 700;
  color: ${COLOR_DARK};
  margin: 0 0 12px;
  position: relative;
  z-index: 1;
`;

const CTASubtitle = styled.p`
  font-family: ${FONT_BODY};
  font-size: 1.05rem;
  line-height: 1.6;
  color: #6b7280;
  max-width: 460px;
  margin: 0 auto 36px;
  position: relative;
  z-index: 1;
`;

const CTAButton = styled(motion.button)`
  font-family: ${FONT_BODY};
  font-size: 0.95rem;
  font-weight: 600;
  padding: 16px 40px;
  border-radius: 6px;
  border: none;
  background: ${COLOR_DARK};
  color: #ffffff;
  cursor: pointer;
  position: relative;
  z-index: 1;

  &:hover {
    opacity: 0.9;
  }
`;

// ── Footer ─────────────────────────────────────────────────────────────────────
const FooterSection = styled.footer`
  padding: 24px 0;
  border-top: 1px solid ${COLOR_BORDER};
  background: #f9fafb;
`;

const FooterInner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;

  @media (max-width: 600px) {
    flex-direction: column;
    text-align: center;
  }
`;

const FooterBrand = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const FooterLogo = styled.span`
  font-family: ${FONT_HEADING};
  font-size: 1.3rem;
  font-weight: 700;
  color: ${COLOR_DARK};
`;

const FooterTagline = styled.span`
  font-family: ${FONT_BODY};
  font-size: 12px;
  color: #9ca3af;
`;

const FooterLinks = styled.div`
  display: flex;
  gap: 24px;
  align-items: center;
`;

const FooterLink = styled.span`
  font-family: ${FONT_BODY};
  font-size: 13px;
  color: #6b7280;
  cursor: pointer;

  &:hover {
    color: ${COLOR_DARK};
  }
`;

const FooterCopy = styled.span`
  font-family: ${FONT_BODY};
  font-size: 12px;
  color: #9ca3af;
`;

// ── Chat conversation data ─────────────────────────────────────────────────────
const chatMessages = [
  { sender: 'YOU', isUser: true, text: "I'm lactose intolerant but craving a really creamy pasta. Any ideas?" },
  { sender: 'CHEF', isUser: false, text: "Absolutely. Cashew cream makes a great base. I'd suggest a roasted garlic cashew alfredo with fresh herbs. Want the full recipe?" },
  { sender: 'YOU', isUser: true, text: 'Yes please!' },
];

// ── Recipe card data ───────────────────────────────────────────────────────────
const savedRecipes = [
  { name: 'Miso Glazed Salmon', time: '25 min', difficulty: 'Easy', accent: COLOR_SECONDARY },
  { name: 'Thai Basil Chicken', time: '20 min', difficulty: 'Easy', accent: COLOR_SECONDARY },
  { name: 'Mushroom Risotto', time: '40 min', difficulty: 'Medium', accent: COLOR_PRIMARY },
];

// ── Preferences data ───────────────────────────────────────────────────────────
const prefsData = [
  {
    label: 'Dietary Restrictions',
    color: COLOR_PRIMARY,
    tags: [
      { name: 'Vegetarian', active: true },
      { name: 'Vegan', active: false },
      { name: 'Gluten-Free', active: true },
      { name: 'Keto', active: false },
    ],
  },
  {
    label: 'Allergies',
    color: COLOR_PRIMARY,
    tags: [
      { name: 'Peanuts', active: true },
      { name: 'Shellfish', active: false },
      { name: 'Dairy', active: true },
    ],
  },
  {
    label: 'Favorite Ingredients',
    color: COLOR_PRIMARY,
    tags: [
      { name: 'Garlic', active: true },
      { name: 'Basil', active: true },
      { name: 'Lemon', active: true },
      { name: 'Ginger', active: false },
    ],
  },
  {
    label: 'Disliked Ingredients',
    color: COLOR_PRIMARY,
    tags: [
      { name: 'Cilantro', active: true },
      { name: 'Olives', active: true },
      { name: 'Anchovies', active: false },
    ],
  },
];

// ── Component ──────────────────────────────────────────────────────────────────
const EnhancedHome = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <PageWrapper>
      {/* Grain Overlay */}
      <GrainOverlay>
        <svg>
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>
      </GrainOverlay>

      {/* Hero */}
      <HeroSection>
        <HeroInner>
          <HeroTitle
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <span style={{ whiteSpace: 'nowrap' }}>Your personal <TitleAccent>sous-chef</TitleAccent>,</span><br />powered by AI
          </HeroTitle>
          <HeroDescription
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          >
            Describe what you're craving or what's in your fridge. mise finds the right recipe, respects your dietary needs, and helps you plan the grocery run.
          </HeroDescription>
          <HeroButtons
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
          >
            {user ? (
              <HeroBtnPrimary
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/chat')}
              >
                Start Cooking
              </HeroBtnPrimary>
            ) : (
              <>
                <HeroBtnPrimary
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('/register')}
                >
                  Get Started Free
                </HeroBtnPrimary>
                <HeroBtnSecondary
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('/login')}
                >
                  Sign In
                </HeroBtnSecondary>
              </>
            )}
          </HeroButtons>
        </HeroInner>
      </HeroSection>

      {/* Features */}
      <FeaturesSection>
        <Container>
          <RevealSection>
            <SectionHeader>
              <SectionLabel>Features</SectionLabel>
              <SectionTitle>Everything in one kitchen</SectionTitle>
              <SectionSubtitle>
                From finding recipes to managing your grocery list, mise handles the entire cooking workflow so you can focus on the food.
              </SectionSubtitle>
            </SectionHeader>
          </RevealSection>

          {/* Showcase 1: AI Chat */}
          <RevealSection style={{ marginBottom: 70 }}>
            <ShowcaseRow>
              <MockupFrame>
                <MockupFrameBar>
                  <MockupDot color="#ff5f57" />
                  <MockupDot color="#febc2e" />
                  <MockupDot color="#28c840" />
                  <MockupFrameTitle>AI Chat</MockupFrameTitle>
                </MockupFrameBar>
                <ChatMockupBody>
                  {chatMessages.map((msg, i) => (
                    <ChatBubbleWrapper key={i} $isUser={msg.isUser}>
                      <ChatSender $isUser={msg.isUser}>{msg.sender}</ChatSender>
                      <ChatBubble $isUser={msg.isUser}>{msg.text}</ChatBubble>
                    </ChatBubbleWrapper>
                  ))}
                </ChatMockupBody>
                <ChatInputBar>
                  <ChatInputField>Ask me anything about cooking...</ChatInputField>
                  <ChatSendBtn>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </ChatSendBtn>
                </ChatInputBar>
              </MockupFrame>

              <ShowcaseText>
                <ShowcaseTag>AI Chat</ShowcaseTag>
                <ShowcaseTitle>Talk to it like you'd talk to a chef</ShowcaseTitle>
                <ShowcaseDesc>
                  Ask for recipes in plain language. Mention dietary restrictions, available ingredients, or a cuisine you're in the mood for. The AI understands context and responds with practical, detailed suggestions.
                </ShowcaseDesc>
              </ShowcaseText>
            </ShowcaseRow>
          </RevealSection>

          {/* Showcase 2: Saved Recipes */}
          <RevealSection style={{ marginBottom: 70 }}>
            <ShowcaseRow $reverse>
              <MockupFrame>
                <MockupFrameBar>
                  <MockupDot color="#ff5f57" />
                  <MockupDot color="#febc2e" />
                  <MockupDot color="#28c840" />
                  <MockupFrameTitle>Saved Recipes</MockupFrameTitle>
                </MockupFrameBar>
                <RecipeGridMockup>
                  {savedRecipes.map((recipe, i) => (
                    <MiniRecipeCard key={i} $accent={recipe.accent}>
                      <MiniRecipeName>{recipe.name}</MiniRecipeName>
                      <MiniRecipeBadges>
                        <MiniRecipeBadge>{recipe.time}</MiniRecipeBadge>
                        <MiniRecipeBadge>{recipe.difficulty}</MiniRecipeBadge>
                      </MiniRecipeBadges>
                    </MiniRecipeCard>
                  ))}
                </RecipeGridMockup>
              </MockupFrame>

              <ShowcaseText>
                <ShowcaseTag>Saved Recipes</ShowcaseTag>
                <ShowcaseTitle>Build your own <TitleAccent>cookbook</TitleAccent></ShowcaseTitle>
                <ShowcaseDesc>
                  Save any recipe the AI generates to your personal collection. Filter by cuisine, cooking time, or difficulty. Your cookbook grows with you and is always available.
                </ShowcaseDesc>
              </ShowcaseText>
            </ShowcaseRow>
          </RevealSection>

          {/* Showcase 3: Preferences */}
          <RevealSection>
            <ShowcaseRow>
              <MockupFrame>
                <MockupFrameBar>
                  <MockupDot color="#ff5f57" />
                  <MockupDot color="#febc2e" />
                  <MockupDot color="#28c840" />
                  <MockupFrameTitle>Preferences</MockupFrameTitle>
                </MockupFrameBar>
                <PrefsMockupBody>
                  <PrefTabs>
                    <PrefTab $active>Allergies<PrefTabCount $active>3</PrefTabCount></PrefTab>
                    <PrefTab>Dietary<PrefTabCount>2</PrefTabCount></PrefTab>
                    <PrefTab>Favorites<PrefTabCount>4</PrefTabCount></PrefTab>
                    <PrefTab>Disliked<PrefTabCount>2</PrefTabCount></PrefTab>
                  </PrefTabs>
                  <PrefDesc>Add food allergies so the assistant avoids those ingredients.</PrefDesc>
                  <PrefInputRow>
                    <PrefInput>e.g., peanuts, shellfish</PrefInput>
                    <PrefAddBtn>Add</PrefAddBtn>
                  </PrefInputRow>
                  <PrefTags>
                    <PrefTag>Peanuts <PrefTagX>&times;</PrefTagX></PrefTag>
                    <PrefTag>Dairy <PrefTagX>&times;</PrefTagX></PrefTag>
                    <PrefTag>Shellfish <PrefTagX>&times;</PrefTagX></PrefTag>
                  </PrefTags>
                </PrefsMockupBody>
              </MockupFrame>

              <ShowcaseText>
                <ShowcaseTag>Preferences</ShowcaseTag>
                <ShowcaseTitle>It remembers what you like</ShowcaseTitle>
                <ShowcaseDesc>
                  Set your dietary restrictions, allergies, favorite ingredients, and things you'd rather avoid. Every recipe suggestion is automatically tailored to your profile.
                </ShowcaseDesc>
              </ShowcaseText>
            </ShowcaseRow>
          </RevealSection>
        </Container>
      </FeaturesSection>

      {/* CTA */}
      <CTASection>
        <Container>
          <RevealSection>
            <CTATitle>Ready to start cooking?</CTATitle>
            <CTASubtitle>
              Sign up for free and get your first recipe in under a minute.
            </CTASubtitle>
            <CTAButton
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(user ? '/chat' : '/register')}
            >
              {user ? 'Start Cooking' : 'Get Started Free'}
            </CTAButton>
          </RevealSection>
        </Container>
      </CTASection>

      {/* Footer */}
      <FooterSection>
        <Container>
          <FooterInner>
            <FooterBrand>
              <FooterLogo>mise</FooterLogo>
              <FooterTagline>AI Culinary Assistant</FooterTagline>
            </FooterBrand>
            <FooterLinks>
              <FooterLink onClick={() => navigate('/login')}>Sign In</FooterLink>
              <FooterLink onClick={() => navigate('/register')}>Sign Up</FooterLink>
            </FooterLinks>
            <FooterCopy>2025 mise</FooterCopy>
          </FooterInner>
        </Container>
      </FooterSection>
    </PageWrapper>
  );
};

export default EnhancedHome;
