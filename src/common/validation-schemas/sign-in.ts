import { i18n } from '@lingui/core';
import { t } from '@lingui/core/macro';
import * as Yup from 'yup';

const UserValidationMessage = {
  REQUIRED: () => i18n._(t`This field is required`),
  INVALID_EMAIL: () => i18n._(t`Email is invalid`),
  PASSWORD_MIN_LENGTH: () => i18n._(t`Password must be at least 8 characters`),
  PASSWORD_MAX_LENGTH: () => i18n._(t`Password must not exceed 50 characters`),
  PASSWORD_FORMAT: () => i18n._(t`Password must contain only latin, special characters or digits`),
};

const signInSchema = Yup.object().shape({
  email: Yup.string()
    .required(UserValidationMessage.REQUIRED())
    .email(UserValidationMessage.INVALID_EMAIL())
    .matches(/^[A-Za-z0-9.\-_]*@/, UserValidationMessage.INVALID_EMAIL())
    .matches(/@[A-Za-z0-9.\-_]*$/, UserValidationMessage.INVALID_EMAIL()),
  password: Yup.string()
    .required(UserValidationMessage.REQUIRED())
    .min(8, UserValidationMessage.PASSWORD_MIN_LENGTH())
    .max(50, UserValidationMessage.PASSWORD_MAX_LENGTH())
    .matches(
      /^[A-Za-z0-9\s!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]+$/,
      UserValidationMessage.PASSWORD_FORMAT(),
    ),
});

export { signInSchema };
