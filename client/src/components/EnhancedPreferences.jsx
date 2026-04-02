import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Colors per category ────────────────────────
const catColors = {
  allergies: { bg: 'rgba(196,93,62,0.08)', text: '#c45d3e', accent: '#c45d3e' },
  dietaryRestrictions: { bg: 'rgba(90,125,106,0.08)', text: '#5a7d6a', accent: '#5a7d6a' },
  favoriteIngredients: { bg: 'rgba(184,134,11,0.08)', text: '#b8860b', accent: '#b8860b' },
  dislikedIngredients: { bg: 'rgba(107,114,128,0.08)', text: '#6b7280', accent: '#6b7280' },
};

// ─── Styled Components ──────────────────────────

const Page = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 48px 32px 80px;

  @media (max-width: 768px) {
    padding: 32px 20px 60px;
  }
`;

const PageHeader = styled.div`
  margin-bottom: 48px;
`;

const PageTitle = styled.h1`
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 2.4rem;
  color: #1a1a2e;
  margin: 0 0 8px;
  font-weight: 700;
  letter-spacing: -0.02em;
`;

const PageSubtitle = styled.p`
  font-family: 'DM Sans', sans-serif;
  font-size: 15px;
  color: #6b7280;
  margin: 0;
  line-height: 1.6;
`;

const Tabs = styled.div`
  display: flex;
  border-bottom: 1px solid #e5e7eb;
  margin-bottom: 40px;
  gap: 0;
  overflow-x: auto;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const Tab = styled.button`
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: ${props => props.$active ? '#1a1a2e' : '#9ca3af'};
  background: none;
  border: none;
  border-bottom: 2px solid ${props => props.$active ? '#1a1a2e' : 'transparent'};
  padding: 12px 20px;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.2s, border-color 0.2s;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    color: #1a1a2e;
  }
`;

const TabCount = styled.span`
  font-size: 11px;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: 4px;
  background: ${props => props.$active ? '#1a1a2e' : '#f3f4f6'};
  color: ${props => props.$active ? '#ffffff' : '#9ca3af'};
`;

const CategoryPanel = styled(motion.div)``;

const CategoryDesc = styled.p`
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  color: #6b7280;
  margin: 0 0 24px;
  line-height: 1.6;
`;

const InputRow = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 32px;
`;

const Input = styled.input`
  font-family: 'DM Sans', sans-serif;
  flex: 1;
  padding: 10px 14px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  font-size: 14px;
  color: #1a1a2e;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: #1a1a2e;
  }

  &::placeholder {
    color: #c0c0c0;
  }
`;

const AddButton = styled.button`
  font-family: 'DM Sans', sans-serif;
  padding: 10px 18px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  background: #ffffff;
  color: #1a1a2e;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.2s, border-color 0.2s;

  &:hover {
    background: #f9fafb;
    border-color: #1a1a2e;
  }
`;

const ChipsArea = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-height: 40px;
  margin-bottom: 40px;
`;

const Chip = styled(motion.span)`
  font-family: 'DM Sans', sans-serif;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 500;
  background: ${props => props.$bg};
  color: ${props => props.$color};
`;

const ChipRemove = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 2px;
  border: none;
  background: transparent;
  color: ${props => props.$color};
  cursor: pointer;
  padding: 0;
  opacity: 0.5;
  transition: opacity 0.15s;

  &:hover {
    opacity: 1;
  }
`;

const EmptyText = styled.p`
  font-family: 'DM Sans', sans-serif;
  color: #c0c0c0;
  font-size: 14px;
  margin: 0;
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid #f3f4f6;
  margin: 0 0 16px;
`;

const SaveBar = styled.div`
  padding-top: 8px;
  display: flex;
  justify-content: flex-end;
`;

const SaveButton = styled(motion.button)`
  font-family: 'DM Sans', sans-serif;
  padding: 12px 32px;
  border: none;
  border-radius: 6px;
  background: #1a1a2e;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.85;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const Toast = styled(motion.div)`
  font-family: 'DM Sans', sans-serif;
  position: fixed;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 24px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  color: #ffffff;
  background: ${props => props.$type === 'success' ? '#5a7d6a' : '#c45d3e'};
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  z-index: 1000;
`;

// ─── Category Definitions ───────────────────────

const CATEGORIES = [
  {
    key: 'allergies',
    label: 'Allergies',
    desc: 'Add food allergies so the assistant avoids those ingredients.',
    placeholder: 'e.g., peanuts, shellfish, dairy',
  },
  {
    key: 'dietaryRestrictions',
    label: 'Dietary',
    desc: 'Specify diets or restrictions you follow for tailored suggestions.',
    placeholder: 'e.g., vegetarian, keto, halal',
  },
  {
    key: 'favoriteIngredients',
    label: 'Favorites',
    desc: 'Ingredients you enjoy. The assistant will lean toward recipes with these.',
    placeholder: 'e.g., garlic, avocado, basil',
  },
  {
    key: 'dislikedIngredients',
    label: 'Disliked',
    desc: 'Ingredients you prefer to avoid in recommendations.',
    placeholder: 'e.g., cilantro, olives, anchovies',
  },
];

// ─── Animation Variants ─────────────────────────

const chipVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, scale: 0.9, transition: { duration: 0.12 } },
};

const panelVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.1 } },
};

const toastVariants = {
  hidden: { opacity: 0, y: 20, x: '-50%' },
  visible: { opacity: 1, y: 0, x: '-50%', transition: { duration: 0.25 } },
  exit: { opacity: 0, y: 20, x: '-50%', transition: { duration: 0.2 } },
};

// ─── Component ──────────────────────────────────

const EnhancedPreferences = () => {
  const [preferences, setPreferences] = useState({
    allergies: [],
    dietaryRestrictions: [],
    favoriteIngredients: [],
    dislikedIngredients: [],
  });

  const [inputValues, setInputValues] = useState({
    allergies: '',
    dietaryRestrictions: '',
    favoriteIngredients: '',
    dislikedIngredients: '',
  });

  const [activeCategory, setActiveCategory] = useState('allergies');
  const [isSaving, setIsSaving] = useState(false);
  const [notification, setNotification] = useState({ show: false, text: '', type: '' });

  useEffect(() => {
    const fetchPreferences = async () => {
      try {
        const response = await axios.get('/auth/me');
        const prefs = response.data.user?.preferences;
        if (prefs) {
          setPreferences({
            allergies: prefs.allergies || [],
            dietaryRestrictions: prefs.dietaryRestrictions || [],
            favoriteIngredients: prefs.favoriteIngredients || [],
            dislikedIngredients: prefs.dislikedIngredients || [],
          });
        }
      } catch {
        showNotification('Failed to load preferences', 'error');
      }
    };
    fetchPreferences();
  }, []);

  const showNotification = (text, type) => {
    setNotification({ show: true, text, type });
    setTimeout(() => setNotification({ show: false, text: '', type: '' }), 4000);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await axios.put('/users/me/preferences', preferences);
      showNotification('Preferences saved', 'success');
    } catch {
      showNotification('Failed to save preferences', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const addItem = (key) => {
    const value = inputValues[key].trim();
    if (!value || preferences[key].includes(value)) return;
    setPreferences(prev => ({ ...prev, [key]: [...prev[key], value] }));
    setInputValues(prev => ({ ...prev, [key]: '' }));
  };

  const removeItem = (key, item) => {
    setPreferences(prev => ({ ...prev, [key]: prev[key].filter(i => i !== item) }));
  };

  const activeCat = CATEGORIES.find(c => c.key === activeCategory);
  const colors = catColors[activeCategory];

  return (
    <Page>
      <PageHeader>
        <PageTitle>Preferences</PageTitle>
        <PageSubtitle>Personalize your recipe recommendations</PageSubtitle>
      </PageHeader>

      <Tabs>
        {CATEGORIES.map(cat => {
          const isActive = activeCategory === cat.key;
          return (
            <Tab
              key={cat.key}
              $active={isActive}
              onClick={() => setActiveCategory(cat.key)}
            >
              {cat.label}
              <TabCount $active={isActive}>
                {preferences[cat.key].length}
              </TabCount>
            </Tab>
          );
        })}
      </Tabs>

      <AnimatePresence mode="wait">
        <CategoryPanel
          key={activeCategory}
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={panelVariants}
        >
          <CategoryDesc>{activeCat.desc}</CategoryDesc>

          <InputRow>
            <Input
              type="text"
              placeholder={activeCat.placeholder}
              value={inputValues[activeCategory]}
              onChange={e => setInputValues(prev => ({ ...prev, [activeCategory]: e.target.value }))}
              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addItem(activeCategory); } }}
            />
            <AddButton type="button" onClick={() => addItem(activeCategory)}>
              Add
            </AddButton>
          </InputRow>

          <Divider />

          <ChipsArea>
            <AnimatePresence>
              {preferences[activeCategory].length > 0 ? (
                preferences[activeCategory].map(item => (
                  <Chip
                    key={item}
                    $bg={colors.bg}
                    $color={colors.text}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={chipVariants}
                    layout
                  >
                    {item}
                    <ChipRemove $color={colors.text} onClick={() => removeItem(activeCategory, item)}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </ChipRemove>
                  </Chip>
                ))
              ) : (
                <EmptyText>No items added yet</EmptyText>
              )}
            </AnimatePresence>
          </ChipsArea>

          <SaveBar>
            <SaveButton
              type="button"
              disabled={isSaving}
              onClick={handleSave}
            >
              {isSaving ? 'Saving...' : 'Save Preferences'}
            </SaveButton>
          </SaveBar>
        </CategoryPanel>
      </AnimatePresence>

      <AnimatePresence>
        {notification.show && (
          <Toast
            $type={notification.type}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={toastVariants}
          >
            {notification.text}
          </Toast>
        )}
      </AnimatePresence>
    </Page>
  );
};

export default EnhancedPreferences;
