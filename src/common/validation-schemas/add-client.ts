import * as Yup from 'yup';

const ClientValidationMessage = { REQUIRED: 'This field is required' };

const addClientSchema = Yup.object().shape({
  name: Yup.string()
    .required(ClientValidationMessage.REQUIRED),
});

export { addClientSchema };
