const test = require('node:test');
const assert = require('node:assert/strict');

const { evaluateBorrowRequest } = require('../libraryBorrowingRules');

test('allows borrowing for an active member with an available book and 0 borrowed books', () => {
  const result = evaluateBorrowRequest({
    membershipActive: true,
    bookAvailable: true,
    borrowedBooksCount: 0,
  });

  assert.equal(result, 'Borrowing allowed');
});

test('blocks borrowing when membership is inactive', () => {
  const result = evaluateBorrowRequest({
    membershipActive: false,
    bookAvailable: true,
    borrowedBooksCount: 0,
  });

  assert.equal(result, 'Membership is not active');
});

test('blocks borrowing when the book is unavailable', () => {
  const result = evaluateBorrowRequest({
    membershipActive: true,
    bookAvailable: false,
    borrowedBooksCount: 0,
  });

  assert.equal(result, 'Book is not available');
});

test('blocks borrowing when the member already has 3 borrowed books', () => {
  const result = evaluateBorrowRequest({
    membershipActive: true,
    bookAvailable: true,
    borrowedBooksCount: 3,
  });

  assert.equal(result, 'Borrowing limit reached');
});

test('allows borrowing for an active member with 2 borrowed books', () => {
  const result = evaluateBorrowRequest({
    membershipActive: true,
    bookAvailable: true,
    borrowedBooksCount: 2,
  });

  assert.equal(result, 'Borrowing allowed');
});

test('allows borrowing for an active member with 1 borrowed book', () => {
  const result = evaluateBorrowRequest({
    membershipActive: true,
    bookAvailable: true,
    borrowedBooksCount: 1,
  });

  assert.equal(result, 'Borrowing allowed');
});