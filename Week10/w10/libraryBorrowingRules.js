function evaluateBorrowRequest({ membershipActive, bookAvailable, borrowedBooksCount }) {
  if (!membershipActive) {
    return 'Membership is not active';
  }

  if (!bookAvailable) {
    return 'Book is not available';
  }

  if (borrowedBooksCount >= 3) {
    return 'Borrowing limit reached';
  }

  return 'Borrowing allowed';
}

module.exports = {
  evaluateBorrowRequest,
};