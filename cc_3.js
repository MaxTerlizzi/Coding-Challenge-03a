const customers = [
    {
        id: 1,
        name: "Maximilian Terlizzi", 
        email: "mterlizzi@usf.edu",
        purchases: [
            {product: "Soccer Cleats", price: 275},
        ],
    }
    ,
    {
        id: 2,
        name: "Julio Jones", 
        email: "jjones@usf.edu",
        purchases: [
           {product: "Football Gloves", price: 40},
        ],
    }
]

const newCustomer =
     {
        id: 3,
        name: "Derrick Henry", 
        email: "dhenry@usf.edu",
        purchases: [
            {product: "Football Cleats", price: 200},
        ],
    };

customers.push(newCustomer);

let removeCustomer = customers.shift();

function updateCustomerEmail(customerId, newEmail) { //estalishes function with two arguments 
    const index = customers.findIndex(customer => customer.id === customerId); // finds customer on array by looking for a matching id returning index on matching customer 
    if (index !== -1) { //if no index is found, returns -1. if index does not equal -1, updates email to new email 
        customers[index].email = newEmail 
    }
    // 
};

updateCustomerEmail (3, 'kinghenry@usf.edu')

function addPurchase(customerId, newPurchase) { 
    const index = customers.findIndex(customer => customer.id === customerId); 
    if (index !== -1) {
        customers[index].purchases.push(newPurchase);
    }
};

addPurchase(3, {
    product: "1999 Nissan Skyline GTR R34",
    price: 150000
});



console.log("Removed Customer:", removeCustomer);
// console.log("Updated Customers Array:", customers); 
// console.log(JSON.stringify(customers, null, 2)); //runs back all purchases

customers.forEach(customer => { // forEach runs thru entire array 
    const totalPurchases = customer.purchases.length;
    console.log(`Name: ${customer.name}, Email: ${customer.email}, Total Purchases: ${totalPurchases}`);
});
