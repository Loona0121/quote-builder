# Quote Builder

This is a simple web application that assists a salesperson in preparing price quotes. Users may select products and quantities, view the total, and save each quote under a customer's name. A 10% discount applies to any product that are ordered in 100 units or more.

## Running the App
No installation needed. Download the project and open `index.html` in your browser.

To run the pricing tests, you need Node 18 or newer:

    node --test

## Approach
- Money is stored in cents to avoid rounding errors.
- Adding the same product twice combines the quantity, so the discount still applies.
- Saved quotes keep their original total, even if prices change.

## Limitations
- Quotes are saved in your browser only, so other people can't see them.
- The product list is a fixed sample.

## Future Improvements
- Add a backend and database so the sales team can share quotes.
- Manage products and prices from the database.
- Let users edit and export saved quotes.

