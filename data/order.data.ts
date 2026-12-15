import { ItemInfo, AddressInfo, ShippingInfo } from '../types/order.type';

export function getItemInfo(): ItemInfo {
    return {
        name: 'Faded Short Sleeves T-shirt',
        price: '$16.51',
        totalPrice: '$23.51',
    };
}

export function getAddressInfo(): AddressInfo {
    return {
        firstName: 'Jatin',
        lastName: 'Shharma',
        street: 'Jupiter C 304, Vasant Galaxy Bangur Nagar',
        city: 'Mumbai, Iowa 41002',
        country: 'United States',
        phone: '7045663552',
    };
}

export function getShippingInfo(): ShippingInfo {
    return {
        carrierName: 'My carrier',
        shippingCost: '$7.00',
    };
}
