export function validateSplitBill({
  bill,
  myExpense,
  billNum,
  myNum,
  friendExpense,
}) {
  if (bill.trim() === '' || Number.isNaN(billNum) || billNum <= 0) {
    return {
      title: 'Invalid bill',
      message: 'Enter a valid total bill amount greater than zero.',
    };
  }
  if (myExpense.trim() === '' || Number.isNaN(myNum) || myNum < 0) {
    return {
      title: 'Invalid expense',
      message: 'Enter a valid amount for your expense (0 or more).',
    };
  }
  if (myNum > billNum) {
    return {
      title: 'Too high',
      message: 'Your expense cannot be greater than the total bill.',
    };
  }
  if (friendExpense < 0 || Number.isNaN(friendExpense)) {
    return {
      title: 'Invalid split',
      message: 'Friend expense cannot be negative. Check your numbers.',
    };
  }
  return null;
}
