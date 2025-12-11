import { stockMarket } from "../../data/stockMarket.js";

export function calculateMostVolatility(){
    const stocks = stockMarket.stocks
    let sum = []
    let Volatility = {}
    let VolatilityList = []
    for (const stock of stocks) {
        sum.push(stock.currentPrice)
        if (stock.previousPrices.length > 0) {
            for (const price of stock.previousPrices) {
                sum.push(price)
                Volatility.name = stock.name
                Volatility.Volatility = Math.max(sum) - Math.min(sum)
                VolatilityList.push(Volatility)
                Volatility = {}
            }
        }
    }
    return VolatilityList
}

export function calculateVolatility(){
    const stocks = stockMarket.stocks
    let sum = []
    let Volatility = {}
    let VolatilityList = []
    for (const stock of stocks) {
        sum.push(stock.currentPrice)
        if (stock.previousPrices.length > 0) {
            for (const price of stock.previousPrices) {
                sum.push(price)
                Volatility[stock.name] = Math.max(sum) - Math.min(sum)
                VolatilityList.push(Volatility)
                Volatility = {}
            }
        }
    }
    return VolatilityList
}





