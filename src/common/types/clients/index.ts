export type ResponseClient = {
  id: string;
  name: string;
  _count: {
    sessions: number,
  },
  notes: string;
  sessions: { id: string; createdAt: string }[],
};

export type CreateClientRequestData = {
  name: string;
  notes?: string;
}

export type CreateClientResponseData = {
  id: string;
  name: string;
}

export interface UpdateClientRequestData {
  name?: string;
  notes?: string;
}
