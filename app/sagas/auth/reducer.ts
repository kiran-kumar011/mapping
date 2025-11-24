import {
  AuthState,
  AuthActions,
  REGISTER_REQUEST,
  REGISTER_SUCCESS,
  REGISTER_FAILURE,
  VERIFY_REQUEST,
  VERIFY_SUCCESS,
  VERIFY_FAILURE,
} from './types';

const initialState: AuthState = { loading: false };

export default function authReducer(
  state = initialState,
  action: AuthActions,
): AuthState {
  switch (action.type) {
    case REGISTER_REQUEST:
    case VERIFY_REQUEST:
      return { ...state, loading: true, error: undefined };

    case REGISTER_SUCCESS:
      return {
        ...state,
        loading: false,
        user: action.payload.user,
        tempToken: action.payload.tempToken,
      };

    case VERIFY_SUCCESS:
      return {
        ...state,
        loading: false,
        user: action.payload.user,
        accessToken: action.payload.accessToken,
        tempToken: undefined,
      };

    case REGISTER_FAILURE:
    case VERIFY_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}
