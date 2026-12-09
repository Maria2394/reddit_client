# Reddit client

This project originally was supposed to be done using Reddit's API, but given the difficulties currently faced to be able to obtain it, I have opted for showcasing what would have been done with it using a publicly available API.

## Technologies

    -Node.js version 24.20.0

    -React 19.3.1

    -Vite 8.4.1

    -Jest
## How it works
This web app is linked to a public API that has information about restaurants in different countries and it allows you to search for a type of food. It then shows a list of 10 different restaurants listed by their name:
<img width="1512" height="792" alt="image" src="https://github.com/user-attachments/assets/72ec56d4-5e14-4d10-b522-8c0ee7aa6062" />

You can then select one of the restaurants:
<img width="1370" height="571" alt="image" src="https://github.com/user-attachments/assets/e3687835-9cf1-4bec-901b-681091ac83b6" />

And it will show you some more information regarding the restaurant that was selected:
<img width="922" height="407" alt="image" src="https://github.com/user-attachments/assets/2555c50f-413d-4cf5-a487-c12cef741037" />

Note on the disclaimer shown underneath the search bar and underneath the result: although the API used is public, it did require the use of a disclaimer crediting the website where it was found.

## Testing
In order to keep the project organized, the testing files have been kept in the same folder as the component they were testing and all efforts were made to ensure they tested the functionalities worked and the edge cases were addressed.

## Future work
Add more functionalities so that the country of the restaurants can be filtered before searching for a specific type of food.
