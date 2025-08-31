import { Upgrade } from '../types/upgrade'

export const upgrades: Upgrade[] = [
    {
        name: 'Magic Wand',
        rate: 0.1,
        baseCost: 10,
        level: 0,
        description: 'A wand that can produce gold',
        img: '/magic-wand-2.png'
    },
    {
        name: 'Apprentice Wizard',
        rate: 1,
        baseCost: 100,
        level: 0,
        description: 'A novice wizard that can produce gold',
        img: '/apprentice-2.png'
    },
    {
        name: 'Master Wizard',
        rate: 10,
        baseCost: 1000,
        level: 0,
        description: 'A master of the arcane arts that can produce more gold',
        img: '/master-wizard.png'
    },
    {
        name: 'Enchanted Tower',
        rate: 100,
        baseCost: 10000,
        level: 0,
        description: 'Empowers your spells (clicks) to produce more gold',
        img: '/wizard-tower.png'
    },
    {
        name: 'Gold Dragon',
        clickPower: 1000,
        baseCost: 100000,
        level: 0,
        description: 'A legendary creature that collects gold for his hoard',
        img: '/gold-dragon.png'
    }
]

export const startingGold = 0

export const startingClickPower = 1
