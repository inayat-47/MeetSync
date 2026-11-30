let IS_PROD = false;
export let server = IS_PROD ?
    "https://meetsync-aqh7.onrender.com" :
    "http://localhost:8000";