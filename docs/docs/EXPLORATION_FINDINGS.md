# Saucedemo Application - Exploration Findings

## Application Overview
- **Name**: Swag Labs (saucedemo)
- **URL**: https://www.saucedemo.com
- **Type**: E-commerce demo application
- **Purpose**: Demo app for learning test automation

## Features Discovered

### 1. Authentication
- **Login Form**: Username and password fields
- **Test Users**: 6 user types with different behaviors
- **Public Credentials**: Displayed on login page (not secrets)
- **Session Management**: Login persistence, logout clears session

### 2. Product Catalog
- **Products**: 6 items available
  - Sauce Labs Backpack
  - Sauce Labs Bike Light
  - Sauce Labs Bolt T-Shirt
  - Sauce Labs Fleece Jacket
  - Sauce Labs Onesie
  - Test.allTheThings() T-Shirt (Red)
- **Sorting Options**: 
  - Name (A to Z)
  - Name (Z to A)
  - Price (low to high)
  - Price (high to low)
- **Product Details**: Images, descriptions, prices available

### 3. Shopping Cart
- **Add to Cart**: Button available on each product
- **Remove from Cart**: Delete items functionality
- **Cart Counter**: Displays number of items
- **Cart View**: Dedicated cart page showing all items
- **Cart Persistence**: Items retained during session

### 4. Checkout Flow
- **Step 1**: Billing Information
  - First Name field
  - Last Name field
  - Postal Code field
  - Continue button
- **Step 2**: Order Review
  - Item listing with prices
  - Subtotal, Tax, Total calculation
  - Finish button
- **Step 3**: Order Confirmation
  - Confirmation message displayed
  - Order completion confirmation

### 5. Navigation
- **Burger Menu**: Toggle menu
- **Cart Link**: Quick access to shopping cart
- **Logout**: Available in menu
- **Page Links**: Navigation between inventory and cart

## Test User Types

| User Type | Behavior | Status |
|-----------|----------|--------|
| standard_user | Normal functionality, works as expected | ✓ Working |
| locked_out_user | Login blocked with "user has been locked out" message | ✓ Blocked (expected) |
| problem_user | Has UI glitches and rendering issues | ✓ Logs in |
| performance_glitch_user | Slow page loads, may timeout | ✓ Slow (expected) |
| error_user | Displays errors during interactions | ✓ Shows errors |
| visual_user | Visual rendering differences for regression testing | ✓ Logs in |

## Observed Anomalies

1. **Console 401 Errors**: Appear during login (likely CDN resource loading)
2. **Performance Variance**: performance_glitch_user has significant delays
3. **Error Display**: error_user shows error messages (needs investigation)
4. **Visual Differences**: visual_user has intentional visual bugs for testing

## Critical User Journeys

### Journey 1: Happy Path - Complete Purchase
1. Navigate to login page
2. Enter standard_user credentials
3. View product catalog
4. Sort products (optional)
5. Add items to cart
6. View cart
7. Proceed to checkout
8. Enter billing information
9. Review order
10. Complete purchase
11. Confirm order completion
12. Logout

### Journey 2: Browse and Exit
1. Navigate to login page
2. Enter standard_user credentials
3. View product catalog
4. Sort/filter products
5. View product details (optional)
6. Logout without purchasing

### Journey 3: Cart Modification
1. Navigate to login page
2. Enter standard_user credentials
3. Add multiple items to cart
4. Navigate to cart
5. Remove specific item(s)
6. Verify cart total updates
7. Continue shopping or checkout

### Journey 4: Error Handling - Locked Account
1. Navigate to login page
2. Enter locked_out_user credentials
3. Verify error message displays
4. Enter valid credentials
5. Proceed to inventory

## Exploration Metadata

- **Exploration Date**: 2026-11-20
- **Tool Used**: Playwright (Python + async)
- **Browsers Tested**: Chromium
- **Data Collected**: Feature inventory, user behaviors, journey flows
- **Console Issues**: 401 errors during resource loading (non-blocking)

## Test Strategy Inputs

**User Decisions**:
- Automation Target: 80% automated, 20% manual
- Browsers: Chromium (primary), Firefox, WebKit, Mobile viewports
- Performance SLA: p95 < 2 seconds
- Accessibility: Basic checks (labels, contrast, focus)
- Visual Regression: Not implemented
- CI/CD: GitHub Actions
- Defect Tracker: Jira
- Environments: QA, Staging
- Non-Functional: Performance, Security, Accessibility, Compatibility, Reliability

