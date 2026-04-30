export const closeAccount = function (closeUserName, closeUserPin, loggedInAccount, accounts, containerApp, labelWelcome, testAccountApp) {
    if (closeUserName !== loggedInAccount.username || closeUserPin !== loggedInAccount.pin) {
        alert('You can only close your own account');
        return;
    }

    const index = accounts.findIndex(cur => cur.username === closeUserName);
    accounts.splice(index, 1);

    alert('Account closed successfully');
    containerApp.style.opacity = 0;
    labelWelcome.style.opacity = 0;
    testAccountApp.style.opacity = 0;
};