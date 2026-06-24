const http = require('http');

http.createServer((req, res) => {
    res.end("🚀 Multi Pipeline No Docker App Running");
}).listen(3000);