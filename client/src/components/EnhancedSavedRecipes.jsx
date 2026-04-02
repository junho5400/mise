import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import RecipeCard from './RecipeCard';

// ─── Styled Components ──────────────────────────────────────────────────────

const PageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 30px;
  font-family: 'DM Sans', sans-serif;
`;

const Header = styled.div`
  margin-bottom: 32px;
  display: flex;
  align-items: baseline;
  gap: 12px;
`;

const PageTitle = styled.h2`
  font-family: 'Playfair Display', serif;
  font-size: 32px;
  font-weight: 700;
  color: #1a1a2e;
  margin: 0;
`;

const CountBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  height: 28px;
  padding: 0 8px;
  border-radius: 100px;
  background-color: #c45d3e;
  color: #ffffff;
  font-family: 'DM Sans', sans-serif;
  font-size: 13px;
  font-weight: 600;
`;

const FilterBar = styled.div`
  background-color: #f9fafb;
  padding: 20px;
  border-radius: 16px;
  margin-bottom: 32px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
`;

const SearchInput = styled.input`
  padding: 10px 16px;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  background-color: #ffffff;
  flex: 1;
  min-width: 220px;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  color: #1a1a2e;
  outline: none;
  transition: border-color 0.2s;

  &::placeholder {
    color: #999;
  }

  &:focus {
    border-color: #c45d3e;
  }
`;

const FilterSelect = styled.select`
  padding: 10px 16px;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  background-color: #ffffff;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  color: #1a1a2e;
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s;

  &:focus {
    border-color: #c45d3e;
  }
`;

const ClearFiltersButton = styled(motion.button)`
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 10px 16px;
  font-family: 'DM Sans', sans-serif;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s;

  &:hover {
    border-color: #c45d3e;
    color: #c45d3e;
  }
`;

const RecipeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 80px 40px;
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  margin-top: 20px;

  h3 {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    color: #1a1a2e;
    margin-bottom: 12px;
  }

  p {
    font-family: 'DM Sans', sans-serif;
    color: #666;
    margin-bottom: 28px;
    font-size: 15px;
  }
`;

const CTAButton = styled(motion.button)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: 100px;
  font-family: 'DM Sans', sans-serif;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  background-color: #1a1a2e;
  color: #ffffff;
  transition: background-color 0.2s;

  &:hover {
    background-color: #2a2a3e;
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px;
`;

const Spinner = styled.div`
  width: 36px;
  height: 36px;
  border: 3px solid #e5e7eb;
  border-top: 3px solid #c45d3e;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin-bottom: 16px;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

// ─── Modal ──────────────────────────────────────────────────────────────────

const ModalOverlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;
`;

const ModalContent = styled(motion.div)`
  background-color: #ffffff;
  padding: 36px;
  border-radius: 16px;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: #e5e7eb;
    border-radius: 10px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #ccc;
  }
`;

const CloseButton = styled(motion.button)`
  position: absolute;
  top: 20px;
  right: 20px;
  background: none;
  border: none;
  font-size: 22px;
  cursor: pointer;
  color: #999;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f5f5f5;
    color: #1a1a2e;
  }
`;

const ModalTitle = styled.h2`
  font-family: 'Playfair Display', serif;
  font-size: 28px;
  font-weight: 700;
  color: #1a1a2e;
  margin: 0 0 20px 0;
  padding-right: 40px;
  line-height: 1.3;
`;

const ModalBadgeRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 28px;
`;

const ModalBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 100px;
  font-family: 'DM Sans', sans-serif;
  font-size: 13px;
  font-weight: 500;
  background-color: #f9fafb;
  color: #555;
  border: 1px solid #e5e7eb;
`;

const SectionTitle = styled.h3`
  font-family: 'DM Sans', sans-serif;
  font-size: 16px;
  font-weight: 600;
  color: #1a1a2e;
  margin: 0 0 16px 0;
`;

const Section = styled.div`
  margin-bottom: 28px;
`;

const IngredientGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 10px;
`;

const IngredientItem = styled.div`
  padding: 10px 14px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  color: #333;
`;

const InstructionList = styled.ol`
  padding-left: 0;
  list-style: none;
  counter-reset: step;
`;

const InstructionStep = styled.li`
  display: flex;
  gap: 14px;
  margin-bottom: 16px;
  line-height: 1.6;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  color: #333;

  &::before {
    counter-increment: step;
    content: counter(step);
    flex-shrink: 0;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background-color: #f9fafb;
    border: 1px solid #e5e7eb;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    font-size: 13px;
    color: #1a1a2e;
  }
`;

const NutritionBar = styled.div`
  display: flex;
  gap: 0;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  overflow: hidden;
`;

const NutritionCell = styled.div`
  flex: 1;
  padding: 14px 10px;
  text-align: center;
  font-family: 'DM Sans', sans-serif;
  border-right: 1px solid #e5e7eb;

  &:last-child {
    border-right: none;
  }

  span:first-child {
    display: block;
    font-size: 11px;
    color: #999;
    margin-bottom: 4px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  span:last-child {
    display: block;
    font-size: 16px;
    font-weight: 600;
    color: #1a1a2e;
  }
`;

const ModalActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid #e5e7eb;
`;

const ModalButton = styled(motion.button)`
  padding: 10px 20px;
  border-radius: 100px;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.85;
  }
`;

const RemoveButton = styled(ModalButton)`
  background-color: #c0392b;
  color: #ffffff;
`;

const ShoppingListButton = styled(ModalButton)`
  background-color: #5a7d6a;
  color: #ffffff;
`;

const CustomizeButton = styled(ModalButton)`
  background-color: #1a1a2e;
  color: #ffffff;
`;

// ─── Toast ──────────────────────────────────────────────────────────────────

const Toast = styled(motion.div)`
  position: fixed;
  bottom: 24px;
  right: 24px;
  padding: 14px 22px;
  border-radius: 12px;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  font-weight: 500;
  z-index: 1100;
  background-color: ${props => props.type === 'success' ? '#5a7d6a' : '#c0392b'};
  color: #ffffff;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
`;

// ─── Animation Variants ─────────────────────────────────────────────────────

const modalOverlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } }
};

const modalContentVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.35, type: 'spring', damping: 25, stiffness: 300 }
  },
  exit: {
    opacity: 0,
    y: 40,
    scale: 0.97,
    transition: { duration: 0.25 }
  }
};

const toastVariants = {
  hidden: { opacity: 0, x: 80 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, x: 80, transition: { duration: 0.25 } }
};

// ─── Main Component ─────────────────────────────────────────────────────────

const EnhancedSavedRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [notification, setNotification] = useState({ show: false, text: '', type: '' });

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('');
  const [cuisineFilter, setCuisineFilter] = useState('');
  const [sortOption, setSortOption] = useState('');

  const navigate = useNavigate();

  // Notifications
  const showNotification = useCallback((text, type) => {
    setNotification({ show: true, text, type });
    setTimeout(() => {
      setNotification({ show: false, text: '', type: '' });
    }, 4000);
  }, []);

  // Fetch saved recipes
  useEffect(() => {
    const fetchSavedRecipes = async () => {
      try {
        const response = await axios.get('/users/me/recipes');
        setRecipes(response.data);
        setFilteredRecipes(response.data);
      } catch (error) {
        console.error('Error fetching saved recipes:', error);
        showNotification('Failed to load recipes', 'error');
      } finally {
        setIsLoading(false);
      }
    };

    fetchSavedRecipes();
  }, [showNotification]);

  // Apply filters
  useEffect(() => {
    let filtered = [...recipes];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(recipe =>
        recipe.name.toLowerCase().includes(term) ||
        recipe.tags?.some(tag => tag.toLowerCase().includes(term)) ||
        recipe.ingredients?.some(ing => ing.ingredient?.toLowerCase().includes(term))
      );
    }

    if (difficultyFilter) {
      filtered = filtered.filter(recipe => recipe.difficulty === difficultyFilter);
    }

    if (cuisineFilter) {
      filtered = filtered.filter(recipe =>
        recipe.cuisine === cuisineFilter ||
        recipe.tags?.includes(cuisineFilter.toLowerCase())
      );
    }

    if (sortOption) {
      switch (sortOption) {
        case 'name_asc':
          filtered.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case 'name_desc':
          filtered.sort((a, b) => b.name.localeCompare(a.name));
          break;
        case 'calories_asc':
          filtered.sort((a, b) => (a.nutrition?.calories || 0) - (b.nutrition?.calories || 0));
          break;
        case 'calories_desc':
          filtered.sort((a, b) => (b.nutrition?.calories || 0) - (a.nutrition?.calories || 0));
          break;
        case 'protein_desc':
          filtered.sort((a, b) => (b.nutrition?.protein || 0) - (a.nutrition?.protein || 0));
          break;
        case 'time_asc':
          filtered.sort((a, b) => ((a.prepTime || 0) + (a.cookTime || 0)) - ((b.prepTime || 0) + (b.cookTime || 0)));
          break;
        default:
          break;
      }
    }

    setFilteredRecipes(filtered);
  }, [recipes, searchTerm, difficultyFilter, cuisineFilter, sortOption]);

  const clearFilters = () => {
    setSearchTerm('');
    setDifficultyFilter('');
    setCuisineFilter('');
    setSortOption('');
  };

  const uniqueCuisines = [...new Set(
    recipes.filter(r => r.cuisine).map(r => r.cuisine)
  )];

  const handleViewRecipe = (recipeId) => {
    const recipe = recipes.find(r => r._id === recipeId);
    setSelectedRecipe(recipe);
    setIsModalOpen(true);
  };

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedRecipe(null), 300);
  }, []);

  // Escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isModalOpen) {
        handleCloseModal();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, handleCloseModal]);

  const handleRemoveRecipe = async (recipeId) => {
    try {
      await axios.delete(`/users/me/recipes/${recipeId}`);
      setRecipes(prev => prev.filter(r => r._id !== recipeId));
      showNotification('Recipe removed', 'success');

      if (isModalOpen && selectedRecipe?._id === recipeId) {
        handleCloseModal();
      }
    } catch (error) {
      console.error('Error removing recipe:', error);
      showNotification('Failed to remove recipe', 'error');
    }
  };

  const handleAddToShoppingList = async (recipeId) => {
    try {
      await axios.post(`/shopping-list/recipe/${recipeId}`);
      showNotification('Added to shopping list', 'success');
    } catch (error) {
      console.error('Error adding to shopping list:', error);
      showNotification('Failed to add to shopping list', 'error');
    }
  };

  const handleCustomize = (recipe) => {
    handleCloseModal();
    navigate('/chat', {
      state: {
        initialMessage: `I'd like to cook ${recipe.name} again but with some modifications.`
      }
    });
  };

  const hasActiveFilters = searchTerm || difficultyFilter || cuisineFilter || sortOption;

  // ─── Loading ────────────────────────────────────────────────────────────────

  if (isLoading) {
    return (
      <PageContainer>
        <Header>
          <PageTitle>Saved Recipes</PageTitle>
        </Header>
        <LoadingContainer>
          <Spinner />
          <p style={{ color: '#999', fontFamily: "'DM Sans', sans-serif" }}>Loading recipes...</p>
        </LoadingContainer>
      </PageContainer>
    );
  }

  // ─── Empty state ────────────────────────────────────────────────────────────

  if (recipes.length === 0) {
    return (
      <PageContainer>
        <Header>
          <PageTitle>Saved Recipes</PageTitle>
        </Header>
        <EmptyState>
          <h3>No saved recipes yet</h3>
          <p>Chat with the assistant to discover recipes you can save here.</p>
          <CTAButton
            onClick={() => navigate('/chat')}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Start a conversation
          </CTAButton>
        </EmptyState>
      </PageContainer>
    );
  }

  // ─── Main render ────────────────────────────────────────────────────────────

  return (
    <PageContainer>
      <Header>
        <PageTitle>Saved Recipes</PageTitle>
        <CountBadge>{recipes.length}</CountBadge>
      </Header>

      <FilterBar>
        <SearchInput
          type="text"
          placeholder="Search by name, ingredient, or tag..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <FilterSelect
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
        >
          <option value="">All Difficulties</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </FilterSelect>

        <FilterSelect
          value={cuisineFilter}
          onChange={(e) => setCuisineFilter(e.target.value)}
        >
          <option value="">All Cuisines</option>
          {uniqueCuisines.map(cuisine => (
            <option key={cuisine} value={cuisine}>{cuisine}</option>
          ))}
        </FilterSelect>

        <FilterSelect
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="name_asc">Name (A-Z)</option>
          <option value="name_desc">Name (Z-A)</option>
          <option value="calories_asc">Calories (Low to High)</option>
          <option value="calories_desc">Calories (High to Low)</option>
          <option value="protein_desc">Protein (High to Low)</option>
          <option value="time_asc">Total Time (Quick First)</option>
        </FilterSelect>

        {hasActiveFilters && (
          <ClearFiltersButton
            onClick={clearFilters}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Clear Filters
          </ClearFiltersButton>
        )}
      </FilterBar>

      {filteredRecipes.length === 0 ? (
        <EmptyState>
          <h3>No matches found</h3>
          <p>Try adjusting your search or filters.</p>
          <CTAButton
            onClick={clearFilters}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Clear Filters
          </CTAButton>
        </EmptyState>
      ) : (
        <RecipeGrid>
          {filteredRecipes.map((recipe, index) => (
            <RecipeCard
              key={recipe._id}
              recipe={recipe}
              onView={handleViewRecipe}
              delay={index * 0.05}
            />
          ))}
        </RecipeGrid>
      )}

      {/* ─── Recipe Detail Modal ──────────────────────────────────────── */}
      <AnimatePresence>
        {isModalOpen && selectedRecipe && (
          <ModalOverlay
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={modalOverlayVariants}
            onClick={handleCloseModal}
          >
            <ModalContent
              variants={modalContentVariants}
              onClick={(e) => e.stopPropagation()}
            >
              <CloseButton
                onClick={handleCloseModal}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                ×
              </CloseButton>

              <ModalTitle>{selectedRecipe.name}</ModalTitle>

              <ModalBadgeRow>
                <ModalBadge>Prep: {selectedRecipe.prepTime} min</ModalBadge>
                <ModalBadge>Cook: {selectedRecipe.cookTime} min</ModalBadge>
                <ModalBadge>{selectedRecipe.servings} servings</ModalBadge>
                <ModalBadge style={{ textTransform: 'capitalize' }}>{selectedRecipe.difficulty}</ModalBadge>
              </ModalBadgeRow>

              <Section>
                <SectionTitle>Ingredients</SectionTitle>
                <IngredientGrid>
                  {selectedRecipe.ingredients?.map((ingredient, index) => (
                    <IngredientItem key={index}>
                      {ingredient.amount} {ingredient.unit} {ingredient.ingredient}
                    </IngredientItem>
                  ))}
                </IngredientGrid>
              </Section>

              <Section>
                <SectionTitle>Instructions</SectionTitle>
                <InstructionList>
                  {selectedRecipe.instructions?.map((step, index) => (
                    <InstructionStep key={index}>{step}</InstructionStep>
                  ))}
                </InstructionList>
              </Section>

              <Section>
                <SectionTitle>Nutrition</SectionTitle>
                <NutritionBar>
                  <NutritionCell>
                    <span>Calories</span>
                    <span>{selectedRecipe.nutrition?.calories || '--'}</span>
                  </NutritionCell>
                  <NutritionCell>
                    <span>Protein</span>
                    <span>{selectedRecipe.nutrition?.protein ? `${selectedRecipe.nutrition.protein}g` : '--'}</span>
                  </NutritionCell>
                  <NutritionCell>
                    <span>Carbs</span>
                    <span>{selectedRecipe.nutrition?.carbs ? `${selectedRecipe.nutrition.carbs}g` : '--'}</span>
                  </NutritionCell>
                  <NutritionCell>
                    <span>Fat</span>
                    <span>{selectedRecipe.nutrition?.fat ? `${selectedRecipe.nutrition.fat}g` : '--'}</span>
                  </NutritionCell>
                  <NutritionCell>
                    <span>Fiber</span>
                    <span>{selectedRecipe.nutrition?.fiber ? `${selectedRecipe.nutrition.fiber}g` : '--'}</span>
                  </NutritionCell>
                </NutritionBar>
              </Section>

              <ModalActions>
                <RemoveButton
                  onClick={() => handleRemoveRecipe(selectedRecipe._id)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Remove
                </RemoveButton>
                <ShoppingListButton
                  onClick={() => handleAddToShoppingList(selectedRecipe._id)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Add to Shopping List
                </ShoppingListButton>
                <CustomizeButton
                  onClick={() => handleCustomize(selectedRecipe)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Customize
                </CustomizeButton>
              </ModalActions>
            </ModalContent>
          </ModalOverlay>
        )}
      </AnimatePresence>

      {/* ─── Toast Notifications ──────────────────────────────────────── */}
      <AnimatePresence>
        {notification.show && (
          <Toast
            type={notification.type}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={toastVariants}
          >
            {notification.text}
          </Toast>
        )}
      </AnimatePresence>
    </PageContainer>
  );
};

export default EnhancedSavedRecipes;
