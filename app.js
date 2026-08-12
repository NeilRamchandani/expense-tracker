
const form = document.getElementById("form")
const descriptionInput = document.getElementById("description-input")
const amountInput = document.getElementById("amount-input")
const transactionType = document.getElementById("transaction-type")
const selectCategory = document.getElementById("select-category")
const transactionList = document.getElementById("transaction-list")
const balanceParagraph = document.getElementById("balance-paragraph")
const totalIncomeParagraph = document.getElementById("total-income-paragraph")
const totalExpenseParagraph = document.getElementById("total-expense-paragraph")

const transactions = JSON.parse(localStorage.getItem("transactions")) ?? []

transactionType.addEventListener("change", function(){

    selectCategory.textContent = ""

    const defaultOption = document.createElement("option")
    defaultOption.textContent = "Choose Category"
    defaultOption.value = ""
    selectCategory.appendChild(defaultOption)

    if(transactionType.value === "income"){
        const optionOne = document.createElement("option")
        const optionTwo = document.createElement("option")

        optionOne.textContent = "Salary"
        optionOne.value = "Salary"
        optionTwo.textContent = "Other"
        optionTwo.value = "Other"

        selectCategory.appendChild(optionOne)
        selectCategory.appendChild(optionTwo)


    }else if(transactionType.value === "expense"){
        const optionOne = document.createElement("option")
        const optionTwo = document.createElement("option")
        const optionThree = document.createElement("option")

        optionOne.textContent = "Bills"
        optionOne.value = "Bills"
        optionTwo.textContent = "Transport"
        optionTwo.value = "Transport"
        optionThree.textContent = "Other"
        optionThree.value = "Other"

        selectCategory.appendChild(optionOne)
        selectCategory.appendChild(optionTwo)
        selectCategory.appendChild(optionThree)
    }

})

form.addEventListener("submit", (event) => {

    event.preventDefault()

    if(descriptionInput.value.trim() === ""){
        alert("Please Enter a Description")
        return
    }

    if(amountInput.value <= 0 || amountInput.value >= 10000000 ){
        alert("Please Enter a valid amount")
        return
    }

    if(selectCategory.value === ""){
        alert("Please select a Category")
        return
    }


    const description = descriptionInput.value
    const amount = Number(amountInput.value)
    const type = transactionType.value
    const category = selectCategory.value
    
    const transaction = {
        description,
        amount,
        type,
        category,
    }
    transactions.push(transaction)
    localStorage.setItem("transactions", JSON.stringify(transactions))
    renderTransactions()
    calculateBalance()
    totalIncome()
    totalExpense()
    console.log(transactions)
    
    descriptionInput.value = ""
    amountInput.value = ""
    selectCategory.value = ""
    transactionType.value = ""
})

function renderTransactions(){

    transactionList.textContent = ""

    for(let i = 0; i < transactions.length; i++){
    
        const transaction = transactions[i]
    
        const li = document.createElement("li")
        const infoContainer = document.createElement("div")
        const description = document.createElement("h2")
        const amount = document.createElement("h3")
        const transactionDetails = document.createElement("h4")
        const deleteBtn = document.createElement("button")
        deleteBtn.textContent = "Delete"
        deleteBtn.addEventListener("click", function(){
            let confirmation = confirm("Are you sure you want to Delete this transaction")
            if(confirmation){
                transactions.splice(i, 1)
                localStorage.setItem("transactions", JSON.stringify(transactions))
                calculateBalance() 
                renderTransactions()
                totalExpense()
                totalIncome()
            }else{
                return
            }
        })
        description.textContent = transaction.description
        if(transaction.type === "income"){
            amount.textContent = `KES: +${transaction.amount}`
        }else if (transaction.type === "expense"){
            amount.textContent = `KES: -${transaction.amount}`
            amount.style.color = "#fe1313"
        }
        transactionDetails.textContent = `${transaction.type} | ${transaction.category}`
        transactionList.appendChild(li)
        li.appendChild(infoContainer)
        infoContainer.appendChild(description)
        infoContainer.appendChild(transactionDetails)
        li.appendChild(amount)
        li.appendChild(deleteBtn)
        
    }

}

function calculateBalance(){
    let balance = 0
    for(let i = 0; i < transactions.length; i++){
        const transaction = transactions[i]
        if( transaction.type === "income" ){
            balance += transaction.amount
        }else if( transaction.type === "expense" ){
            balance -= transaction.amount
        }
    }
    
    balanceParagraph.textContent = `Balance : KES ${balance}`
    
}

function totalIncome(){
    let total = 0

    for(let i = 0; i < transactions.length; i++){
        
        const transaction = transactions[i]
        
        if(transaction.type === "income"){
            total += transaction.amount
        }
    }

    totalIncomeParagraph.textContent = `TotalIncome : KES ${total}`
}

function totalExpense(){
    let total = 0

    for(let i = 0; i < transactions.length; i++){
        
        const transaction = transactions[i]

        if(transaction.type === "expense"){
            total += transaction.amount
        }
    }
    totalExpenseParagraph.textContent = `Total Expense : ${total}` 
}
renderTransactions()
calculateBalance()
totalIncome()
totalExpense()