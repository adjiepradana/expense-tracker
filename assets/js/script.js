let transactions = [{
    id: 1,
    title: 'Gaji',
    type: 'pemasukan',
    amount: 5000000
}, 
{
    id: 2, 
    title: 'Jajan Makanan',
    type: 'pengeluaran',
    amount: 200000
},
{
    id: 3,
    title: 'Beli Robux',
    type: 'pengeluaran',
    amount: 300000
},

]


// format rupiah
function formatRupiah(amount)  {
    return "Rp. " + amount.toLocaleString('id-ID')
}

// save to local storage
const saveToLocalStorage = () => {
    localStorage.setItem("expense_tracker", JSON.stringify(transactions))
}

// render transaksi
const transactionRender = () => {
    const transactionList = document.getElementById('transactionList')
    const incomeElement = document.getElementById('income')
    const expenseElement = document.getElementById('expense')
    const balanceElement = document.getElementById('moneyBalance')

    transactionList.innerHTML = '';
    let totalIncome = 0
    let totalExpense = 0

    // looping transaksi
    transactions.forEach((transaction) => {
        const div = document.createElement('div')
        div.classList.add('transaction-item')


        if(transaction.type === 'pemasukan') {
            div.classList.add('income')
        } else {
            div.classList.add('expense')
        }

        // looping icon
        let iconName = ''
        if(transaction.type === 'pemasukan') {
            iconName = 'arrow-up-right'
        } else {
            iconName = 'arrow-down-left'
        }

        // looping total
        if (transaction.type === 'pemasukan') {
            totalIncome += transaction.amount
        } else {
            totalExpense += transaction.amount
        }

       
        // looping to html
        div.innerHTML = /*html*/`
            <div class="transaction-info">
                <i data-lucide="${iconName}"></i>
                <div>
                    <h4>${transaction.title}</h4>
                    <p>${transaction.type}</p>
                </div>
                    <span>${formatRupiah(transaction.amount)}</span>
                    <button onclick="deleteTransaction(${transaction.id})" class="transaction-delete"><i data-lucide="trash-2"></i></button>
            </div>
        `
        transactionList.appendChild(div)
    })
    // element total
    incomeElement.textContent = formatRupiah(totalIncome)
    expenseElement.textContent = formatRupiah(totalExpense)

     // looping balance
    const moneyBalance = totalIncome - totalExpense
    // element balance
    balanceElement.textContent = formatRupiah(moneyBalance)

    lucide.createIcons();
}

// tambah transaksi
const addTransaction = () => {
    const titleInput = document.getElementById('judulTransaksi')
    const typeInput = document.getElementById('jenisTransaksi')
    const amountInput = document.getElementById('jumlahTransaksi')

    const title = titleInput.value
    const type = typeInput.value
    const amount = amountInput.value

    // validasi
    if(title.trim() === '' || type === '-' || Number(amount) <= 0) {
        alert('Isi data terlebih dahulu')
        return
    }

    // transaksi baru 
    const newTransaction = {
        id: Date.now(),
        title: title,
        type: type,
        amount: Number(amount)
    }

    transactions.push(newTransaction)
    transactionRender()
    saveToLocalStorage()

    titleInput.value = ''
    typeInput.value = '-'
    amountInput.value = ''
}

// hapus transaksi
const deleteTransaction = (id) => {
    const index = transactions.findIndex((transaction) =>{
        return transaction.id === id
    })
    if(index !== -1) {
        transactions.splice(index, 1)
        saveToLocalStorage()
        transactionRender()
        
    }
}


transactionRender();