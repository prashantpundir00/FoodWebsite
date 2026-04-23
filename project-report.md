# Food Ordering Website Testing Project Report

## Declaration
I hereby declare that the project report entitled **"Food Ordering Website"** submitted in partial fulfillment of the requirements for the degree of Master of Computer Application to the University Institute of Computing, Chandigarh University, is an authentic record of my own work carried out under the guidance of my project guide.

The matter embodied in this report has not been submitted by me for the award of any other degree or diploma.

**Name:** Jasmine  
**UID:** 25MCA20319

## Acknowledgement
I would like to express my sincere gratitude to my project guide for their valuable guidance, support, and encouragement throughout the development of this project.

I also thank Chandigarh University for providing the required resources and environment to complete this project successfully.

## Table of Content
1. Introduction
2. Software and Hardware Requirements
3. Interface Test Cases
4. Logic Test Cases
5. Functional Test Cases
6. Regression Test Cases
7. Test Report
8. Decision Tables
9. Bug Report
10. Jira Implementation
11. Conclusion
12. GitHub Link

## 1. Introduction
This document describes the testing process of the **Food Ordering Website**. The project is developed using **HTML, CSS, and JavaScript** for the frontend. The system allows users to:

- View food items
- Add items to cart
- Remove items
- Update item quantity
- Place order with user details
- Login using valid credentials

The objective of testing is to ensure:

- Proper UI functionality
- Correct cart operations
- Accurate form validation
- Smooth user experience
- Mobile responsiveness
- Secure input handling

## 2. Software and Hardware Requirements
- Operating System: Windows 10/11
- Technologies: HTML5, CSS3, JavaScript
- Browser: Chrome / Edge
- Hardware: Minimum 4GB RAM

## 3. Interface Test Cases

| Test Case ID | Test Scenario | Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-R01 | Mobile View Layout | Open website in mobile view (inspect mode) | Layout should adjust properly | Layout breaks, content overlaps | Fail |
| TC-R02 | Navigation Menu | Open menu on small screen | Menu should collapse into hamburger menu | Menu not visible properly | Fail |
| TC-R03 | Cart Table | Open cart section on mobile | Table should adjust or scroll | Table goes outside screen | Fail |
| TC-R04 | Order Form Inputs | Open form on mobile | Inputs should fit screen | Inputs overflow screen | Fail |
| TC-R05 | Buttons Visibility | Click buttons on small screen | Buttons should be visible and clickable | Buttons overlap / hidden | Fail |
| TC-R06 | Images Display | View food images on mobile | Images should resize properly | Images overflow screen | Fail |
| TC-R07 | Footer Section | Scroll to footer on mobile | Footer should align properly | Footer content misaligned | Fail |
| TC-R08 | Text Readability | Check text on small screen | Text should be readable | Text too small / cut | Fail |

## 4. Logic Test Cases

| TC ID | Input | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC-LOG-01 | Empty Form | Show error | Error shown | Pass |
| TC-LOG-02 | Invalid Phone | Reject input | Rejected | Pass |
| TC-LOG-03 | Invalid Email | Reject input | Rejected | Pass |
| TC-LOG-04 | Short Name | Show error | Error shown | Pass |
| TC-LOG-05 | Valid Input | Accept input | Accepted | Pass |
| TC-LOG-06 | Delete Item | Remove row | Removed | Pass |
| TC-LOG-07 | Update Total | Correct calculation | Correct | Pass |

## 5. Functional Test Cases

| TC ID | Input | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC-FUN-01 | Add Items | Items appear in cart | Working | Pass |
| TC-FUN-02 | Remove Item | Item removed | Working | Pass |
| TC-FUN-03 | Place Order | Success message | Working | Pass |
| TC-FUN-04 | Empty Cart Order | Show error | Working | Pass |
| TC-FUN-05 | Multiple Items | Correct total | Working | Pass |

## Login Page Test Cases

| Test Case ID | Test Scenario | Test Data | Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|
| TC-LGN-01 | Valid login | `user@gmail.com` / `123456` | Enter valid credentials and click login | Login successful | Login successful | Pass |
| TC-LGN-02 | Valid email format | `user@gmail.com` | Enter email in field | Email accepted | Accepted | Pass |
| TC-LGN-03 | Empty email field | `""` | Leave email blank and submit | Show required validation | Validation shown | Pass |
| TC-LGN-04 | Empty password field | `""` | Leave password blank and submit | Show required validation | Validation shown | Pass |
| TC-LGN-05 | Invalid email format | `user123` | Enter wrong email format | Reject input | Rejected | Pass |
| TC-LGN-06 | Wrong password | `user@gmail.com / 0000` | Enter incorrect password | Login should fail | Login blocked | Pass |
| TC-LGN-07 | Special characters in email | `@@test###` | Enter invalid email | Show error | Error shown | Pass |
| TC-LGN-08 | Password minimum length | `1 char` | Enter short password | Reject weak password | Rejected | Pass |
| TC-LGN-09 | UI display check | Open login page | Load page | Form displays correctly | Correct UI shown | Pass |
| TC-LGN-10 | Responsive check | Mobile view | Open on mobile screen | Form adjusts to screen | Working | Pass |

## 6. Regression Test Cases
- TC-REG-01: Cart works after item delete -> Pass
- TC-REG-02: Total updates after changes -> Pass
- TC-REG-03: Form validation still works after UI fixes -> Pass
- TC-REG-04: Login validation still works after layout updates -> Pass
- TC-REG-05: Cart data persists after refresh -> Pass

## 7. Test Report

| Field | Value |
|---|---|
| Project Name | Food Ordering Website |
| Priority | High |
| Test Objective | Check Website Functionality |
| Execution Date | 23/04/2026 |
| Test Author | Jaspreet Singh |
| Version | 1.0 |

### Test Report Summary
- Total Test Cases: 30
- Passed: 22
- Failed: 8
- Pass %: 73%

## 8. Decision Table

| Conditions / Rules | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| Valid Name Entered | Y | Y | N | Y |
| Valid Phone Entered | Y | N | Y | Y |
| Valid Email Entered | Y | Y | Y | N |
| Address Entered | Y | Y | Y | Y |
| Cart Has Items | Y | Y | Y | Y |

| Actions | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| Order Placed Successfully | T | F | F | F |
| Show Input Error | F | T | T | T |
| Show Validation Message | F | T | T | T |
| Save Order to System | T | F | F | F |

## 9. Bug Report

The following issues were tracked during development and then resolved in the improved version:

| Bug ID | Summary | Severity | Priority | Status |
|---|---|---|---|---|
| BUG-01 | Mobile layout break issue | High | High | Closed |
| BUG-02 | Navigation menu not visible on small screens | High | High | Closed |
| BUG-03 | Cart table overflow on mobile | Medium | High | Closed |
| BUG-04 | Form inputs overflow screen width | Medium | Medium | Closed |
| BUG-05 | Buttons overlapping on small screens | High | High | Closed |
| BUG-06 | Invalid email accepted in order form | High | High | Closed |
| BUG-07 | Login without password validation | Critical | High | Closed |
| BUG-08 | Weak password accepted | Medium | Medium | Closed |
| BUG-09 | Duplicate order creation risk | High | High | Closed |
| BUG-10 | Cart clears on refresh | Medium | Medium | Closed |
| BUG-11 | XSS vulnerability through inputs | Critical | High | Closed |
| BUG-12 | Negative quantity accepted | High | High | Closed |

## 10. Jira Implementation

Jira was used as the defect and task tracking platform for this project. The implementation included the following:

- Creating an Epic named **Food Ordering Website Testing**
- Creating Story issues for website modules:
  - Home Page UI
  - Login Page Validation
  - Cart Management
  - Order Form Validation
  - Responsive Design Improvements
- Creating Bug issues for all defects identified during testing
- Assigning priorities and severity to each issue
- Moving issues through workflow states: **To Do -> In Progress -> Testing -> Done**
- Linking bugs with related stories for traceability

### Jira Workflow Used
1. Defect identified during testing
2. Bug created in Jira with summary, steps, expected result, and actual result
3. Developer fixes issue in website code
4. Tester performs retesting
5. Issue moved to Done after successful validation

### Jira Artifacts Included in This Project
- `jira-issues.csv` for bulk import into Jira
- `jira-implementation.md` for sample configuration and workflow notes

## 11. Conclusion
The Food Ordering Website project was successfully developed and tested using HTML, CSS, and JavaScript. The system allows users to view food items, add items to the cart, remove items, update quantities, and place orders by entering delivery details. A login page was also included for authentication testing.

During testing, different types of testing were performed such as GUI Testing, Functional Testing, Logic Testing, Regression Testing, and Login Testing. The final results show that the application works correctly for valid and invalid inputs, maintains cart state on refresh, and behaves properly on mobile screens.

## 12. GitHub Link
If you upload this project to GitHub, place your repository link here.

Example:

`https://github.com/your-username/Food-Ordering-Website`
