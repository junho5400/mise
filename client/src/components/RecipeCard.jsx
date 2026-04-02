import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Card = styled(motion.div)`
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  height: 100%;
  cursor: default;
  transition: box-shadow 0.3s ease, transform 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1);
  }
`;

const RecipeName = styled.h3`
  margin: 0 0 12px 0;
  font-family: 'Playfair Display', serif;
  font-size: 20px;
  font-weight: 600;
  color: #1a1a2e;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.3;
`;

const AccentLine = styled.div`
  width: 32px;
  height: 3px;
  border-radius: 2px;
  margin-bottom: 16px;
  background-color: ${props => {
    switch (props.difficulty) {
      case 'easy': return '#5a7d6a';
      case 'medium': return '#c45d3e';
      case 'hard': return '#c0392b';
      default: return '#e5e7eb';
    }
  }};
`;

const DifficultyBadge = styled.span`
  display: inline-block;
  padding: 4px 12px;
  border-radius: 100px;
  font-family: 'DM Sans', sans-serif;
  font-size: 12px;
  font-weight: 500;
  text-transform: capitalize;
  color: ${props => {
    switch (props.difficulty) {
      case 'easy': return '#5a7d6a';
      case 'medium': return '#c45d3e';
      case 'hard': return '#c0392b';
      default: return '#666';
    }
  }};
  background-color: ${props => {
    switch (props.difficulty) {
      case 'easy': return 'rgba(90, 125, 106, 0.1)';
      case 'medium': return 'rgba(196, 93, 62, 0.1)';
      case 'hard': return 'rgba(192, 57, 43, 0.1)';
      default: return '#f5f5f5';
    }
  }};
  margin-bottom: 16px;
`;

const MetadataRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  font-family: 'DM Sans', sans-serif;
  font-size: 13px;
  color: #666;
  margin-bottom: 12px;
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
`;

const NutritionRow = styled.div`
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
  padding: 12px;
  background-color: #f9fafb;
  border-radius: 10px;
`;

const NutritionItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  font-family: 'DM Sans', sans-serif;
  font-size: 12px;

  span:first-child {
    color: #999;
    margin-bottom: 2px;
  }

  span:last-child {
    font-weight: 600;
    color: #1a1a2e;
  }
`;

const CardActions = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: 16px;
`;

const ViewButton = styled(motion.button)`
  padding: 8px 20px;
  border-radius: 100px;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  background: transparent;
  color: #1a1a2e;
  border: 1.5px solid #1a1a2e;
  transition: background-color 0.2s, color 0.2s;

  &:hover {
    background-color: #1a1a2e;
    color: #ffffff;
  }
`;

const SaveButton = styled(motion.button)`
  padding: 8px 16px;
  border-radius: 100px;
  font-family: 'DM Sans', sans-serif;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  background: transparent;
  color: #5a7d6a;
  border: 1px solid #5a7d6a;
  transition: background-color 0.2s, color 0.2s;

  &:hover {
    background-color: #5a7d6a;
    color: #ffffff;
  }
`;

// Icons
const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const ServingsIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
  </svg>
);

// Animation variants
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut'
    }
  }
};

const RecipeCard = ({ recipe, onView, onSave, delay = 0 }) => {
  return (
    <Card
      initial="hidden"
      animate="visible"
      variants={cardVariants}
      transition={{ delay }}
    >
      <RecipeName>{recipe.name}</RecipeName>
      <AccentLine difficulty={recipe.difficulty} />
      <DifficultyBadge difficulty={recipe.difficulty}>
        {recipe.difficulty}
      </DifficultyBadge>

      <MetadataRow>
        <MetaItem>
          <ClockIcon />
          <span>{(recipe.prepTime || 0) + (recipe.cookTime || 0)} min</span>
        </MetaItem>
        <MetaItem>
          <ServingsIcon />
          <span>{recipe.servings} servings</span>
        </MetaItem>
      </MetadataRow>

      <NutritionRow>
        <NutritionItem>
          <span>Cal</span>
          <span>{recipe.nutrition?.calories || '--'}</span>
        </NutritionItem>
        <NutritionItem>
          <span>Protein</span>
          <span>{recipe.nutrition?.protein ? `${recipe.nutrition.protein}g` : '--'}</span>
        </NutritionItem>
        <NutritionItem>
          <span>Carbs</span>
          <span>{recipe.nutrition?.carbs ? `${recipe.nutrition.carbs}g` : '--'}</span>
        </NutritionItem>
      </NutritionRow>

      <CardActions>
        <ViewButton
          onClick={() => onView(recipe._id)}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          View Recipe
        </ViewButton>
        {onSave && (
          <SaveButton
            onClick={() => onSave(recipe)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Save
          </SaveButton>
        )}
      </CardActions>
    </Card>
  );
};

export default RecipeCard;
