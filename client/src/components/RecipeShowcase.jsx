import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Container = styled(motion.div)`
  padding: 40px;
  max-width: 600px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 24px;
  }
`;

const RecipeName = styled(motion.h1)`
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 32px;
  color: #1a1a2e;
  margin: 0 0 8px;
  letter-spacing: -0.02em;
  line-height: 1.15;
`;

const RecipeTagline = styled(motion.p)`
  font-size: 15px;
  color: #6b7280;
  margin: 0 0 24px;
  font-style: italic;
`;

const MetaRow = styled(motion.div)`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 32px;
`;

const MetaBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 100px;
  font-size: 13px;
  font-weight: 500;
  color: #6b7280;
  background: #f3f0eb;
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid #e8e2d9;
  margin: 0 0 28px;
`;

const SectionLabel = styled(motion.h3)`
  font-family: 'DM Sans', sans-serif;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #9ca3af;
  margin: 0 0 16px;
`;

const IngredientGrid = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 32px;
`;

const IngredientRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 6px 0;
  border-bottom: 1px dashed #e8e2d9;

  &:last-child { border-bottom: none; }
`;

const IngredientName = styled.span`
  font-size: 15px;
  color: #1a1a2e;
`;

const IngredientAmount = styled.span`
  font-size: 14px;
  color: #9ca3af;
  white-space: nowrap;
  margin-left: 16px;
`;

const StepsList = styled(motion.ol)`
  list-style: none;
  padding: 0;
  margin: 0 0 32px;
  counter-reset: step;
`;

const Step = styled(motion.li)`
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
  counter-increment: step;

  &:last-child { margin-bottom: 0; }

  &::before {
    content: counter(step);
    font-family: 'Playfair Display', Georgia, serif;
    font-size: 24px;
    color: #c45d3e;
    flex-shrink: 0;
    width: 32px;
    line-height: 1.2;
  }
`;

const StepText = styled.p`
  font-size: 15px;
  line-height: 1.65;
  color: #374151;
  margin: 0;
`;

const NutritionRow = styled(motion.div)`
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
  margin-bottom: 32px;
`;

const NutritionItem = styled.div`
  text-align: center;

  .value {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: 22px;
    color: #1a1a2e;
    display: block;
  }

  .label {
    font-size: 12px;
    color: #9ca3af;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
`;

const ActionRow = styled(motion.div)`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

const PrimaryButton = styled(motion.button)`
  padding: 12px 24px;
  border-radius: 100px;
  border: none;
  background: linear-gradient(135deg, #c45d3e, #a94b30);
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  font-family: 'DM Sans', sans-serif;

  &:disabled {
    opacity: 0.4;
    cursor: default;
  }
`;

const SecondaryButton = styled(motion.button)`
  padding: 12px 24px;
  border-radius: 100px;
  border: 1.5px solid #e8e2d9;
  background: transparent;
  color: #1a1a2e;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  font-family: 'DM Sans', sans-serif;
  transition: border-color 0.2s;

  &:hover { border-color: #c45d3e; color: #c45d3e; }
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 64px - 100px);
  text-align: center;
  color: #9ca3af;
  padding: 40px;

  h3 {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: 22px;
    color: #d1ccc3;
    margin: 0 0 8px;
    font-weight: 400;
  }

  p {
    font-size: 14px;
    margin: 0;
    color: #c5bfb6;
  }
`;

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const RecipeShowcase = ({ recipe, user, onSave }) => {
  if (!recipe) {
    return (
      <EmptyState>
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#d1ccc3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '16px' }}>
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" /><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
        </svg>
        <h3>Your recipe will appear here</h3>
        <p>Ask the chef to create something for you</p>
        <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', maxWidth: '280px' }}>
          {['Saves to your personal cookbook', 'Remembers dietary preferences', 'Add ingredients to shopping list'].map(f => (
            <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: '#9ca3af' }}>
              <span style={{ color: '#c45d3e', fontSize: '16px' }}>&#10003;</span>
              {f}
            </div>
          ))}
        </div>
      </EmptyState>
    );
  }

  return (
    <Container initial="hidden" animate="visible" variants={stagger}>
      <RecipeName variants={fadeUp}>{recipe.name}</RecipeName>
      {recipe.description && (
        <RecipeTagline variants={fadeUp}>{recipe.description}</RecipeTagline>
      )}

      <MetaRow variants={fadeUp}>
        {recipe.prepTime && <MetaBadge>{recipe.prepTime + (recipe.cookTime || 0)} min</MetaBadge>}
        {recipe.servings && <MetaBadge>{recipe.servings} servings</MetaBadge>}
        {recipe.difficulty && <MetaBadge>{recipe.difficulty}</MetaBadge>}
      </MetaRow>

      <Divider />

      <SectionLabel variants={fadeUp}>Ingredients</SectionLabel>
      <IngredientGrid variants={fadeUp}>
        {recipe.ingredients?.map((ing, i) => (
          <IngredientRow key={i}>
            <IngredientName>{typeof ing === 'string' ? ing : ing.ingredient}</IngredientName>
            <IngredientAmount>
              {typeof ing === 'string' ? '' : (ing.amount || '')}
            </IngredientAmount>
          </IngredientRow>
        ))}
      </IngredientGrid>

      <Divider />

      <SectionLabel variants={fadeUp}>Instructions</SectionLabel>
      <StepsList variants={stagger}>
        {recipe.instructions?.map((step, i) => (
          <Step key={i} variants={fadeUp}>
            <StepText>{step}</StepText>
          </Step>
        ))}
      </StepsList>

      {recipe.nutrition && (
        <>
          <Divider />
          <SectionLabel variants={fadeUp}>Nutrition per serving</SectionLabel>
          <NutritionRow variants={fadeUp}>
            {recipe.nutrition.calories != null && (
              <NutritionItem>
                <span className="value">{recipe.nutrition.calories}</span>
                <span className="label">Calories</span>
              </NutritionItem>
            )}
            {recipe.nutrition.protein != null && (
              <NutritionItem>
                <span className="value">{recipe.nutrition.protein}g</span>
                <span className="label">Protein</span>
              </NutritionItem>
            )}
            {recipe.nutrition.carbs != null && (
              <NutritionItem>
                <span className="value">{recipe.nutrition.carbs}g</span>
                <span className="label">Carbs</span>
              </NutritionItem>
            )}
            {recipe.nutrition.fat != null && (
              <NutritionItem>
                <span className="value">{recipe.nutrition.fat}g</span>
                <span className="label">Fat</span>
              </NutritionItem>
            )}
          </NutritionRow>
        </>
      )}

      <Divider />

      <ActionRow variants={fadeUp}>
        <PrimaryButton
          onClick={() => onSave && onSave(recipe)}
          disabled={!user}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          {user ? 'Save to collection' : 'Sign in to save'}
        </PrimaryButton>
        <SecondaryButton
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            const text = `${recipe.name}\n\nIngredients:\n${recipe.ingredients?.map(i => typeof i === 'string' ? `- ${i}` : `- ${i.amount} ${i.unit} ${i.ingredient}`).join('\n')}\n\nInstructions:\n${recipe.instructions?.map((s, i) => `${i + 1}. ${s}`).join('\n')}`;
            navigator.clipboard?.writeText(text);
          }}
        >
          Copy recipe
        </SecondaryButton>
      </ActionRow>
    </Container>
  );
};

export default RecipeShowcase;
