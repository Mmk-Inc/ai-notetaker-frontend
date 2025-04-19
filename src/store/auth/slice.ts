import { PayloadAction, createSlice } from '@reduxjs/toolkit';

import { AppRoute } from '~common/enums/app/app';

enum StorageKey {
  ACCESS_TOKEN = 'accessToken',
  REFRESH_TOKEN = 'refreshToken',
}

interface IUser {
  email: string
  name: string
}

type AuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  user: IUser | null
};

const initialState: AuthState = {
  accessToken: localStorage.getItem(StorageKey.ACCESS_TOKEN) || null,
  refreshToken: localStorage.getItem(StorageKey.REFRESH_TOKEN) || null,
  user: null,
};

const { reducer, actions } = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { accessToken, refreshToken } = action.payload;
      state.accessToken = accessToken;
      if (refreshToken) state.refreshToken = refreshToken;
    },
    logOut: (state, action: PayloadAction<AppRoute>) => {
      if (action.payload) {
        state.accessToken = null;
      }
    },
  },
});

export const { setCredentials, logOut } = actions;
export { reducer };
