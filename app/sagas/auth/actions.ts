// src/store/auth/actions.ts
import {
  REGISTER_REQUEST,
  REGISTER_SUCCESS,
  REGISTER_FAILURE,
  VERIFY_REQUEST,
  VERIFY_SUCCESS,
  VERIFY_FAILURE,
  RegisterPayload,
  RegisterResponse,
  VerifyPayload,
  VerifyResponse,
  RegisterRequestAction,
  RegisterSuccessAction,
  RegisterFailureAction,
  VerifyRequestAction,
  VerifySuccessAction,
  VerifyFailureAction,
} from './types';

export const registerRequest = (
  payload: RegisterPayload,
): RegisterRequestAction => ({
  type: REGISTER_REQUEST,
  payload,
});
export const registerSuccess = (
  payload: RegisterResponse,
): RegisterSuccessAction => ({
  type: REGISTER_SUCCESS,
  payload,
});
export const registerFailure = (message: string): RegisterFailureAction => ({
  type: REGISTER_FAILURE,
  payload: message,
});

export const verifyRequest = (payload: VerifyPayload): VerifyRequestAction => ({
  type: VERIFY_REQUEST,
  payload,
});
export const verifySuccess = (
  payload: VerifyResponse,
): VerifySuccessAction => ({
  type: VERIFY_SUCCESS,
  payload,
});
export const verifyFailure = (message: string): VerifyFailureAction => ({
  type: VERIFY_FAILURE,
  payload: message,
});
