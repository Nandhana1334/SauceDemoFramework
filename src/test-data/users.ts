export const users = {
  standard: {
    username: process.env.SAUCEDEMO_USERNAME ?? 'standard_user',
    password: process.env.SAUCEDEMO_PASSWORD ?? 'secret_sauce',
  },
  invalid: {
    username: 'invalid_user',
    password: 'wrong_password',
  },
  lockedOut: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
};

export const checkoutCustomer = {
  firstName: 'Taylor',
  lastName: 'Tester',
  postalCode: '10001',
};
