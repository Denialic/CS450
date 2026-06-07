# Week 10 Library Borrowing Rules Unit Tests

## What was tested

These tests cover the borrowing rules for a simple library system:

- A member must have an active membership.
- A book must be available.
- A member may have at most 3 borrowed books.
- Borrowing is allowed only when all three conditions are satisfied.
- The system should return one of the expected result messages.

## Testing framework

The tests use Node.js built-in test runner (`node:test`) with `assert/strict`.

The test file expects a placeholder `evaluateBorrowRequest` function signature, but it does not implement the real borrowing rules yet.

## Assumptions

- The decision function is expected to accept `membershipActive`, `bookAvailable`, and `borrowedBooksCount`.
- If more than one rule fails, the result message should report the first failing rule in this order: membership status, book availability, borrowing limit.
- The result is a plain string message.