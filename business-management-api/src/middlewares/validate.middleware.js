import { ApiError } from '../utils/apiError.js';

/**
 * Usage: validate(schema) where schema is a Joi schema.
 * Validates req.body and replaces it with the sanitized value.
 */
export const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });

  if (error) {
    const messages = error.details.map((d) => d.message);
    throw new ApiError(422, 'Validation failed', messages);
  }

  req.body = value;
  next();
};
