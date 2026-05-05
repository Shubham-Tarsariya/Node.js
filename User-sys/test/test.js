const autocannon = require("autocannon");
const url = "http://localhost:3000/";
const duration = "10";

const instance = autocannon({
    url,
    duration,
}, (err, result)=>{
    if(err) {
        console.log("Test Error", err);
        return;
    } else {
        console.log("Test Results:");
        console.log(result);
    }
 },
);

autocannon.track(instance);