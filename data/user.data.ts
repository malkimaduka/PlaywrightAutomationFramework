import { User } from '../types/user.type';
import { ENV } from '../config/env.config';
import { faker } from '@faker-js/faker';

export function getUserdata(): User {
    return {
        emailAddress: ENV.EMAIL,
        password: ENV.PASSWORD,
        fullName: ENV.USER_FULL_NAME,
    };
}
export function getUserWithInvalidPassword(): User {
    return {
        ...getUserdata(),
        password: `Invalid_${faker.string.alphanumeric(10)}`,
    };
}
export function getUserWithUnregisteredEmail(): User {
    return {
        ...getUserdata(),
        emailAddress: faker.internet.email(),
    };
}

export function getUserWithEmptyEmail(): User {
    return {
        ...getUserdata(),
        emailAddress: '',
    };
}

export function getUserWithEmptyPassword(): User {
    return {
        ...getUserdata(),
        password: '',
    };
}
