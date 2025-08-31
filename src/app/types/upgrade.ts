export type Upgrade = {
    name: string
    baseCost: number
    level: number
    description: string
    img: string
} & (
    | {
          clickPower: number
      }
    | {
          rate: number
      }
)
