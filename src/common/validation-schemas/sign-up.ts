import * as Yup from 'yup';

// const UserValidationMessage = {
//   REQUIRED: 'Це поле обовʼязкове',
//   INVALID_EMAIL: 'Не корректний email',
//   NAME_LENGTH: 'Імʼя не може бути більше 150 сиволів',
//   PASSWORD_MIN_LENGTH: `Мінімальна довжина паролю - 8 символів`,
//   PASSWORD_MAX_LENGTH: `Пароль не може бути більше 50 символів`,
//   PASSWORD_FORMAT: 'Пароль має складатися з латинських букв та включати хоча б один символ або цифру',
//   REPEAT_PASSWORD: 'Будь ласка, повторіть пароль',
//   PASSWORDS_NOT_MATCH: 'Паролі мають співпадати ',
//   AGREE_TERMS: 'Ви маєте погодитися з умовами використання сервісу',
// };

const UserValidationMessage = {
  REQUIRED: 'This field is required',
  INVALID_EMAIL: 'Email is invalid',
  NAME_LENGTH: 'Full name must not exceed 150 characters',
  PASSWORD_MIN_LENGTH: 'Password must be at least 8 characters',
  PASSWORD_MAX_LENGTH: 'Password must not exceed 50 characters',
  PASSWORD_FORMAT: 'Password must contain only latin, special characters or digits',
  REPEAT_PASSWORD: 'Please, repeat password',
  PASSWORDS_NOT_MATCH: 'Passwords must match ',
  AGREE_TERMS: 'You should agree with our terms in order to use the app',
};

const signUpSchema = Yup.object().shape({
  name: Yup.string()
    .required(UserValidationMessage.REQUIRED)
    .max(150, UserValidationMessage.NAME_LENGTH)
    .matches(
      /^\s*([a-zA-Z]+\s)*[a-zA-Z]*\s*$/,
      'Full name must contain only latin characters',
    )
    .trim(),
  email: Yup.string()
    .required(UserValidationMessage.REQUIRED)
    .email(UserValidationMessage.INVALID_EMAIL)
    .matches(/^[A-Za-z0-9.\-_]*@/, UserValidationMessage.INVALID_EMAIL)
    .matches(/@[A-Za-z0-9.\-_]*$/, UserValidationMessage.INVALID_EMAIL)
    .matches(/^[\S]{1,35}@/, UserValidationMessage.INVALID_EMAIL)
    .matches(/@[\S]{3,35}$/, UserValidationMessage.INVALID_EMAIL),
  password: Yup.string()
    .required(UserValidationMessage.REQUIRED)
    .min(8, UserValidationMessage.PASSWORD_MIN_LENGTH)
    .max(50, UserValidationMessage.PASSWORD_MAX_LENGTH)
    .matches(
      /^[A-Za-z0-9\s!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]+$/,
      UserValidationMessage.PASSWORD_FORMAT,
    ),
  repeatPassword: Yup.string()
    .required(UserValidationMessage.REPEAT_PASSWORD)
    .oneOf([Yup.ref('password'), ''], UserValidationMessage.PASSWORDS_NOT_MATCH),
  termsAndConditions: Yup.bool()
    .required(UserValidationMessage.AGREE_TERMS)
    .isTrue(UserValidationMessage.AGREE_TERMS),
});

export { signUpSchema };
