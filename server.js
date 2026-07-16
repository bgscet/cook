const express = require("express"); 
const PORT = 3000; 
 
const app = express(); 
 
app.get("/", (req, res) => { 
 
    const cookies = req.headers.cookie; 
 
    if (cookies) { 
        res.send("Cookies found: " + cookies); 
    }  
    else { 
        res.send("No cookies found in the request header"); 
    } 
 
}); 
 
app.listen(PORT, () => { 
    console.log(`Server running at http://localhost:${PORT}`); 
});
