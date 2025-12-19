let IS_PROD = false; // Keep this FALSE for now

const server = IS_PROD 
    ? "https://PLACEHOLDER-FOR-LATER.com" 
    : "http://localhost:8000";

export default server;