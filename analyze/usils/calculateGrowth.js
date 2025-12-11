import { stockMarket } from "../../data/stockMarket.js";

export function calculateGrowth(){
    const stocks = stockMarket.stocks
    let sum = null
    let growth = {}
    let growthList = []
    for (const stock of stocks) {
        if (stock.previousPrices.length > 0) {
            sum = stock.currentPrice
            sum += stock.previousPrices[0]
            growth.name = stock.name
            growth.growth = sum
            growthList.push(growth)
            growth = {}
        }        
    }
    
    return growthList
}

