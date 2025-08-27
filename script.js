// login button functionality
document.getElementById("loginbutton").addEventListener("click",function(e){
    e.preventDefault()
    // console.log("login Button Clicked")
    // console.log(e)
    const mobileNumber = 12345678910
    const pinNumber = 1234

    const mobileNumberValue = document.getElementById("mobile-number").value
    const mobileNumberValueConverted = parseInt(mobileNumberValue)

    const pinNumberValue = document.getElementById("pin-number").value
    const pinNumberValueConverted = parseInt(pinNumberValue)

    // console.log(mobileNumberValueConverted , pinNumberValueConverted)

    if(mobileNumberValueConverted === mobileNumber && pinNumberValueConverted === pinNumber){
        // console.log("all done")
        window.location.href="./home.html"
    }
    else{
        // console.log("invalid credential")
        alert("Invalid Credentials")
    }
})