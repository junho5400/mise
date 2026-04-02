import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const PageContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 30px;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 30px;

  h2 {
    color: #3d405b;
    font-size: 28px;
    margin-bottom: 10px;
  }

  p {
    color: #666;
    font-size: 16px;
  }
`;

const ListContainer = styled.div`
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  overflow: hidden;
`;

const ListItem = styled(motion.div)`
  display: flex;
  align-items: center;
  padding: 14px 20px;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f9f9f9;
  }

  &:last-child {
    border-bottom: none;
  }
`;

const Checkbox = styled.div`
  width: 22px;
  height: 22px;
  border-radius: 4px;
  border: 2px solid ${(props) => (props.$checked ? '#5cb85c' : '#ccc')};
  background-color: ${(props) => (props.$checked ? '#5cb85c' : 'transparent')};
  margin-right: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.2s;
  color: white;
  font-size: 14px;
`;

const ItemText = styled.span`
  flex: 1;
  font-size: 16px;
  text-decoration: ${(props) => (props.$checked ? 'line-through' : 'none')};
  color: ${(props) => (props.$checked ? '#999' : '#333')};
`;

const RecipeTag = styled.span`
  font-size: 12px;
  background-color: #e1f5fe;
  color: #3d405b;
  padding: 4px 10px;
  border-radius: 12px;
  margin-left: 10px;
`;

const RemoveButton = styled.button`
  background: none;
  border: none;
  color: #c0392b;
  cursor: pointer;
  font-size: 18px;
  padding: 4px 8px;
  margin-left: 8px;
  opacity: 0.6;
  transition: opacity 0.2s;

  &:hover {
    opacity: 1;
  }
`;

const ActionsBar = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 16px 20px;
  background-color: #f9f9f9;
  border-top: 1px solid #f0f0f0;
`;

const ActionButton = styled.button`
  background-color: ${(props) => (props.$variant === 'danger' ? '#c0392b' : '#c45d3e')};
  color: white;
  border: none;
  border-radius: 8px;
  padding: 10px 18px;
  font-size: 14px;
  cursor: pointer;
  font-weight: 500;

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #666;

  h3 {
    color: #3d405b;
    margin-bottom: 10px;
  }
`;

const ShoppingList = () => {
  const [list, setList] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchList = useCallback(async () => {
    try {
      const response = await axios.get('/shopping-list');
      setList(response.data);
    } catch {
      // Failed to fetch shopping list
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const handleToggle = async (itemId) => {
    try {
      const response = await axios.patch(`/shopping-list/item/${itemId}/toggle`);
      setList(response.data);
    } catch {
      // Failed to toggle item
    }
  };

  const handleRemove = async (itemId) => {
    try {
      const response = await axios.delete(`/shopping-list/item/${itemId}`);
      setList(response.data);
    } catch {
      // Failed to remove item
    }
  };

  const handleClearChecked = async () => {
    try {
      const response = await axios.delete('/shopping-list/checked');
      setList(response.data);
    } catch {
      // Failed to clear checked items
    }
  };

  if (isLoading) {
    return (
      <PageContainer>
        <Header>
          <h2>Shopping List</h2>
          <p>Loading...</p>
        </Header>
      </PageContainer>
    );
  }

  const items = list?.items || [];
  const checkedCount = items.filter((i) => i.checked).length;

  return (
    <PageContainer>
      <Header>
        <h2>Shopping List</h2>
        <p>
          {items.length === 0
            ? 'Add ingredients from your saved recipes'
            : `${items.length} items (${checkedCount} checked)`}
        </p>
      </Header>

      {items.length === 0 ? (
        <ListContainer>
          <EmptyState>
            <h3>Your shopping list is empty</h3>
            <p>Add ingredients from recipes in your saved collection.</p>
          </EmptyState>
        </ListContainer>
      ) : (
        <ListContainer>
          <AnimatePresence>
            {items.map((item) => (
              <ListItem
                key={item._id}
                onClick={() => handleToggle(item._id)}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
              >
                <Checkbox $checked={item.checked}>
                  {item.checked && '\u2713'}
                </Checkbox>
                <ItemText $checked={item.checked}>
                  {item.amount} {item.unit} {item.ingredient}
                </ItemText>
                {item.fromRecipe && <RecipeTag>{item.fromRecipe}</RecipeTag>}
                <RemoveButton
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemove(item._id);
                  }}
                  aria-label={`Remove ${item.ingredient}`}
                >
                  &times;
                </RemoveButton>
              </ListItem>
            ))}
          </AnimatePresence>

          {checkedCount > 0 && (
            <ActionsBar>
              <ActionButton $variant="danger" onClick={handleClearChecked}>
                Clear checked ({checkedCount})
              </ActionButton>
            </ActionsBar>
          )}
        </ListContainer>
      )}
    </PageContainer>
  );
};

export default ShoppingList;
