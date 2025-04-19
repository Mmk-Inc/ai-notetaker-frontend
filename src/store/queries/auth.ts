import { ApiPath } from '~common/enums/enums';
import {
  SignInRequestData,
  SignInResponseData,
  SignUpRequestData,
  SignUpResponseData,
} from '~common/types/auth';

import { api } from './index';

// type ResetPasswordRequestData = {
//   id: string;
//   password: string;
// };

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    signIn: builder.mutation<SignInResponseData, SignInRequestData>({
      query: (credentials) => ({
        url: `${ApiPath.AUTH}${ApiPath.SIGN_IN}`,
        method: 'POST',
        body: credentials,
      }),
    }),
    signUp: builder.mutation<SignUpResponseData, SignUpRequestData>({
      query: (credentials) => ({
        url: `${ApiPath.AUTH}${ApiPath.SIGN_UP}`,
        method: 'POST',
        body: credentials,
      }),
    }),
    // forgotPassword: builder.mutation<void, string>({
    //   query: (email) => ({
    //     url: `${ApiPath.AUTH}/local${AuthApiPath.RESET_PASSWORD_REQUEST}/${email}`,
    //     method: 'POST',
    //   }),
    // }),
    // resetPassword: builder.mutation<void, ResetPasswordRequestData>({
    //   query: (payload) => ({
    //     url: `${ApiPath.AUTH}/local${AuthApiPath.RESET_PASSWORD}`,
    //     method: 'POST',
    //     contentType: ContentType.JSON,
    //     body: payload,
    //   }),
    // }),
  }),
});

export const {
  useSignInMutation,
  useSignUpMutation,
  // useForgotPasswordMutation,
  // useResetPasswordMutation,
} = authApi;
