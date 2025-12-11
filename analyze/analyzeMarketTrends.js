import { calculateGrowth } from "./usils/calculateGrowth.js";
import { calculateMostVolatility, calculateVolatility} from "./usils/calculateVolatility.js";


export function analyzeMarketTrends(){
    let report = {}
    let topIncreasingStocks = []
    let topDecreasingStocks = []
    let topIncreasing = calculateGrowth()
    if (topIncreasingStocks.length > 0) { 
        topIncreasing.sort((a,b)=>{
            return b.growth - a.growth})
        for (let i = 0; i < 3; i++) {
            topIncreasingStocks.push(topIncreasing[i].name)   
        }
    }
    let topDecreasing = calculateGrowth()
    topIncreasing.sort((a,b)=>{
        return a.growth - b.growth})
    if (topDecreasingStocks.length > 0) {
        
        for (let i = 0; i < 3; i++) {
            topDecreasingStocks.push(topDecreasing[i].name)   
        }
    }
    let mostVolatile = calculateMostVolatility()
    mostVolatile.sort((a,b)=>{
        return a.Volatility - b.Volatility})
    let categoryStability = calculateVolatility()



    report.topIncreasingStocks = topIncreasingStocks
    report.topDecreasingStocks = topDecreasingStocks
    report.mostVolatileStock = mostVolatile.pop()
    report.categoryStability = categoryStability

    return report





}