export function formatMoney(amountCents) {
    const priceCents = (amountCents / 100).toFixed(2)
    return priceCents < 0 ? `-$${(priceCents * -1).toFixed(2)}` : `$${priceCents}`;
}