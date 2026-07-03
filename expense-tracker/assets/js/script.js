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
    title: 'Belanja Bulanan',
    type: 'pengeluaran',
    amount: 300000
},

]

// format rupiah
function formatRupiah(amount) {
    return "Rp. " + amount.toLocaleString('id-ID');
}

// render transaksi
const transactionRender = () => {
    const transactionList = document.getElementById('transactionList')
    transactionList.innerHTML = '';

    transactions.forEach((transaction) => {
        const div = document.createElement('div')
        div.classList.add('transaction-item')
        let iconName = '';

        if(transaction.type === 'pemasukan') {
            iconName = 'circle-arrow-up'
        } else {
            iconName = 'circle-arrow-down'
        }

        div.innerHTML = /*html*/`
            <div class="transaction-info">
                <i data-lucide="${iconName}"></i>
                <div class="transaction-info-text">
                    <h4>${transaction.title}</h4>
                    <p>${transaction.type}</p>
                </div>
                    <span>${transaction.amount}</span>
            </div>
        `
        transactionList.appendChild(div)
    })
    lucide.createIcons()
} 

transactionRender()