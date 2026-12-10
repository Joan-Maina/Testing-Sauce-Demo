This documents records all bugs found. For each defect you will find, include:

- **Title:** A short description of the problem.
- **Steps to reproduce:** Exactly how to make the problem happen.
- **Expected result:** What should happen.
- **Actual result:** What actually happens.
- **Test:** Which test exposes the defect and where it fails.

### Bug-001: Log in page is not responsive
**Steps to reproduce**
1. Navigate to the log in page
2. Reduce the size of your screen
3. Observe what happens to the web page

**Expected result:**
The web page should be responsive and adjustt to different screen sizes

**Actual result:**
The web page does not adjust to the different user's screen, it is not responsive

**Test:**
N/A

### Bug-002: Items in the cart persist with different user log in
**Steps to reproduce**
1. Log in
2. Add an item to cart
3. Log out and log in using a different user on the same browser
4. Check the cart

**Expected result:**
The cart should clear for a different user

**Actual result:**
The cart items entered by the first user persists

**Test:**
N/A

### Bug-003: Problem_user is unable to enter last name
**Steps to reproduce**
1. Log in using problem_user
2. Add an item to cart
3. Click on cart icon at the top right
4. Click on checkout button
5. Try to enter last name

**Expected result:**
User should be able to enter last name 

**Actual result:**
The last name typed does not enter in the last name input field

**Test:**
Part C

### Bug-003: Problem_user views similar images on different products
**Steps to reproduce**
1. Log in using problem_user
2. Check items available to add to cart

**Expected result:**
Each item should have a unique image
**Actual result:**
Images on different products look similar
**Test:**
Part C
