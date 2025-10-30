export const validContactData = {
  edge: {
    firstName: 'Ravi',
    lastName: 'Kumar',
    email: 'ravi.edge@example.com',
    phone: '9876543210',
    message: 'Interested in the Edge platform demo.',
  },
  hedwig: {
    firstName: 'Sneha',
    lastName: 'Patil',
    email: 'sneha.hedwig@example.com',
    phone: '8765432109',
    message: 'Need more info about Hedwig platform.',
  },
  cube: {
    firstName: 'Arjun',
    lastName: 'Shetty',
    email: 'arjun.cube@example.com',
    phone: '9123456780',
    message: 'Would like to explore Cube AdTech solution.',
  },
};

export const invalidContactData = {
  firstName: "Tej",
  lastName: "Wrong",
  email: "wrongmail@", // invalid email
  phone: "123",        // numeric but invalid
  message: "Testing invalid input"
};


