export type SignInRequestData = {
  email: string;
  password: string;
};

export type SignInResponseData = {
  accessToken: string;
  refreshToken: string;
};

export type SignUpRequestData = {
  name: string;
  email: string;
  password: string;
  termsAndConditions?: boolean;
};

export type SignUpResponseData = {
  message: string;
};

export type UserData = {
  id: string;
  email: string;
  name: string;
}

export type UpdateUserData = Pick<UserData, 'name'>
