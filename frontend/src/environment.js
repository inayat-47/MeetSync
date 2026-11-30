let IS_PROD = true;
export default server = IS_PROD ?
    "https://meetsync-aqh7.onrender.com" :
    "http://localhost:8000";