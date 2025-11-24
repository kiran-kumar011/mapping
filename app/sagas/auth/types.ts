// src/store/auth/types.ts
export interface User {
  id: string;
  phoneNumber: string;
  name?: string;
}

export interface RegisterPayload {
  phoneNumber: string;
  name?: string;
}

export interface RegisterResponse {
  user: User;
  tempToken: string; // used for OTP verification
}

export interface VerifyPayload {
  code: string;
  tempToken: string; // from register step
}

export interface VerifyResponse {
  user: User;
  accessToken: string;
}

export const REGISTER_REQUEST = 'auth/REGISTER_REQUEST';
export const REGISTER_SUCCESS = 'auth/REGISTER_SUCCESS';
export const REGISTER_FAILURE = 'auth/REGISTER_FAILURE';

export const VERIFY_REQUEST = 'auth/VERIFY_REQUEST';
export const VERIFY_SUCCESS = 'auth/VERIFY_SUCCESS';
export const VERIFY_FAILURE = 'auth/VERIFY_FAILURE';

export type RegisterRequestAction = {
  type: typeof REGISTER_REQUEST;
  payload: RegisterPayload;
};
export type RegisterSuccessAction = {
  type: typeof REGISTER_SUCCESS;
  payload: RegisterResponse;
};
export type RegisterFailureAction = {
  type: typeof REGISTER_FAILURE;
  payload: string;
};

export type VerifyRequestAction = {
  type: typeof VERIFY_REQUEST;
  payload: VerifyPayload;
};
export type VerifySuccessAction = {
  type: typeof VERIFY_SUCCESS;
  payload: VerifyResponse;
};
export type VerifyFailureAction = {
  type: typeof VERIFY_FAILURE;
  payload: string;
};

export type AuthActions =
  | RegisterRequestAction
  | RegisterSuccessAction
  | RegisterFailureAction
  | VerifyRequestAction
  | VerifySuccessAction
  | VerifyFailureAction;

export interface AuthState {
  loading: boolean;
  user?: User;
  tempToken?: string; // set after register
  accessToken?: string; // set after verify
  error?: string;
}
