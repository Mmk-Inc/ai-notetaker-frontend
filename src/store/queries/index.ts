import {
  BaseQueryFn, FetchArgs, createApi, fetchBaseQuery,
} from '@reduxjs/toolkit/query/react';
import { Mutex } from 'async-mutex';

import { ApiPath } from '~common/enums/api/api';
import { AppRoute, StorageKey } from '~common/enums/app/app';
import { logOut, setCredentials } from '~store/auth/slice';
import { RootState } from '~store/store';

export type ErrorType = {
  data: {
    message: string;
  };
  status: number;
};

const mutex = new Mutex();
const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_SERVER_URL + '/api/v1',
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.accessToken;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
}) as BaseQueryFn<string | FetchArgs, unknown, ErrorType>;

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  ErrorType
> = async (args, api, extraOptions) => {
  await mutex.waitForUnlock();
  let result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    if (!mutex.isLocked()) {
      const release = await mutex.acquire();
      try {
        const refreshResult = await baseQuery(
          {
            url: ApiPath.REFRESH_TOKEN,
            method: 'POST',
            body: { refreshToken: (api.getState() as RootState).auth.refreshToken },
          },
          api,
          extraOptions,
        );

        if (refreshResult.data) {
          api.dispatch(setCredentials({ accessToken: refreshResult.data }));
          localStorage.setItem(StorageKey.ACCESS_TOKEN, refreshResult.data as string);

          result = await baseQuery(args, api, extraOptions);
        } else {
          api.dispatch(logOut(AppRoute.SIGN_IN));
        }
      } finally {
        release();
      }
    } else {
      await mutex.waitForUnlock();
      result = await baseQuery(args, api, extraOptions);
    }
  }
  return result;
};

export const api = createApi({
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    'User',
    'Client',
    'Sessions',
  ],
  endpoints: () => ({}),
});
