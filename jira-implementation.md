# Jira Implementation Notes

## Suggested Jira Project Setup
- Project Type: Software Project
- Template: Scrum or Kanban
- Project Name: Food Ordering Website Testing
- Issue Types: Epic, Story, Task, Bug

## Suggested Epic
- `EPC-1`: Food Ordering Website Testing

## Suggested Stories
- `ST-1`: Build responsive home page and food menu
- `ST-2`: Implement cart management and totals
- `ST-3`: Implement login validation
- `ST-4`: Implement order form validation
- `ST-5`: Improve mobile responsiveness

## Suggested Bugs
- `BUG-01`: Fix mobile layout break issue
- `BUG-02`: Fix missing mobile navigation menu
- `BUG-03`: Fix cart table overflow on small screens
- `BUG-04`: Fix order form input overflow
- `BUG-05`: Fix overlapping action buttons
- `BUG-06`: Reject invalid email input
- `BUG-07`: Block login with wrong password
- `BUG-08`: Reject weak passwords
- `BUG-09`: Prevent duplicate order submission
- `BUG-10`: Persist cart after refresh
- `BUG-11`: Sanitize XSS input
- `BUG-12`: Prevent negative quantity

## Suggested Jira Status Flow
1. To Do
2. In Progress
3. Testing
4. Done

## How To Use
1. Create a Jira software project.
2. Import the file `jira-issues.csv` using Jira CSV import.
3. Map columns:
   - `Issue Type` -> Issue Type
   - `Summary` -> Summary
   - `Description` -> Description
   - `Priority` -> Priority
   - `Labels` -> Labels
4. After import, assign issues and update their workflow status.
5. Add screenshots from website testing as attachments in Jira.
