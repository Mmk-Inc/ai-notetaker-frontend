import { SessionsData } from '~common/types/sessions';
import { api } from '~store/queries/index';

export const clientsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getSessions: builder.query<SessionsData[], { id: string, skip?: number, take?: number }>({
      query: ({ id, skip = 0, take = 10 }) => ({
        url: `sessions/client/${id}`,
        params: { skip, take },
      }),
      providesTags: ['Sessions'],
    }),
  }),
});

export const {
  useGetSessionsQuery,
} = clientsApi;
