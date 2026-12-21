
const http = require('http');

const PORT = 8080;

const server = http.createServer((req, res) => {
    if (req.url === '/health') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: 'healthy' }));
        return;
    }

    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>AWS Assignment 6</title>
            <style>
                body {
                    font-family: Arial;
                    text-align: center;
                    background: #eaf2f8;
                    padding: 80px;
                }
                h1 { color: #1a5276; }
                p { font-size: 20px; }
            </style>
        </head>
        <body>
            <h1>Welcome to AWS Assignment 6!</h1>
            <h2>Highly Available Web Application</h2>
            <p>Deployed successfully using AWS EC2.</p>
            <p>Auto Scaling and Load Balancing Enabled.</p>
            <p>Server: ${require('os').hostname()}</p>
        </body>
        </html>
    `);
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Application running on port ${PORT}`);
});
