export const checkoutData = {
    savedAddress: {
        street: 'Test street 200',
        city: 'London',
    },

    billingDetails: {
        country: 'Australia',
        countryCode: 'AU',
        postcode: '5000',
        houseNumber: '1',
    },

    bankTransfer: {
        method: 'Bank Transfer',
        bankName: 'Test Bank',
        accountName: 'Test Customer',
        accountNumber: '123456789',
    },

    buyNowPayLater: {
        method: 'Buy Now Pay Later',
        instalments: [3, 6, 9, 12],
    },

    giftCard: {
        method: 'Gift Card',
        cardNumber: '1234567890123456',
        validationCode: '1234',
    },

    paymentMethod: 'Cash on Delivery',
};

// Dummy credit card data for validation testing
export function createTestCard() {
    const year = new Date().getFullYear();

    return {
        number: '4242-4242-4242-4242',
        expiry: `12/${year + 2}`,
        cvv: '123',
        holder: 'Test Customer',
    };
}

export type TestCard = ReturnType<typeof createTestCard>;