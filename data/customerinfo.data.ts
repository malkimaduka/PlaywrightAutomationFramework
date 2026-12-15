import { faker } from '@faker-js/faker';
import { CustomerInfo } from '../types/customerinfo.type';

export function getCustomerInfo(): CustomerInfo {
    return {
        title: 'Mr.',
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        emailAddress: `qa_${faker.string.uuid()}@example.com`,
        password: faker.internet.password(),
        date: '11',
        month: '11',
        year: '2015',
    };
}
