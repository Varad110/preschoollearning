
function emailSend(){
Email.send({
    Host : "smtp.elasticemail.com",
    Username : "preschoollearning.co.in@gmail.com",
    Password : "E7D7BFC34026EC85B6C73DB52B994F602C01",
    To : 'preschoollearning.co.in@gmail.com',
    From : 'preschoollearning.co.in@gmail.com',
    Subject : "feedback",
    Body : "name="+document.getElementById('name').value+
    "<br> phone:"+document.getElementById('phone').value+
    "<br> Email:"+document.getElementById('email').value+
    "<br>Message:"+document.getElementById('message').value 
}).then(
  message => alert(message)
);
}