// src/constants/screens.ts
export const Screens = {
  PHONE_NUMBER: 'PhoneNumber',
  OTP_VERIFICATION: 'OtpVerification',
} as const;

export type ScreenName = (typeof Screens)[keyof typeof Screens];
