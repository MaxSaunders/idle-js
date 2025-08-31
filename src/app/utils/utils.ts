import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

import { Upgrade } from '../types/upgrade'

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export const getPrice = (baseCost: number, level: number) =>
    baseCost * Math.pow(1.15, level)

const EXPONENTAl_LEVEL_AMOUNT = 25

export const getGoldPerSecond = (upgrade: Upgrade) => {
    if ('rate' in upgrade) {
        const exponentialGrowth =
            2 ** Math.floor(upgrade.level / EXPONENTAl_LEVEL_AMOUNT)

        return upgrade.rate * upgrade.level * exponentialGrowth
    } else {
        return 0
    }
}

export const getGoldPerClick = (upgrade: Upgrade) => {
    if ('clickPower' in upgrade) {
        const exponentialGrowth =
            2 ** Math.floor(upgrade.level / EXPONENTAl_LEVEL_AMOUNT)

        return upgrade.clickPower * upgrade.level * exponentialGrowth
    } else {
        return 0
    }
}

export const formatNumber = (num: number) => {
    // TODO: add scientific notation
    if (num >= 1e12) return Number((num / 1e12).toFixed(2)).toString() + 'T'
    if (num >= 1e9) return Number((num / 1e9).toFixed(2)).toString() + 'B'
    if (num >= 1e6) return Number((num / 1e6).toFixed(2)).toString() + 'M'
    if (num >= 1e3) return Number((num / 1e3).toFixed(2)).toString() + 'K'
    return (Math.round(num * 100) / 100).toString()
}
