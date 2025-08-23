const btnLogin = document.getElementById('btn-login');
btnLogin.addEventListener('click', function(event){
    event.preventDefault();
    
    // const customer01MobileNumber = 1712123456;
    // const customer01PinNumber = 1234;

    // const customer01MobileNumberValue = document.getElementById('mobile-number').value;
    // const customer01PinNumberValue = document.getElementById('pin-number').value;

    // const customer01MobileNumberValueConverted = parseInt(customer01MobileNumberValue);
    // const customer01PinNumberValueConverted = parseInt(customer01PinNumberValue);

    // if(customer01MobileNumberValueConverted === customer01MobileNumber && customer01PinNumberValueConverted === customer01PinNumber){
    //     console.log("Welcome!")
    // }
    // else{
    //     console.log('Invalid Input')
    // }




    // Store all customers in an array of objects
    const customers = [
        { mobile: "01712123456", pin: "1234" },
        { mobile: "01912345678", pin: "4321" },
        { mobile: "01811122233", pin: "9999" },
        // Add more customers easily here
    ];

    // Get user input (keep as string to avoid leading zero issues)
    const inputMobile = document.getElementById('mobile-number').value.trim();
    const inputPin = document.getElementById('pin-number').value.trim();

    // Find if any customer matches
    // const customer = customers.find(c => c.mobile === inputMobile && c.pin === inputPin);
    // or write the below lines of code
    let customer = null;  // assume no customer found yet

    for (let i = 0; i < customers.length; i++) {
        if (customers[i].mobile === inputMobile && customers[i].pin === inputPin) {
            customer = customers[i];  // found a matching customer
            break;  // stop checking others
        }
    }
    // End the code

    if (customer) {
        // console.log("✅ Welcome, customer!");
        window.location.href = "./home.html";
    } else {
        // console.log("❌ Invalid Input");
        alert("Invalid Credentials!");
    }


});