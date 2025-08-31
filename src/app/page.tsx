'use client'

import { useLocalStorage } from 'usehooks-ts'

import { useEffect, useState } from 'react'

import Image from 'next/image'

import ClickSection from './components/click'
import Summary from './components/summary'
import UpgradeSection from './components/upgrade-section'
import { upgrades as upgradesConst } from './constants/upgrades'
import { getGoldPerClick, getGoldPerSecond } from './utils/utils'

const Home = () => {
    const [isMounted, setIsMounted] = useState(false)
    const [coinsPerSecond, setCoinsPerSecond] = useState<number>(0)
    const [clickPower, setClickPower] = useState<number>(0)

    const [gold, setGold] = useLocalStorage<number>('gold', 0)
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
        if (isMounted) {
            setClickPower(
                upgrades.reduce(
                    (acc, upgrade) =>
                        acc + Math.round(getGoldPerClick(upgrade) * 100) / 100,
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

    if (!isMounted) return <></>

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-400 to-purple-400">
            <div className="container mx-auto flex flex-col mb-10 text-center gap-10">
                <div className="flex flex-row gap-2 items-center text-center w-full justify-center">
                    <Image
                        src="/logo.png"
                        alt="Capitalist Adventurer"
                        width={100}
                        height={100}
                    />
                    <h1 className="text-4xl font-bold text-white">
                        Capitalist Adventurer
                    </h1>
                </div>
                <div className="flex flex-col xl:flex-row gap-4 space-between w-full">
                    <div className="w-full xl:w-1/2 flex flex-col gap-4">
                        <Summary
                            gold={Math.floor(gold)}
                            coinsPerSecond={coinsPerSecond}
                        />
                        <ClickSection
                            clickPower={clickPower}
                            setGold={setGold}
                        />
                    </div>
                    <div className="w-full xl:w-1/2">
                        <UpgradeSection
                            upgrades={upgrades}
                            gold={gold}
                            setGold={setGold}
                            setUpgradeLevels={setUpgradeLevels}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
