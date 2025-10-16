import React from 'react'

export const Pizza = () => <div>🍕 Pizza</div>
export const Burger = () => <div>🍔 Burger</div>

export const FoodFactory = ({ type }) => {
    if (type === 'pizza') return <Pizza />
    if (type === 'burger') return <Burger />

    return <div>Unknown Food</div>
}
