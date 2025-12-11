import input from 'analiza-sync';
import { searchStock, filterStocksByPrice } from './services/searchStock.js';
import { operateOnStock } from './services/operateOnStock.js';
import { analyzeMarketTrends } from './analyze/analyzeMarketTrends.js';

const menu = `===menu===\n       1. Search for a stock by name or id\n       2. Show all stocks above or below a given price\n       3. Buy or sell a stock\n       4. report \n       5. Exit`

let flag = true
while (flag) {
    console.log(menu);
    let choice = input('your choice: ')
    switch (choice) {
        case '1':
            let searchWord = input('your Search word: ')
            console.log(searchStock(searchWord));
            break;
        case '2':
            let givenPrice = null
            while (!(Number(givenPrice))) {
                        console.log('Enter numbers only!');
                        givenPrice = input('how many given price? ')
                    }
            console.log(`1. above\n2. below`);
            choice = input('your choice: ')
            switch (choice) {
                case '1':
                    console.log(filterStocksByPrice(Number(givenPrice), true))
                    break;
                case '2':
                    console.log(filterStocksByPrice(Number(givenPrice), false))
                    break;
            
                default:
                    break;
            }
            break;
        case '3':
            let operation = input('buy or sell? ')
            let identifier = input('the identifier (name or id): ')
            operateOnStock(operation, identifier)
            break;
        case '4':
            console.log(analyzeMarketTrends());
            
            break;
        case '5':
            flag = false
            break;
    
        default:
            break;
    }

    
}



