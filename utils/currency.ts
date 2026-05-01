/**
 * DummyJSON returns its prices in dollar.
 * I intend to use Paystack's test key to simulate a payment
 * So this file simply takes the dollar amount and transforms it into
 * a pseudo naira amount.
 * 
 * 9.99 for example would become 9,900 naira.
*/

import { APP_CONFIG } from '@/constants/config';

export const dummyDollarToNaira = (dollarPrice: number): number => {
  return dollarPrice * APP_CONFIG.DOLLAR_TO_NAIRA_MULTIPLIER;
};

export const formatNaira = (amount: number): string => {
  return `${APP_CONFIG.CURRENCY_SYMBOL}${amount.toLocaleString('en-NG', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
};

export const formatPrice = (dollarPrice: number): string => {
  const nairaPrice = dummyDollarToNaira(dollarPrice);
  return formatNaira(nairaPrice);
};
