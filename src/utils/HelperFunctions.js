import { categoryColors } from "./GlobalStyle";
import moment from 'moment' ;

const capitalize = str => {
    const lower = str.toLowerCase() ; 
    return str.charAt(0).toUpperCase + lower.slice(1) ;
}

const handleCategories = (categories) => {
    categories.map((item , index) => {
        categories[index].title = capitalize(item.title) ; 
        categories[index].color = categoryColors[index % categoryColors.length] ;
    })
}

const calculateTotalExpense = categories => {
    categories.map((item , index) => {
        let total = 0 ;
        item.transactions.map((subItem , subIndex) => {
            total += subItem.amount ;
        }) ; 
        categories[index].totalExpense = total ; 
    }) ;
    return categories ;
}

const getAllTransactions = categories => {
    let data = [] ; 

    categories.map((item , index) => {
        item.categories.map((subItem , subIndex) => {
            subItem['categoryId'] = item.id ; 
            subItem['categoryName']= capitalize(item.title) ; 
            subItem['color'] = item.color ;
            data.push(subItem);
        });
    });

    return data ;
}

const eliminateReminders = categories => {
    let result = [] ; 
    categories = JSON.parse(JSON.stringify(categories)) ;

    for(let category of categories){
        if(category.transactions === null) continue ;

        let tempTransactions = [] ;
        for (let trans of category.transactions){
            if(trans.remind === false)tempTransactions.push(trans) ;
        }
        category.transactions = tempTransactions ;
        result.push(category) ;
    }

    return result ;
}

const netExpense = categories => {
    let total = 0 ; 
    for(let category of categories){
        total += category.totalExpense ;
    }

    return total ;
}

const dateFilterHelper = (type , value , categories) => {

    let result = [] ;
    for(let category of categories){
        if(category.transactions === null)continue ;
        let tempTransactions = [] ; 
        let total = 0 ;
        for(let tnx of category.transactions){
            let date = new Date(tnx.transactionDate) ; 

            switch(type){
                case 'Day' : 
                    if(date.toLocaleDateString() === value.toLocaleDateString()){
                        total += tnx.amount ; 
                        tempTransactions.push(tnx) ;
                    }
                    break ;
                case 'Month' :
                    if(date.getMonth() === value.getMonth() && date.getFullYear() === value.getFullYear()){
                        total += tnx.amount ; 
                        tempTransactions.push(tnx) ;
                    }
                    break ;

                case 'Year' :
                    if(date.getFullYear()=== value){
                        total += tnx.amount ; 
                        tempTransactions.push(tnx) ;
                    }
                    break ;
            }
        }
        category.totalExpense = total ; 
        category.transactions = tempTransactions ;

        if(tempTransactions.length > 0)result.push(category) ;
    }

    return result ;
}

const monthlyExpensesOfLastYear = (transactions) => {
    const result = []  ;
    for(let item of transactions){
        let tempDate = new Date() ; 
        tempDate.setMonth(tempDate.getMonth() - 12) ;
        tempDate = tempDate.getTime() ;

        if(item.transactionDate <= tempDate)continue ;

        let month = moment(item.transactionDate).format('MMM') ; 
        if(result.hasOwnProperty(month))result[month] += item.amount ;
        else{
            result[month] = item.amount ;
        }
    }
    return result ;
}

const lastNMonthsExpenses = (allExpenses , numberOfMonths) => {
    const monthNames = [
        'Jan' , 'Feb' , 'Mar' , 'Apr' , 'May' , 'Jun' , 'Jul' , 'Aug' , 'Sep' , ' Oct' , 'Nov' , 'Dec' 
    ];

    const result = {months : [] , expenses : []} ; 
    let currentMonthNo = new Date().getMonth() ;

    for(let i = 0 ; i < numberOfMonths ; i++){
        let month = monthNames[currentMonthNo] ;
        result.months.push(month) ;

        if(allExpenses.hasOwnProperty(month)){
            result.expenses.push(allExpenses[month]) ;
        }
        else{
            result.expenses.push(0) ;
        }

        currentMonthNo = (currentMonthNo - 1 + 12) % 12 ;
    }

    result.months = result.months.reverse() ; 
    result.expenses = result.expenses.reverse() ; 

    return result ;
}

export {
    handleCategories , calculateTotalExpense , getAllTransactions , eliminateReminders , netExpense , dateFilterHelper , monthlyExpensesOfLastYear , lastNMonthsExpenses
}