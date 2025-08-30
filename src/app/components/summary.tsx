import { formatNumber } from '../utils/utils'

type SummaryProps = {
    gold: number
    coinsPerSecond: number
}

const Summary = ({ gold = 0, coinsPerSecond = 0 }: SummaryProps) => {
    return (
        <div className="flex flex-row gap-4 border border-slate-600 rounded-lg p-10 bg-blue-100 text-black w-full justify-around">
            <div className="flex flex-col justify-center text-center">
                <span className="text-2xl font-bold">{formatNumber(gold)}</span>
                <span className="text-md">coins</span>
            </div>
            <div className="flex flex-col justify-center text-center">
                <span className="text-2xl font-bold text-purple-500">
                    {formatNumber(coinsPerSecond)} /sec
                </span>
                <span className="text-md">coins per sec</span>
            </div>
        </div>
    )
}

export default Summary
