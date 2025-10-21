<!DOCTYPE html>
<html>
<head>
    <title>InnoVint Google Form Integration</title>
    <style>
        /* Ensures the iframe and its container fill the entire window */
        body, html { 
            margin: 0; 
            padding: 0; 
            height: 100%; 
            width: 100%; 
            overflow: hidden; 
        }
        .form-container { 
            width: 100%; 
            height: 100%; 
        }
        /* Make the Google Form iframe fill its container */
        iframe { 
            width: 100%; 
            height: 100%; 
            border: none; 
        }
    </style>
</head>
<body>
    <div class="form-container">
        <iframe 
            src="https://docs.google.com/forms/d/e/1FAIpQLSeX-dcUhWSfQIRudZdFAvkTNlsvsBozpYhnFVlrEaZLzlqkoQ/viewform?embedded=true" 
            width="100%" 
            height="100%" 
            frameborder="0" 
            marginheight="0" 
            marginwidth="0">
            Loading…
        </iframe>
    </div>

    <script type="module">
        // 1. Import the named export 'IFrameApi' from the Skypack URL
        import { IFrameApi } from 'https://cdn.skypack.dev/@innovint/cellar-frame-api';

        // 2. Create a new instance of the API class
        const innovint = new IFrameApi();

        // --- Configure the InnoVint Button Logic ---
        innovint.setShouldShowButton((data) => {
            // Example: Only show the button on the Lot Details page
            if (data.state === 'home.winery.lots') {
                return {
                    show: true,
                    buttonText: 'Lot Compliance Form',
                };
            }
            
            // Example: Show a different button on the Vessel Explorer page
            if (data.state === 'home.winery.vessels') {
                 return {
                    show: true,
                    buttonText: 'Vessel Maintenance Log',
                };
            }

            // Hide the button on all other pages
            return {
                show: false,
                buttonText: 'Form',
            };
        });

        // --- Optional: Log state changes and use data ---
        innovint.onOpen$.subscribe((location) => {
            console.log('iFrame opened on:', location.state);
            if (location.state === 'home.winery.lot') {
                console.log('Current Lot Code is:', location.stateParams.lotCode);
            }
        });
    </script>
</body>
</html>
