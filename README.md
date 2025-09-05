# Fast React Pizza

This is a simple React application to order pizzas.

## Development

* Run `npm install` to install all dependencies.
* Run `npm start` to start the development server.
* Open `http://localhost:5173` in your favorite browser.

## Features

* View the menu
* Add items to your cart
* Remove items from your cart
* Increase or decrease the quantity of items in your cart
* Delete an item from the cart
* Clear Cart
* Checkout

## Folder Structure

The project is structured as follows:

* `src`: source code for the application
	+ `features`: feature specific code
		- `cart`: cart feature
		- `menu`: menu feature
		- `order`: order feature
		- `user`: user feature
	+ `services`: API services
		- `apiRestaurant.js`: API service to interact with the restaurant API
    - `apiGeocoding.js`: API service to get an approximate user position
	+ `store`: Redux store
		- `cartSlice.js`: Redux slice for the cart
		- `userSlice.js`: Redux slice for the user
	+ `ui`: UI components
		- `Button.jsx`: Button component
		- `CartOverview.jsx`: Cart overview component
		- `Error.jsx`: Error component
		- `Header.jsx`: Header component
		- `Home.jsx`: Home component
		- `LinkButton.jsx`: Link button component
		- `Loader.jsx`: Loader component
	+ `utils`: utility functions
		- `helper.js`: helper functions
* `public`: public assets
	+ `index.html`: index file for the application
* `vite.config.js`: Vite configuration file


