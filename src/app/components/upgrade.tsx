import { Dispatch, SetStateAction } from 'react'

import Image from 'next/image'

import { Upgrade as UpgradeType } from '../types/upgrade'
import {
    cn,
    formatNumber,
    getGoldPerClick,
    getGoldPerSecond,
    getPrice
} from '../utils/utils'

type UpgradeProps = {
    upgrade: UpgradeType
    gold: number
    setGold: Dispatch<SetStateAction<number>>
    setLevel: (level: number) => void
}

const Upgrade = ({ upgrade, gold, setGold, setLevel }: UpgradeProps) => {
    const nextLevelCost = Math.round(
        getPrice(upgrade.baseCost, upgrade.level + 1)
    )
    const canBuyPercentage = Math.min(100, (gold / nextLevelCost) * 100)
    const isBuyable = gold >= nextLevelCost

    const handleBuy = () => {
        setGold((gold) => gold - nextLevelCost)
        setLevel(upgrade.level + 1)
    }

    return (
        <div className="flex flex-col gap-4 border-2 border-black rounded-lg p-4 bg-white text-black">
            <div className="flex flex-row gap-6">
                <div className="flex flex-row gap-2 items-center border border-blue-500/50 bg-blue-200/50 rounded-lg p-2 w-28">
                    <Image
                        src={upgrade.img}
                        alt={upgrade.name}
                        width={1000}
                        height={1000}
                        className="rounded-lg w-20 h-20"
                    />
                </div>
                <div className="flex flex-col gap-1 w-full">
                    <div className="flex flex-col gap-1">
                        <div
                            className="flex flex-row gap-20 text-right justify-between align-text-bottom"
                            style={{ alignItems: 'first baseline' }}
                        >
                            <div className="flex flex-row gap-2 items-baseline">
                                <h1 className="text-xl font-bold">
                                    {upgrade.name}
                                </h1>

                                {upgrade.level > 0 && (
                                    <div className="text-sm text-purple-500 font-bold">
                                        {'rate' in upgrade
                                            ? formatNumber(
                                                  getGoldPerSecond(upgrade)
                                              )
                                            : formatNumber(
                                                  getGoldPerClick(upgrade)
                                              )}
                                        {'rate' in upgrade
                                            ? ' Coins/s'
                                            : ' Coins/click'}
                                    </div>
                                )}
                            </div>
                            <div className="flex flex-row gap-1 items-baseline">
                                <span className="text-sm">Level:</span>
                                <span className="text-purple-500 font-bold">
                                    {upgrade.level}
                                </span>
                            </div>
                        </div>
                        <div
                            className="flex flex-row gap-20 text-right justify-between"
                            style={{ alignItems: 'first baseline' }}
                        >
                            <div className="text-sm">{upgrade.description}</div>
                            <div className="text-purple-500 font-bold">
                                {'rate' in upgrade
                                    ? `${formatNumber(upgrade.rate)} Coins/sec`
                                    : `${formatNumber(upgrade.clickPower)} Coins/click`}
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-row gap-20 justify-between">
                        <div className="flex flex-row gap-1 items-baseline">
                            <span className="text-xl font-bold">
                                {formatNumber(nextLevelCost)}
                            </span>
                            <p className="text-sm">coins</p>
                        </div>
                        <div>
                            <button
                                disabled={!isBuyable}
                                onClick={handleBuy}
                                className={cn(
                                    'bg-purple-500 text-white p-1 px-4 rounded-lg font-bold cursor-pointer hover:bg-purple-600 hover:scale-[1.03]',
                                    !isBuyable &&
                                        'opacity-50 cursor-not-allowed transition-all duration-300'
                                )}
                            >
                                Buy
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <div className="w-full rounded-full h-4 bg-slate-200">
                    <div
                        style={{ width: `${canBuyPercentage}%` }}
                        className={cn(
                            'h-full bg-purple-500 rounded-full',
                            'transition-all duration-100'
                        )}
                    ></div>
                </div>
            </div>
        </div>
    )
}

export default Upgrade
