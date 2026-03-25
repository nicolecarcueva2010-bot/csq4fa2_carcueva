function calculateSubtotal(serv, sessn) { // calculates subtotal
    let price;

    switch(serv) { // determines what price will equal to
        case "Dental Check-up (PHP 850)":
            price = 850;
        break;
        case "Eye Check-up (PHP900)":
            price = 900;
        break;
        case "Physical Exam (PHP 800)":
            price = 800;
        break;
        default:
            return 0;
    }
    return price * sessn; // sessions will multiply the price resulting in the subtotal
}

function calculateDiscount(total, custType) { // calculates discount
    if (custType === "PWD/Senior") {
        return total * 0.15;
    }
    return 0;
}

function printSummary() { // prints ... mostly

    let name = document.getElementById("fname").value; // shorter nameszuh
    let id = document.getElementById("IDnum").value;
    let serv = document.getElementById("checkup").value;
    let sessn = document.getElementById("session").value;
    let type = document.getElementById("cusType").value;

    let subtotal = calculateSubtotal(serv, sessn); // now we re declaring subtotals
    let discount = calculateDiscount(subtotal, type); // and discounts !!!! and the total !!!!!!
    let total = subtotal - discount;

    document.getElementById("demo1").innerHTML = 
    "<h1>APPOINTMENT SUMMARY</h1>" +
    "<strong>Patient name: </strong>" + name + "<br>" +
    "<strong>ID #: </strong>" + id + "<br>" + "<strong>Order: </strong>" +
    serv + "<br>" + "<strong>Quantity: </strong>" + sessn + "<br>" +
    "<strong>Subtotal:</strong> PHP " + subtotal + "<br>" +
    "<strong>Discount:</strong> PHP " + discount + "<br>" +
    "<h3>Total: PHP " + total + "<h3>" + 
    "<strong>Thank you for booking with us! You won't regret it!</strong>";

    return false;
}