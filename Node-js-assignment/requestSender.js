const http = require('http');

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api',
    method: 'GET'
};

const req = http.request(options, (res) => {
    let data = '';

    res.on('data', chunk => {
        data += chunk;
    });

    res.on('end', () => {
        try {
            const jsonData = JSON.parse(data);
            console.log("Student Info:", jsonData);
        } catch (err) {
            console.error("Error parsing JSON:", err);
        }
    });
});

req.on('error', (err) => {
    console.error("Request error:", err);
});

req.end();