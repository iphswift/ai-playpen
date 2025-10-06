# AI Playpen

## Architectural Components

### Front End

The [front end](index.html) for this application is an HTML file containing JavaScript and CSS served by the backend. It contains a message input and running conversation of previous messages, as well as an iframe (the "playpen") which changes and evolves as the user inputs requests to the AI.

### Back End

The [back end](server.js) is a Express Node.js server, that is responsible for serving the webpage to the user, as well as provides endpoints which can route requests from the front end to a thid party API.

### API Service

The [API service](/api/router.js) uses a text and image generation model with a simple prompt to modify an existing webpage, and replace the images in the HTML with AI generated images. It uses the following APIs:

* `gemini-flash-2.5` for generating the HTML
* `gemini-flash-2.5-image` for generating the images

## Dependencies

To run this application, you need **Node.js** and a **Google AI API Key**.

1.  **Get an API Key**: Obtain your key from the [Google AI Studio](https://aistudio.google.com/app/apikey).
2.  **Configure Environment**: Create a `.env` file in the root of the project and add your key:
    ```
    GOOGLE_API_KEY=YOUR_API_KEY_HERE
    ```
    **⚠️ Warning: API calls will incur costs\!** Please review Google's pricing before proceeding.
3.  **Install Dependencies**: Open a terminal in the root directory and run:
    ```bash
    npm install
    ```
4.  **Start the Server**:
    ```bash
    node server.js
    ```
5.  **View the Application**: Navigate to `http://localhost:3000` in your web browser.