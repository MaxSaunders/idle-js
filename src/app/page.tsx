'use client'

import { useLocalStorage } from 'usehooks-ts'

import { useEffect, useState } from 'react'

import ClickSection from './components/click'
import Summary from './components/summary'
import UpgradeSection from './components/upgrade-section'
import { upgrades as upgradesConst } from './constants/upgrades'
import { getGoldPerSecond } from './utils/utils'

const Home = () => {
    const [isMounted, setIsMounted] = useState(false)
    const [coinsPerSecond, setCoinsPerSecond] = useState<number>(0)

    const [gold, setGold] = useLocalStorage<number>('gold', 0)
    const [clickPower, setClickPower] = useLocalStorage<number>('clickPower', 1)
    const [upgradeLevels, setUpgradeLevels] = useLocalStorage<
        Record<string, number>
    >('upgradeLevels', {})

    const upgrades = upgradesConst.map((upgrade) => ({
        ...upgrade,
        level: upgradeLevels[upgrade.name] || 0
    }))

    useEffect(() => {
        setIsMounted(true)
    }, [])

    useEffect(() => {
        if (isMounted) {
            setCoinsPerSecond(
                upgrades.reduce(
                    (acc, upgrade) =>
                        acc + Math.round(getGoldPerSecond(upgrade) * 100) / 100,
                    0
                )
            )
        }
    }, [upgrades, isMounted])

    useEffect(() => {
        setInterval(() => {
            const addedGold = Math.round((coinsPerSecond / 10) * 100) / 100
            setGold((gold) => Math.round((gold + addedGold) * 100) / 100)
        }, 100)
    }, [coinsPerSecond])

    if (!isMounted) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-blue-400 to-purple-400">
                <div className="container mx-auto flex flex-col mb-10 text-center gap-10">
                    <h1 className="text-4xl font-bold text-white">
                        Not Adventure Capitalist
                    </h1>
                    <div className="flex flex-row gap-4 space-between w-full">
                        <div className="w-1/2 flex flex-col gap-4">
                            <Summary gold={0} coinsPerSecond={0} />
                            <ClickSection clickPower={1} setGold={setGold} />
                        </div>
                        <UpgradeSection
                            upgrades={upgradesConst.map((upgrade) => ({
                                ...upgrade,
                                level: 0
                            }))}
                            gold={0}
                            setGold={setGold}
                            setUpgradeLevels={setUpgradeLevels}
                        />
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-blue-400 to-purple-400">
            <div className="container mx-auto flex flex-col mb-10 text-center gap-10">
                <h1 className="text-4xl font-bold text-white">
                    Not Adventure Capitalist
                </h1>
                <div className="flex flex-row gap-4 space-between w-full">
                    <div className="w-1/2 flex flex-col gap-4">
                        <Summary
                            gold={Math.floor(gold)}
                            coinsPerSecond={coinsPerSecond}
                        />
                        <ClickSection
                            clickPower={clickPower}
                            setGold={setGold}
                        />
                    </div>
                    <UpgradeSection
                        upgrades={upgrades}
                        gold={gold}
                        setGold={setGold}
                        setUpgradeLevels={setUpgradeLevels}
                    />
                </div>
            </div>
        </div>
    )
}

export default Home
