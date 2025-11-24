// src/constants/screens.ts
export const Screens = {
  PHONE_NUMBER: 'PhoneNumber',
  OTP_VERIFICATION: 'OtpVerification',
  DASHBOARD: 'Dashboard',
  OPTIMISED_LIST: 'OptimisedFlatList',
  BASE_LIST: 'BaseLineFlatList',
} as const;

export type ScreenName = (typeof Screens)[keyof typeof Screens];
