import { combineReducers, configureStore } from '@reduxjs/toolkit';

import { authMiddleware } from '~store/auth/middleware';
import { api } from '~store/queries';

import { auth } from './root-reducer';

const rootReducer = combineReducers({
  auth,
  [api.reducerPath]: api.reducer,
});

export const store = configureStore({
  reducer: rootReducer,
  // devTools: ENV.DEV,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware()
    .prepend(authMiddleware.middleware)
    .concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
