// import { faker } from '@faker-js/faker';
const {faker} = require('@faker-js/faker');

const createRandomUser = () => {
  return {
    userId: faker.string.uuid(),
    username: faker.internet.username(),
    email: faker.internet.email(),
    avatar: faker.image.avatar(),
    password: faker.internet.password(),
    birthdate: faker.date.birthdate(),
    registeredAt: faker.date.past(),
  };
};

// // Generate an array of 10 random users
// const users = faker.helpers.multiple(createRandomUser, {
//   count: 10,
// });

console.log(createRandomUser());