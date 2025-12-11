import { stockMarket } from '../data/stockMarket.js';
import input from 'analiza-sync';

function buy(utils, identifier) {
    let stockIndex = null
    let category = null
    for (const stock of stockMarket.stocks) {
        if (stock.id === identifier || stock.name === identifier) {
            stockMarket.lastUpdated = new Date()
            stockIndex = stockMarket.stocks.findIndex((stock)=> stock.id === identifier || stock.name === identifier)
            category = stockMarket.stocks[stockIndex].category
            stockMarket.stocks[stockIndex].availableStocks -= utils
            let currentPrice = stockMarket.stocks[stockIndex].currentPrice
            stockMarket.stocks[stockIndex].previousPrices.push(currentPrice)
            let updatedPrice = currentPrice * 1.05
            stockMarket.stocks[stockIndex].currentPrice = updatedPrice
            console.log(`You bought ${utils} ${stockMarket.stocks[stockIndex].name} stocks at ${currentPrice} per unit.`);
            stockMarket.stocks.forEach((stock, index) => {
                if (stock.category === category && !(stock.id === identifier || stock.name === identifier)) {
                    let currentPrice = stockMarket.stocks[index].currentPrice
                    stockMarket.stocks[index].previousPrices.push(currentPrice)
                    let updatedPrice = currentPrice * 1.05
                    stockMarket.stocks[index].currentPrice = updatedPrice
                    
                }    
            });
        }else{
            console.log('No results matching your search.') 
            return 
        }
    }
    
}

function sell(utils, identifier) {
    let stockIndex = null
    let category = null
    for (const stock of stockMarket.stocks) {
        if (stock.id === identifier || stock.name === identifier) {
            stockMarket.lastUpdated = new Date()
            stockIndex = stockMarket.stocks.findIndex((stock)=> stock.id === identifier || stock.name === identifier)
            category = stockMarket.stocks[stockIndex].category
            stockMarket.stocks[stockIndex].availableStocks += utils
            let currentPrice = stockMarket.stocks[stockIndex].currentPrice
            stockMarket.stocks[stockIndex].previousPrices.push(currentPrice)
            let updatedPrice = currentPrice * 0.95
            stockMarket.stocks[stockIndex].currentPrice = updatedPrice
            console.log(`You selling ${utils} ${stockMarket.stocks[stockIndex].name} stocks at ${currentPrice} per unit.`);
            
            stockMarket.stocks.forEach((stock, index) => {
                if (stock.category === category && !(stock.id === identifier || stock.name === identifier)) {
                    let currentPrice = stockMarket.stocks[index].currentPrice
                    stockMarket.stocks[index].previousPrices.push(currentPrice)
                    let updatedPrice = currentPrice * 0.99
                    stockMarket.stocks[index].currentPrice = updatedPrice
                } 
                   
            });
        }else{
            console.log('No results matching your search.');
            return
        }
    }
    
}

export function operateOnStock(operation, identifier){
    let utils = null
    if (operation === 'buy' || operation === 'sell'){
        while (!(Number(utils))) {
            console.log('Enter numbers only!');
            utils = input('how many units? ')
        }
        if (operation === 'buy') {
            buy(utils, identifier)
        }else{
            sell(utils, identifier)
        }
    }else{console.log('typo eroor!');}
        
        
    }



operateOnStock('buy', 'x7l2df9')
operateOnStock('sell', 'x7l2df9')

