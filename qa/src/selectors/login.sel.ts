export const LoginSel = {
  email: 'input[name="email"], input[type="email"], input#email, input[id*="email" i]',
  password: 'input[name="password"], input[type="password"], input#password, input[id*="password" i]',
  btnRegister: 'button:has-text(/register/i), a:has-text(/register/i)',
  btnLogin: 'button:has-text(/log\s*in/i), input[type="submit"]',
};
