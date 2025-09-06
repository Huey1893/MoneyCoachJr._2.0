export interface Currency {
  code: string;
  name: string;
  symbol: string;
  symbolPosition: 'before' | 'after';
}

export const currencies: Currency[] = [
  { code: 'USD', name: 'Dollar', symbol: '$', symbolPosition: 'before' },
  { code: 'EUR', name: 'Euro', symbol: '€', symbolPosition: 'before' },
  { code: 'GBP', name: 'British Pound', symbol: '£', symbolPosition: 'before' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', symbolPosition: 'before' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', symbolPosition: 'before' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', symbolPosition: 'before' },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', symbolPosition: 'after' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', symbolPosition: 'before' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', symbolPosition: 'before' },
  { code: 'KRW', name: 'South Korean Won', symbol: '₩', symbolPosition: 'before' },
  { code: 'BRL', name: 'Brazilian Real', symbol: 'R$', symbolPosition: 'before' },
  { code: 'MXN', name: 'Mexican Peso', symbol: '$', symbolPosition: 'before' },
  { code: 'RUB', name: 'Russian Ruble', symbol: '₽', symbolPosition: 'after' },
  { code: 'ZAR', name: 'South African Rand', symbol: 'R', symbolPosition: 'before' },
  { code: 'SEK', name: 'Swedish Krona', symbol: 'kr', symbolPosition: 'after' },
  { code: 'NOK', name: 'Norwegian Krone', symbol: 'kr', symbolPosition: 'after' },
  { code: 'DKK', name: 'Danish Krone', symbol: 'kr', symbolPosition: 'after' },
  { code: 'PLN', name: 'Polish Złoty', symbol: 'zł', symbolPosition: 'after' },
  { code: 'CZK', name: 'Czech Koruna', symbol: 'Kč', symbolPosition: 'after' },
  { code: 'HUF', name: 'Hungarian Forint', symbol: 'Ft', symbolPosition: 'after' },
];

export function getCurrencyByCode(code: string): Currency | undefined {
  return currencies.find(currency => currency.code === code);
}

export function formatAmount(amount: number, currencyCode: string): string {
  const currency = getCurrencyByCode(currencyCode);
  if (!currency) {
    return amount.toFixed(2);
  }

  const formattedAmount = amount.toFixed(2);
  
  if (currency.symbolPosition === 'before') {
    return `${currency.symbol}${formattedAmount}`;
  } else {
    return `${formattedAmount} ${currency.symbol}`;
  }
}

export function getCurrencyInputPadding(currencyCode: string): string {
  const currency = getCurrencyByCode(currencyCode);
  if (!currency) {
    return 'pl-3';
  }

  if (currency.symbolPosition === 'before') {
    // Add padding for symbol on the left
    const symbolLength = currency.symbol.length;
    if (symbolLength === 1) return 'pl-8';
    if (symbolLength === 2) return 'pl-10';
    return 'pl-12';
  } else {
    // Symbol is after, so normal left padding
    return 'pl-3';
  }
}