// src/store/auth/sagas.ts
import { call, put, takeLatest } from 'redux-saga/effects';
import api from '../../api/api';
import {
  REGISTER_REQUEST,
  VERIFY_REQUEST,
  RegisterRequestAction,
  VerifyRequestAction,
} from './types';
import {
  registerSuccess,
  registerFailure,
  verifySuccess,
  verifyFailure,
} from './actions';

// POST /auth/register
function* registerSaga(action: RegisterRequestAction) {
  try {
    const res: { user: any; tempToken: string } = yield call(
      api.post<typeof res, typeof action.payload>,
      '/auth/register',
      action.payload,
    );
    yield put(registerSuccess(res));
  } catch (e: any) {
    yield put(
      registerFailure(
        e?.response?.data?.message ?? e?.message ?? 'Register failed',
      ),
    );
  }
}

// POST /auth/verify
function* verifySaga(action: VerifyRequestAction) {
  try {
    const res: { user: any; accessToken: string } = yield call(
      api.post<typeof res, typeof action.payload>,
      '/auth/verify',
      action.payload,
    );
    yield put(verifySuccess(res));
    // Optionally: persist accessToken via SecureStore/AsyncStorage here
  } catch (e: any) {
    yield put(
      verifyFailure(
        e?.response?.data?.message ?? e?.message ?? 'Verify failed',
      ),
    );
  }
}

export default function* authWatcher() {
  yield takeLatest(REGISTER_REQUEST, registerSaga);
  yield takeLatest(VERIFY_REQUEST, verifySaga);
}
