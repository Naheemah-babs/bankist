export const loanRequest = function (currentAccount, loanAmount) {
    if (loanAmount <= 0 ) {
        alert('Please enter a valid amount');
    } 
    const balance = currentAccount.transactions.reduce((acc, cur) => acc + cur, 0);
    if (balance >= loanAmount * 0.1){
        const loanInterest = loanAmount * 0.1;
        currentAccount.transactions.push(loanAmount);
        currentAccount.transactions.push(-loanInterest);
        alert(`Loan approved, Successfully received ${loanAmount} to your account with ${loanInterest} as interest.`);
        return {loanAmount, loanInterest};
    } else {
        alert("Loan denied: insufficient balance");  
    };
}


