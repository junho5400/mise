import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Helpers ────────────────────────────────────

const isExpired = (date) => {
  if (!date) return false;
  return new Date(date) < new Date(new Date().toDateString());
};

const isExpiringSoon = (date) => {
  if (!date) return false;
  const now = new Date(new Date().toDateString());
  const expiry = new Date(date);
  const diffDays = (expiry - now) / (1000 * 60 * 60 * 24);
  return diffDays >= 0 && diffDays <= 3;
};

const formatExpiry = (date) => {
  if (!date) return null;
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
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
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 40px;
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
`;

const ItemCount = styled.span`
  font-family: 'DM Sans', sans-serif;
  font-size: 13px;
  color: #9ca3af;
  margin-top: 12px;
  display: block;
`;

const ClearExpiredButton = styled.button`
  font-family: 'DM Sans', sans-serif;
  padding: 8px 16px;
  border: 1px solid #c45d3e;
  border-radius: 6px;
  background: #ffffff;
  color: #c45d3e;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.2s, color 0.2s;
  margin-top: 4px;

  &:hover {
    background: #c45d3e;
    color: #ffffff;
  }
`;

const AddForm = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 32px;
  flex-wrap: wrap;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const Input = styled.input`
  font-family: 'DM Sans', sans-serif;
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

const NameInput = styled(Input)`
  flex: 2;
  min-width: 160px;
`;

const SmallInput = styled(Input)`
  width: 70px;
  flex-shrink: 0;

  @media (max-width: 600px) {
    width: 100%;
  }
`;

const Select = styled.select`
  font-family: 'DM Sans', sans-serif;
  padding: 10px 14px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  font-size: 14px;
  color: #1a1a2e;
  background: #ffffff;
  outline: none;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 32px;

  &:focus {
    border-color: #1a1a2e;
  }
`;

const DateInput = styled(Input)`
  width: 140px;
  flex-shrink: 0;

  @media (max-width: 600px) {
    width: 100%;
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

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid #e5e7eb;
  margin: 0 0 8px;
`;

const CategoryGroup = styled.div`
  margin-bottom: 24px;

  &:last-child {
    margin-bottom: 0;
  }
`;

const CategoryLabel = styled.div`
  font-family: 'DM Sans', sans-serif;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #9ca3af;
  padding: 8px 0;
`;

const ItemRow = styled(motion.div)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid #f3f4f6;
  gap: 12px;

  &:last-child {
    border-bottom: none;
  }
`;

const ItemInfo = styled.div`
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex: 1;
  min-width: 0;
`;

const ItemName = styled.span`
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #1a1a2e;
`;

const ItemQty = styled.span`
  font-family: 'DM Sans', sans-serif;
  font-size: 13px;
  color: #9ca3af;
`;

const ExpiryLabel = styled.span`
  font-family: 'DM Sans', sans-serif;
  font-size: 12px;
  font-weight: 500;
  color: ${props => props.$urgent ? '#c45d3e' : '#9ca3af'};
  white-space: nowrap;
`;

const DeleteButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 4px;
  border: none;
  background: transparent;
  color: #d1d5db;
  cursor: pointer;
  padding: 0;
  transition: color 0.15s;
  flex-shrink: 0;

  &:hover {
    color: #c45d3e;
  }
`;

const EmptyText = styled.p`
  font-family: 'DM Sans', sans-serif;
  color: #c0c0c0;
  font-size: 14px;
  margin: 0;
  padding: 24px 0;
  text-align: center;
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

// ─── Animation Variants ─────────────────────────

const itemVariants = {
  hidden: { opacity: 0, y: -4 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.2 } },
  exit: { opacity: 0, y: -4, transition: { duration: 0.12 } },
};

const toastVariants = {
  hidden: { opacity: 0, y: 20, x: '-50%' },
  visible: { opacity: 1, y: 0, x: '-50%', transition: { duration: 0.25 } },
  exit: { opacity: 0, y: 20, x: '-50%', transition: { duration: 0.2 } },
};

// ─── Category order for grouping ────────────────

const CATEGORY_ORDER = ['produce', 'dairy', 'meat', 'pantry', 'frozen', 'beverages', 'condiments', 'other'];

const CATEGORY_LABELS = {
  produce: 'Produce',
  dairy: 'Dairy',
  meat: 'Meat',
  pantry: 'Pantry',
  frozen: 'Frozen',
  beverages: 'Beverages',
  condiments: 'Condiments',
  other: 'Other',
};

// ─── Component ──────────────────────────────────

const Fridge = () => {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('');
  const [category, setCategory] = useState('produce');
  const [expiryDate, setExpiryDate] = useState('');
  const [notification, setNotification] = useState({ show: false, text: '', type: '' });

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await axios.get('/users/me/fridge');
      setItems(response.data.items || response.data || []);
    } catch {
      showNotification('Failed to load fridge items', 'error');
    }
  };

  const showNotification = (text, type) => {
    setNotification({ show: true, text, type });
    setTimeout(() => setNotification({ show: false, text: '', type: '' }), 3000);
  };

  const handleAdd = async () => {
    const trimmedName = name.trim();
    if (!trimmedName) return;

    try {
      const response = await axios.post('/users/me/fridge', {
        name: trimmedName,
        category,
        quantity: quantity ? Number(quantity) : undefined,
        unit: unit.trim() || undefined,
        expiryDate: expiryDate || undefined,
      });
      const updated = response.data.items || response.data;
      if (Array.isArray(updated)) {
        setItems(updated);
      } else {
        setItems(prev => [...prev, updated]);
      }
      setName('');
      setQuantity('');
      setUnit('');
      setExpiryDate('');
      showNotification('Added to fridge', 'success');
    } catch {
      showNotification('Failed to add item', 'error');
    }
  };

  const handleDelete = async (itemId) => {
    try {
      await axios.delete(`/users/me/fridge/${itemId}`);
      setItems(prev => prev.filter(i => (i._id || i.id) !== itemId));
    } catch {
      showNotification('Failed to remove item', 'error');
    }
  };

  const handleClearExpired = async () => {
    try {
      await axios.delete('/users/me/fridge/expired');
      setItems(prev => prev.filter(i => !isExpired(i.expiryDate)));
      showNotification('Expired items cleared', 'success');
    } catch {
      showNotification('Failed to clear expired items', 'error');
    }
  };

  const hasExpired = useMemo(() => items.some(i => isExpired(i.expiryDate)), [items]);

  // Group items by category
  const grouped = useMemo(() => {
    const groups = {};
    items.forEach(item => {
      const cat = (item.category || 'other').toLowerCase();
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(item);
    });
    return groups;
  }, [items]);

  // Categories that have items, in order
  const activeCategories = CATEGORY_ORDER.filter(cat => grouped[cat] && grouped[cat].length > 0);

  return (
    <Page>
      <PageHeader>
        <div>
          <PageTitle>My Fridge</PageTitle>
          <PageSubtitle>Keep track of what you have on hand</PageSubtitle>
          {items.length > 0 && <ItemCount>{items.length} item{items.length !== 1 ? 's' : ''}</ItemCount>}
        </div>
        {hasExpired && (
          <ClearExpiredButton onClick={handleClearExpired}>
            Clear Expired
          </ClearExpiredButton>
        )}
      </PageHeader>

      <AddForm>
        <NameInput
          type="text"
          placeholder="Item name"
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAdd(); } }}
        />
        <SmallInput
          type="number"
          placeholder="Qty"
          value={quantity}
          min="0"
          onChange={e => setQuantity(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAdd(); } }}
        />
        <SmallInput
          type="text"
          placeholder="Unit"
          value={unit}
          onChange={e => setUnit(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAdd(); } }}
        />
        <Select value={category} onChange={e => setCategory(e.target.value)}>
          {CATEGORY_ORDER.map(cat => (
            <option key={cat} value={cat}>{CATEGORY_LABELS[cat]}</option>
          ))}
        </Select>
        <DateInput
          type="date"
          value={expiryDate}
          onChange={e => setExpiryDate(e.target.value)}
        />
        <AddButton type="button" onClick={handleAdd} disabled={!name.trim()}>
          Add
        </AddButton>
      </AddForm>

      <Divider />

      {activeCategories.length > 0 ? (
        activeCategories.map(cat => (
          <CategoryGroup key={cat}>
            <CategoryLabel>{CATEGORY_LABELS[cat]}</CategoryLabel>
            <AnimatePresence>
              {grouped[cat].map(item => {
                const id = item._id || item.id;
                const expired = isExpired(item.expiryDate);
                const expiring = isExpiringSoon(item.expiryDate);
                return (
                  <ItemRow
                    key={id}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={itemVariants}
                    layout
                  >
                    <ItemInfo>
                      <ItemName>{item.name}</ItemName>
                      {(item.quantity || item.unit) && (
                        <ItemQty>
                          {item.quantity}{item.unit ? ` ${item.unit}` : ''}
                        </ItemQty>
                      )}
                    </ItemInfo>
                    {item.expiryDate && (
                      <ExpiryLabel $urgent={expired || expiring}>
                        {expired ? 'Expired' : formatExpiry(item.expiryDate)}
                      </ExpiryLabel>
                    )}
                    <DeleteButton onClick={() => handleDelete(id)} aria-label="Remove item">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </DeleteButton>
                  </ItemRow>
                );
              })}
            </AnimatePresence>
          </CategoryGroup>
        ))
      ) : (
        <EmptyText>Your fridge is empty. Add items above.</EmptyText>
      )}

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

export default Fridge;
