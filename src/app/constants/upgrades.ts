import { Upgrade } from '../types/upgrade'

export const upgrades: Upgrade[] = [
    {
        name: 'Magic Wand',
        rate: 0.1,
        baseCost: 10,
        level: 0,
        description: 'A wand that can produce gold'
    },
    {
        name: 'Apprentice Wizard',
        rate: 1,
        baseCost: 100,
        level: 0,
        description: 'A novice wizard that can produce gold'
    },
    {
        name: 'Master Wizard',
        rate: 10,
        baseCost: 1000,
        level: 0,
        description: 'A master of the arcane arts that can produce more gold'
    },
    {
        name: 'Enchanted Tower',
        rate: 100,
        baseCost: 10000,
        level: 0,
        description: 'Empowers your spells (clicks) to produce more gold'
    },
    {
        name: 'Gold Dragon',
        rate: 1000,
        baseCost: 100000,
        level: 0,
        description: 'A legendary creature that produces gold from his hoard'
    }
]

export const startingGold = 0

export const startingClickPower = 1
