// Coding Challenge 00

// Code goes here
alert("check the console \;)");
    // Step 1

        const PRODUCT_NAME = "BMW 340i";
       
        let costPerUnit = 1498.93;
        
        let basePrice = 45034.05;
       
        let discountRate = 0.10;
        
        const salesTaxRate = 0.07;
        
        let fixedMonthlyCosts = 5000;
    
        
    //Step 2
        
        let discountedPrice = basePrice * (1-discountRate); 
           
        let finalPriceWithTax = discountedPrice * (1-discountRate); 
           
        let profitPerUnit = finalPriceWithTax - costPerUnit;
         
        let breakEvenUnits = Math.ceil(fixedMonthlyCosts - costPerUnit);
         
        let isProfitablePerUnit = profitPerUnit > 0; 
        

    //Step 3

console.log(
`Product Name: ${PRODUCT_NAME}
Discounted Price: $${discountedPrice.toFixed(2)}
Final Price with Tax: $${finalPriceWithTax.toFixed(2)}
Profit Per Unit: $${profitPerUnit.toFixed(2)}
Break-even Units: ${breakEvenUnits}
Per-unit Profitability: ${isProfitablePerUnit}
`);

  // End code 
    
