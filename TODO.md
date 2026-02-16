# Task: Implement Record Collection Modal

## Plan:

### 1. Add state for modal (isRecordModalOpen)
- [ ] Add `const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);` to the Collections component

### 2. Set up useForm hook
- [ ] Initialize useForm with initial values matching the Collection type
- [ ] Form fields: customer_name, customer_email, property_unit, invoice_number, collection_date, amount_collected, amount_expected, payment_method, status, collected_by

### 3. Create the modal component
- [ ] Use the existing Dialog components already imported
- [ ] Create form inside the modal with appropriate fields:
  - Customer name (text input)
  - Customer email (email input)
  - Property unit (text input)
  - Invoice number (text input)
  - Collection date (date input)
  - Amount collected (number input)
  - Amount expected (number input)
  - Payment method (select)
  - Status (select)
  - Collected by (text input)

### 4. Connect buttons to open modal
- [ ] Add onClick handler to the header "Record Collection" button
- [ ] Add onClick handler to the EmptyState "Record Collection" button
- [ ] Add close handler to modal

## Summary:
- File to edit: `resources/js/pages/Collections.tsx`
- All required imports are already present (useForm, Dialog components)
- Need to add state, form handling, and modal component
