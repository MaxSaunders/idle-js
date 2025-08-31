import { Dispatch, SetStateAction } from 'react'

import { cn, formatNumber } from '../utils/utils'

type ClickSectionProps = {
    clickPower: number
    setGold: Dispatch<SetStateAction<number>>
}

const ClickSection = ({ clickPower, setGold }: ClickSectionProps) => {
    return (
        <div className="flex flex-col justify-center items-center gap-4 border border-slate-600 rounded-lg p-20 bg-blue-100 text-black">
            <button
                onClick={() => setGold((gold) => gold + clickPower)}
                className={cn(
                    'h-48 w-48 bg-gradient-to-r from-purple-800 to-blue-800 rounded-full flex justify-center items-center text-[90px] font-bold',
                    'animate-gentle-bounce cursor-pointer hover:shadow-lg shadow-black/50 transition-all duration-300'
                )}
            >
                💰
            </button>
            <div className="flex flex-row gap-1 text-2xl">
                <span>Click Power:</span>
                <span className="text-purple-500 font-bold">
                    {formatNumber(clickPower)}
                </span>
            </div>
        </div>
    )
}

export default ClickSection
