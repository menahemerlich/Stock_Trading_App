import { stockMarket } from '../data/stockMarket.js';

export function searchStock(identifier){
    let result = []
    for (const stock of stockMarket.stocks) {
        if (stock.id === identifier || stock.name === identifier){
            result.push(stock)
        }
    }
    if (result.length <= 0) {
        console.log('No results matching your search.');
    }
    return result
}

export function filterStocksByPrice(givenPrice, above){
    let result = []
    if (typeof givenPrice === 'number' && typeof above === 'boolean') {
        if (above){
            result = stockMarket.stocks.filter((stock) => {return stock.currentPrice > givenPrice})
        }else{
            result = stockMarket.stocks.filter((stock) => {return stock.currentPrice < givenPrice})
        }
        if (result.length <= 0) {
        console.log('No results matching your search.');
        }
        return result
    }else{return 'type error!';
    }
}

