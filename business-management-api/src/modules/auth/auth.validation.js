import Joi from 'joi';

export const registerOrganizationSchema = Joi.object({
  organizationName: Joi.string().min(2).max(200).required(),
  adminName: Joi.string().min(2).max(150).required(),
  adminEmail: Joi.string().email().required(),
  adminPassword: Joi.string().min(8).required(),
  phone: Joi.string().allow('', null),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

export const forgotPasswordSchema = Joi.object({
  email: Joi.string().email().required(),
});

export const resetPasswordSchema = Joi.object({
  token: Joi.string().required(),
  newPassword: Joi.string().min(8).required(),
});
