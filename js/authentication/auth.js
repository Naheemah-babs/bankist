export const authenticateUser = (user, pin, accounts, labelWelcome, containerApp, loginForm, testAccountApp) => {
    let currentAccount = accounts.find((cur) => {
        return cur.username === user && cur.pin === pin;
    });
    if(!currentAccount){
        alert('Invalid username or pin')
        return;
    } else {
        labelWelcome.textContent = `Welcome back, ${
            currentAccount.owner.split(' ')[0]
      }`;
      containerApp.style.opacity = 1;
      loginForm.style.display = 'none';
      testAccountApp.classList.add('test-accounts--sidebar');
      return currentAccount;
    }
};


