import { ApiPath } from '~common/enums/api/auth-api-path.enum';
import {
  CreateClientRequestData,
  CreateClientResponseData,
  ResponseClient,
  UpdateClientRequestData,
} from '~common/types/clients';
import { api } from '~store/queries/index';

export const clientsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getClients: builder.query<ResponseClient[], void>({
      query: () => 'clients',
      providesTags: ['Client'],
    }),
    createClient: builder.mutation<CreateClientResponseData, CreateClientRequestData>({
      query: (credentials) => ({
        url: `${ApiPath.CLIENTS}`,
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['Client'],
    }),
    getClientById: builder.query<ResponseClient, string>({
      query: (id) => `clients/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Client', id }],
    }),
    updateClient: builder.mutation<ResponseClient, { id: string; data: UpdateClientRequestData }>({
      query: ({ id, data }) => ({
        url: `clients/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Client', id },
        'Client',
      ],
    }),
    deleteClient: builder.mutation<ResponseClient, string>({
      query: (id) => ({
        url: `clients/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Client'],
    }),
  }),
});

export const {
  useCreateClientMutation,
  useGetClientsQuery,
  useGetClientByIdQuery,
  useUpdateClientMutation,
  useDeleteClientMutation,
} = clientsApi;
