import React, { useState, useEffect, useRef, useCallback } from 'react';
import styled, { keyframes } from 'styled-components';
import axios from 'axios';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import RecipeShowcase from './RecipeShowcase';

/* ------------------------------------------------------------------ */
/*  Design tokens                                                      */
/* ------------------------------------------------------------------ */
const FONT_BODY = "'DM Sans', sans-serif";
const FONT_HEADING = "'DM Serif Display', serif";
const COLOR_PRIMARY = '#c45d3e';
const COLOR_PRIMARY_DARK = '#a94b30';
const COLOR_DARK = '#1a1a2e';
const COLOR_SECONDARY = '#5a7d6a';
const COLOR_BORDER = '#e5e7eb';
const COLOR_BG_WARM = '#f9fafb';

/* ------------------------------------------------------------------ */
/*  Layout                                                             */
/* ------------------------------------------------------------------ */
const ChatLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  height: calc(100vh - 64px);
  font-family: ${FONT_BODY};

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

/* ------------------------------------------------------------------ */
/*  Left panel                                                         */
/* ------------------------------------------------------------------ */
const ChatPanel = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 0;
`;

const ChatBody = styled.div`
  flex: 1;
  overflow-y: auto;
  background: ${COLOR_BG_WARM};
  padding: 32px 24px;
  scroll-behavior: smooth;
  display: flex;
  flex-direction: column;

  &::-webkit-scrollbar { width: 6px; }
  &::-webkit-scrollbar-track { background: transparent; }
  &::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 3px; }
`;

const ChatFooter = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  gap: 12px;
  padding: 16px 24px;
  background: #fff;
  border-top: 1px solid ${COLOR_BORDER};
`;

const MessageTextarea = styled.textarea`
  flex: 1;
  border: 1.5px solid ${COLOR_BORDER};
  border-radius: 16px;
  padding: 12px 16px;
  font-family: ${FONT_BODY};
  font-size: 15px;
  background: ${COLOR_BG_WARM};
  resize: none;
  outline: none;
  min-height: 44px;
  max-height: 120px;
  line-height: 1.4;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    border-color: ${COLOR_PRIMARY};
    box-shadow: 0 0 0 3px rgba(196, 93, 62, 0.12);
  }

  &::placeholder {
    color: #b5afa6;
  }
`;

const SendButton = styled.button`
  width: 44px;
  height: 44px;
  border-radius: 8px;
  border: none;
  background: linear-gradient(135deg, ${COLOR_PRIMARY}, ${COLOR_PRIMARY_DARK});
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: opacity 0.2s;

  &:hover { opacity: 0.9; }
  &:disabled { opacity: 0.4; cursor: default; }

  svg { width: 18px; height: 18px; }
`;

/* ------------------------------------------------------------------ */
/*  Messages                                                           */
/* ------------------------------------------------------------------ */
const MessageRow = styled.div`
  display: flex;
  flex-direction: ${(p) => (p.$isUser ? 'row-reverse' : 'row')};
  margin-bottom: 20px;
  align-items: flex-start;
`;

const SenderLabel = styled.span`
  display: block;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-weight: 600;
  margin-bottom: 4px;
  color: ${(p) => (p.$isUser ? COLOR_PRIMARY : COLOR_SECONDARY)};
`;

const MessageBubble = styled.div`
  max-width: 80%;
  font-size: 15px;
  line-height: 1.55;
  color: ${COLOR_DARK};

  ${(p) =>
    p.$isUser
      ? `
    background: #ffffff;
    border: 1px solid ${COLOR_BORDER};
    padding: 14px 18px;
    border-radius: 12px 12px 4px 12px;
  `
      : `
    padding: 0;
  `}
`;

const FormattedMessage = styled.div`
  p { margin: 0 0 10px; &:last-child { margin-bottom: 0; } }
  strong { font-weight: 600; }
  ol { margin: 6px 0 10px 20px; padding: 0; }
  ul { margin: 6px 0 10px 18px; padding: 0; }
  li { margin-bottom: 4px; }
`;

/* ------------------------------------------------------------------ */
/*  Welcome state                                                      */
/* ------------------------------------------------------------------ */
const WelcomeContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 32px 24px;
  flex: 1;
`;

const WelcomeTitle = styled.h2`
  font-family: 'Playfair Display', serif;
  font-size: 22px;
  color: ${COLOR_DARK};
  margin: 0 0 8px;
  font-weight: 400;
`;

const WelcomeSubtitle = styled.p`
  font-size: 15px;
  color: #9ca3af;
  margin: 0 0 28px;
`;

const ChipsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  max-width: 380px;
  width: 100%;
`;

const Chip = styled.button`
  background: #fff;
  border: 1.5px solid ${COLOR_BORDER};
  border-radius: 8px;
  padding: 12px 16px;
  font-family: ${FONT_BODY};
  font-size: 14px;
  color: ${COLOR_DARK};
  cursor: pointer;
  text-align: left;
  transition: border-color 0.2s, color 0.2s;

  &:hover {
    border-color: ${COLOR_PRIMARY};
    color: ${COLOR_PRIMARY};
  }
`;

/* ------------------------------------------------------------------ */
/*  Thinking state                                                     */
/* ------------------------------------------------------------------ */
const ThinkingRow = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  margin-bottom: 20px;
`;

const bounce = keyframes`
  0%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-8px); }
`;

const DotsContainer = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  margin-top: 4px;
`;

const Dot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${COLOR_SECONDARY};
  animation: ${bounce} 1.4s ease-in-out infinite;
  animation-delay: ${(p) => p.$delay || '0s'};
`;

const ThinkingText = styled.span`
  font-size: 13px;
  color: #9ca3af;
  margin-left: 10px;
  margin-top: 2px;
`;

const THINKING_MESSAGES = [
  'Browsing the cookbook...',
  'Picking fresh ingredients...',
  'Checking the pantry...',
  'Prepping the mise en place...',
  'Tasting for seasoning...',
];

/* ------------------------------------------------------------------ */
/*  Options                                                            */
/* ------------------------------------------------------------------ */
const OptionsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
  padding-left: 2px;
`;

const OptionPill = styled.button`
  background: #fff;
  border: 1.5px solid ${COLOR_BORDER};
  border-radius: 6px;
  padding: 8px 16px;
  font-family: ${FONT_BODY};
  font-size: 14px;
  color: ${COLOR_DARK};
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s;

  &:hover {
    border-color: ${COLOR_PRIMARY};
    color: ${COLOR_PRIMARY};
  }
`;

/* ------------------------------------------------------------------ */
/*  Right panel (desktop)                                              */
/* ------------------------------------------------------------------ */
const DesktopRecipePanel = styled.div`
  overflow-y: auto;
  background: #fff;
  border-left: 1px solid ${COLOR_BORDER};

  @media (max-width: 900px) {
    display: none;
  }
`;

/* ------------------------------------------------------------------ */
/*  Mobile recipe sheet                                                */
/* ------------------------------------------------------------------ */
const MobileOverlay = styled(motion.div)`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 90;

  @media (min-width: 901px) {
    display: none;
  }
`;

const MobileRecipeSheet = styled(motion.div)`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 85vh;
  background: #fff;
  border-radius: 20px 20px 0 0;
  z-index: 100;
  overflow-y: auto;
  box-shadow: 0 -4px 24px rgba(0, 0, 0, 0.12);

  @media (min-width: 901px) {
    display: none;
  }
`;

const SheetCloseButton = styled.button`
  position: sticky;
  top: 12px;
  float: right;
  margin: 12px 16px 0 0;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1.5px solid ${COLOR_BORDER};
  background: #fff;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  color: ${COLOR_DARK};
`;

/* ------------------------------------------------------------------ */
/*  Toasts                                                             */
/* ------------------------------------------------------------------ */
const ToastContainer = styled(motion.div)`
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 20px;
  border-radius: 12px;
  font-family: ${FONT_BODY};
  font-size: 14px;
  font-weight: 500;
  color: #fff;
  z-index: 200;
  background: ${(p) => (p.$variant === 'error' ? '#991b1b' : '#065f46')};
`;

/* ------------------------------------------------------------------ */
/*  Markdown renderer                                                  */
/* ------------------------------------------------------------------ */
function renderMarkdown(text) {
  if (!text) return null;

  const lines = text.split('\n');
  const elements = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Numbered list
    if (/^\d+[\.\)]\s/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+[\.\)]\s/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+[\.\)]\s*/, ''));
        i++;
      }
      elements.push(
        <ol key={`ol-${i}`}>
          {items.map((item, idx) => (
            <li key={idx} dangerouslySetInnerHTML={{ __html: boldify(item) }} />
          ))}
        </ol>
      );
      continue;
    }

    // Bullet list
    if (/^[-*]\s/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*]\s/.test(lines[i])) {
        items.push(lines[i].replace(/^[-*]\s*/, ''));
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`}>
          {items.map((item, idx) => (
            <li key={idx} dangerouslySetInnerHTML={{ __html: boldify(item) }} />
          ))}
        </ul>
      );
      continue;
    }

    // Empty line
    if (line.trim() === '') {
      i++;
      continue;
    }

    // Paragraph
    elements.push(
      <p key={`p-${i}`} dangerouslySetInnerHTML={{ __html: boldify(line) }} />
    );
    i++;
  }

  return elements;
}

function boldify(text) {
  return text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

/* ------------------------------------------------------------------ */
/*  Arrow icon                                                         */
/* ------------------------------------------------------------------ */
const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */
const EnhancedChatInterface = ({ initialMessage }) => {
  const { user } = useAuth();

  const [messages, setMessages] = useState(() => {
    const greeting = getGreeting(user);
    return [{ role: 'bot', text: greeting }];
  });
  const [inputText, setInputText] = useState('');
  const [options, setOptions] = useState([]);
  const [isThinking, setIsThinking] = useState(false);
  const [currentRecipe, setCurrentRecipe] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [mobileRecipeOpen, setMobileRecipeOpen] = useState(false);
  const [thinkingTextIndex, setThinkingTextIndex] = useState(0);

  const chatBodyRef = useRef(null);
  const initialMessageProcessed = useRef(false);

  // Rotate thinking text
  useEffect(() => {
    if (!isThinking) return;
    const interval = setInterval(() => {
      setThinkingTextIndex((prev) => (prev + 1) % THINKING_MESSAGES.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [isThinking]);

  // Auto-scroll on new messages
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  // Clear toasts
  useEffect(() => {
    if (errorMessage) {
      const t = setTimeout(() => setErrorMessage(''), 4000);
      return () => clearTimeout(t);
    }
  }, [errorMessage]);

  useEffect(() => {
    if (successMessage) {
      const t = setTimeout(() => setSuccessMessage(''), 3000);
      return () => clearTimeout(t);
    }
  }, [successMessage]);

  /* ---------- Core chat logic ---------- */

  const processUserInput = useCallback(async (text) => {
    setIsThinking(true);
    setOptions([]);
    setThinkingTextIndex(0);

    // Build conversation history from messages
    const conversationHistory = messages
      .filter((m) => m.role === 'user' || m.role === 'bot')
      .map((m) => ({
        role: m.role === 'user' ? 'user' : 'assistant',
        content: m.text,
      }));

    try {
      const token = localStorage.getItem('token');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const response = await axios.post(
        '/api/chat',
        { message: text, conversationHistory },
        { headers }
      );

      const { message: botMessage, structuredData } = response.data;

      setMessages((prev) => [...prev, { role: 'bot', text: botMessage }]);

      if (structuredData) {
        if (structuredData.options && structuredData.options.length > 0) {
          setOptions(structuredData.options);
        }
        if (structuredData.recipe) {
          setCurrentRecipe(structuredData.recipe);
          setMobileRecipeOpen(true);
        }
        if (structuredData.responseType === 'custom_step' && structuredData.recommendations) {
          setOptions(
            structuredData.recommendations.map((r) => ({
              name: r.name,
              description: r.reason,
            }))
          );
        }
      }
    } catch (err) {
      const msg = err.response?.data?.error || 'Something went wrong. Please try again.';
      setMessages((prev) => [
        ...prev,
        { role: 'bot', text: msg },
      ]);
      setErrorMessage(msg);
    } finally {
      setIsThinking(false);
    }
  }, [messages]);

  const handleSend = useCallback(() => {
    const trimmed = inputText.trim();
    if (!trimmed || isThinking) return;
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInputText('');
    processUserInput(trimmed);
  }, [inputText, isThinking, processUserInput]);

  const handleOptionClick = useCallback(
    (optionName) => {
      setMessages((prev) => [...prev, { role: 'user', text: optionName }]);
      setOptions([]);
      processUserInput(optionName);
    },
    [processUserInput]
  );

  const saveRecipe = useCallback(
    async (recipe) => {
      if (!user) {
        setErrorMessage('Sign in to save recipes.');
        return;
      }
      try {
        const token = localStorage.getItem('token');
        const headers = { Authorization: `Bearer ${token}` };

        // Create the recipe first
        const createRes = await axios.post('/recipes/custom/create', recipe, { headers });
        const recipeId = createRes.data._id;

        // Then save to user collection
        await axios.post(`/users/me/recipes/${recipeId}`, {}, { headers });
        setSuccessMessage('Recipe saved to your collection.');
      } catch (err) {
        setErrorMessage(err.response?.data?.error || 'Failed to save recipe.');
      }
    },
    [user]
  );

  // Handle initialMessage prop
  useEffect(() => {
    if (initialMessage && !initialMessageProcessed.current) {
      initialMessageProcessed.current = true;
      setMessages((prev) => [...prev, { role: 'user', text: initialMessage }]);
      processUserInput(initialMessage);
    }
  }, [initialMessage, processUserInput]);

  /* ---------- Keyboard handling ---------- */
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  /* ---------- Render ---------- */
  const showWelcome = messages.length <= 1 && !isThinking;

  return (
    <ChatLayout>
      {/* Left panel: Chat */}
      <ChatPanel>
        <ChatBody ref={chatBodyRef}>
          {messages.map((msg, idx) => {
            const isUser = msg.role === 'user';
            return (
              <MessageRow key={idx} $isUser={isUser}>
                <MessageBubble $isUser={isUser}>
                  <SenderLabel $isUser={isUser}>
                    {isUser ? 'You' : 'Chef'}
                  </SenderLabel>
                  {isUser ? (
                    msg.text
                  ) : (
                    <FormattedMessage>{renderMarkdown(msg.text)}</FormattedMessage>
                  )}
                </MessageBubble>
              </MessageRow>
            );
          })}

          {/* Options */}
          {options.length > 0 && !isThinking && (
            <OptionsRow>
              {options.map((opt, idx) => (
                <OptionPill key={idx} onClick={() => handleOptionClick(opt.name)}>
                  {opt.name}
                </OptionPill>
              ))}
            </OptionsRow>
          )}

          {/* Thinking */}
          {isThinking && (
            <ThinkingRow>
              <div>
                <SenderLabel $isUser={false}>Chef</SenderLabel>
                <DotsContainer>
                  <Dot $delay="0s" />
                  <Dot $delay="0.16s" />
                  <Dot $delay="0.32s" />
                  <ThinkingText>{THINKING_MESSAGES[thinkingTextIndex]}</ThinkingText>
                </DotsContainer>
              </div>
            </ThinkingRow>
          )}

          {/* Welcome state */}
          {showWelcome && (
            <WelcomeContainer>
              <WelcomeTitle>What are you in the mood for?</WelcomeTitle>
              <WelcomeSubtitle>Pick a starting point or type your own request.</WelcomeSubtitle>
              <ChipsGrid>
                {[
                  'Quick weeknight dinner',
                  'Healthy meal ideas',
                  'Cook with what I have',
                  'Impress dinner guests',
                ].map((label) => (
                  <Chip key={label} onClick={() => handleOptionClick(label)}>
                    {label}
                  </Chip>
                ))}
              </ChipsGrid>
            </WelcomeContainer>
          )}
        </ChatBody>

        <ChatFooter>
          <MessageTextarea
            placeholder="Ask about a recipe..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
          />
          <SendButton onClick={handleSend} disabled={!inputText.trim() || isThinking}>
            <ArrowIcon />
          </SendButton>
        </ChatFooter>
      </ChatPanel>

      {/* Right panel: Recipe (desktop) */}
      <DesktopRecipePanel>
        <RecipeShowcase recipe={currentRecipe} user={user} onSave={saveRecipe} />
      </DesktopRecipePanel>

      {/* Mobile recipe bottom sheet */}
      <AnimatePresence>
        {mobileRecipeOpen && currentRecipe && (
          <>
            <MobileOverlay
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileRecipeOpen(false)}
            />
            <MobileRecipeSheet
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            >
              <SheetCloseButton onClick={() => setMobileRecipeOpen(false)}>
                &#x2715;
              </SheetCloseButton>
              <RecipeShowcase recipe={currentRecipe} user={user} onSave={saveRecipe} />
            </MobileRecipeSheet>
          </>
        )}
      </AnimatePresence>

      {/* Toasts */}
      <AnimatePresence>
        {successMessage && (
          <ToastContainer
            key="success"
            $variant="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            {successMessage}
          </ToastContainer>
        )}
        {errorMessage && (
          <ToastContainer
            key="error"
            $variant="error"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            {errorMessage}
          </ToastContainer>
        )}
      </AnimatePresence>
    </ChatLayout>
  );
};

/* ------------------------------------------------------------------ */
/*  Greeting helper                                                    */
/* ------------------------------------------------------------------ */
function getGreeting(user) {
  if (user?.preferences) {
    const prefs = user.preferences;
    const parts = [];
    if (prefs.dietaryRestrictions?.length) {
      parts.push(prefs.dietaryRestrictions.join(', '));
    }
    if (prefs.allergies?.length) {
      parts.push(`avoiding ${prefs.allergies.join(', ')}`);
    }
    if (parts.length) {
      return `Welcome back${user.name ? `, ${user.name}` : ''}. I have your preferences on file (${parts.join('; ')}). What would you like to cook today?`;
    }
    return `Welcome back${user.name ? `, ${user.name}` : ''}. What would you like to cook today?`;
  }
  return 'Hello! I can help you find recipes, build custom dishes, or work with ingredients you already have. What sounds good?';
}

export default EnhancedChatInterface;
