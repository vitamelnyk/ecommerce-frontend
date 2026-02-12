import { it, expect, describe, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import { PaymentSummary } from './PaymentSummary';

vi.mock('axios')

describe('PaymentSummary component', () => {
    let loadCart;
    let paymentSummary;

    const orders = [
        {
            "id": "27cba69d-4c3d-4098-b42d-ac7fa62b7664",
            "orderTimeMs": 1723456800000,
            "totalCostCents": 3506,
            "products": [
                {
                    "productId": "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
                    "quantity": 1,
                    "estimatedDeliveryTimeMs": 1723716000000
                },
                {
                    "productId": "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
                    "quantity": 2,
                    "estimatedDeliveryTimeMs": 1723456800000
                }
            ],
            "createdAt": "2025-10-17T13:57:34.569Z",
            "updatedAt": "2025-10-17T13:57:34.569Z"
        },
        {
            "id": "b6b6c212-d30e-4d4a-805d-90b52ce6b37d",
            "orderTimeMs": 1718013600000,
            "totalCostCents": 4190,
            "products": [
                {
                    "productId": "15b6fc6f-327a-4ec4-896f-486349e85a3d",
                    "quantity": 2,
                    "estimatedDeliveryTimeMs": 1718618400000
                }
            ],
            "createdAt": "2025-10-17T13:57:34.570Z",
            "updatedAt": "2025-10-17T13:57:34.570Z"
        }
    ]

    beforeEach(() => {
        loadCart = vi.fn()

        paymentSummary = {
            totalItems: 3,
            productCostCents: 4275,
            shippingCostCents: 0,
            totalCostBeforeTaxCents: 4275,
            taxCents: 428,
            totalCostCents: 4703
        }

    })


    it('checking the dollar amount', () => {
        render(
            <MemoryRouter>
                <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
            </MemoryRouter>
        )

        const costCents = screen.getByTestId('items-summary');
        const shippingCost = screen.getByTestId('shipping-summary');
        const totalCost = screen.getByTestId('total-before-summary')
        const taxCents = screen.getByTestId('estimated-summary');
        const totalCostCents = screen.getByTestId('order-total-summary')

        expect(costCents).toHaveTextContent('$42.75');
        expect(shippingCost).toHaveTextContent('$0.00');
        expect(totalCost).toHaveTextContent('$42.75');
        expect(taxCents).toHaveTextContent('$4.28');
        expect(totalCostCents).toHaveTextContent('$47.03');

    });

    it('click the Place Order', async () => {
        render(
            <MemoryRouter>
                <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
            </MemoryRouter>
        )
        const user = userEvent.setup()

        const placeOrder = screen.getByTestId('place-order-button')
        await user.click(placeOrder)

    })
})