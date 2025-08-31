import { Dispatch, SetStateAction } from 'react'

import { Upgrade as UpgradeType } from '../types/upgrade'
import Upgrade from './upgrade'

type UpgradeSectionProps = {
    upgrades: UpgradeType[]
    gold: number
    setGold: Dispatch<SetStateAction<number>>
    setUpgradeLevels: Dispatch<SetStateAction<Record<string, number>>>
}

const UpgradeSection = ({
    upgrades,
    gold,
    setGold,
    setUpgradeLevels
}: UpgradeSectionProps) => {
    return (
        <div className="w-full flex flex-col gap-4 border border-slate-600 rounded-lg p-4 bg-blue-100 text-black max-h-fit h-fit">
            <div>
                <span className="text-xl font-bold">Magical Upgrades</span>
            </div>
            {upgrades.map((upgrade) => (
                <Upgrade
                    key={upgrade.name}
                    upgrade={upgrade}
                    gold={gold}
                    setGold={setGold}
                    setLevel={(level) =>
                        setUpgradeLevels((levels) => ({
                            ...levels,
                            [upgrade.name]: level
                        }))
                    }
                />
            ))}
        </div>
    )
}

export default UpgradeSection
