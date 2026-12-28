import { randomUUID } from 'node:crypto';

export function createCustomer() {
    const id = randomUUID().slice(0, 8);

    return {
        firstName: 'Avery',
        lastName: 'Tester',
        dob: '1995-06-15',
        country: 'Australia',
        postcode: '5000',
        houseNumber: '10',
        phone: '0491570006',
        email: `qa${id}${Date.now().toString(36)}@example.com`,
        password: `Qx7!${randomUUID().slice(0, 8)}aB2@`,
    };
}

export type Customer = ReturnType<typeof createCustomer>;