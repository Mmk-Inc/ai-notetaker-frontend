import { UpdateUserData, UserData } from '~common/types/auth';
import { api } from '~store/queries/index';

export const clientsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getUser: builder.query<UserData, void>({
      query: () => 'users/me',
      providesTags: ['User'],
    }),
    updateUser: builder.mutation<UserData, UpdateUserData>({
      query: (data) => ({
        url: 'users/me',
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['User'],
    }),
  }),
});

export const {
  useGetUserQuery,
  useUpdateUserMutation,
} = clientsApi;
