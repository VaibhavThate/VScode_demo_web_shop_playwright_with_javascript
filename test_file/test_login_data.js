export const loginData=[
  {
    "email": "kokan@gmail.com",
    "password": "Kokan@123",
    "expected": "successful"
  },
  {
    "email": "ok@gmail.com",
    "password": "Kokan@123",
    "expected": "invalid_email"
  },
  {
    "email": "kokan@gmail.com",
    "password": "Pass@123",
    "expected": "invalid_password"
  },
  {
    "email": "ok@gmail.com",
    "password": "Pass@123",
    "expected": "invalid_email_and_password"
  }
]