export const closeAccount = function (closeUserName, closeUserPin, accounts, containerApp, labelWelcome) {
    let currentAccount = accounts.find((cur) => {
        return cur.username === closeUserName && cur.pin === closeUserPin;
    });
    if(!currentAccount){
        alert('Invalid username or pin');
        return;
    } else {
        alert('You are about to close your account');
        containerApp.style.opacity = 0;
        labelWelcome.style.opacity = 0;
    }
}