import {
  BALANCE_OWES_YOU,
  BALANCE_YOU_OWE,
  TEXT_PRIMARY,
} from '../theme';

function formatMoney(n) {
  const v = Math.round(Math.abs(n) * 100) / 100;
  return v % 1 === 0 ? String(v) : v.toFixed(2);
}

export function balanceLabel(name, balance) {
  if (balance > 0) return `${name} owes you $${formatMoney(balance)}`;
  if (balance < 0) return `You owe ${name} $${formatMoney(balance)}`;
  return `You and ${name} are even`;
}

export function balanceColor(balance) {
  if (balance > 0) return BALANCE_OWES_YOU;
  if (balance < 0) return BALANCE_YOU_OWE;
  return TEXT_PRIMARY;
}
