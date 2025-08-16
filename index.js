/*

NODE101:  Hello HTTP Server

A. Update index.js
	1. Require the dependency (the http module from Node)
	2. Create a server object and make sure it can:
	        i.  send headers
	        ii. send body response
	3. Add a listener so that your server will have a way to handle incoming connections.
	4. Commonly developers use 3030, 3333, 8080, or 8000 as port numbers. Letting others 
        know (at the command line) what port your app requires is a common convention. When 
        the server starts: log a message so you will know where it is listening and the port 
        number.

B. Exit Criteria
	1. Server should respond to GET (browser url) requests to http://localhost:8080/ 
        with the text "Hello World"
	2. Server should respond with a status code of 200
	3. Server should log each request path (e.g. / or /test) at the standard out (console)
	4. Server should indicate when it is listening and on which port
	5. All tests should pass
*/

const http = require("http");                                       //A1, const http, imports node.js http module
                                                                    //A1, require("http"), gives access to HTTP tools
const server = http.createServer((req, res) => {                    //A2, http module function, callback parameters req request obj(info client request & res response obj(send back data to client)
    console.log(`Received request for ${req.url}`);                 //B3, logs request paths at std out (console)

    res.statusCode = 200;                                           //B2, response obj status code set to 200, 200=okay
    res.setHeader("Content-Type", "text/plain");                    //A2i, response obj header, sends content & text
    res.end("Hello World");                                         //A2ii, response end, sends res/ends res, "Hello World"
});                                                                 //B1, respond GET request with "Hello World"

const PORT = 8080;                                                  //A4, std port numbers 3030, 3333, 8080, 8000, this is the listening port
server.listen(PORT, () => {                                         //A3, add listener, starts server, listens for requests on PORT, start runs function
    //console.log(`Server running at http://localhost:${PORT}`)     //B1 B3, respond GET requests from PORT & logs request at std out (console)
    console.log("Server running at http://localhost:8080/")         //B1, B3, identified for specific PORT 8080, localhost (own computer)
})                                                                  //A4 B4, logs server listening & which port
                                                                    //B5, TBD if all pass

/*
var Nightmare = require('nightmare');
var expect = require('chai').expect;
var axios = require('axios');

var nightmare;
const url = 'http://localhost:8080';

describe('hello-express', function () {
  this.timeout(6500);
  this.slow(3000);
  
  beforeEach(()=> {
    nightmare = Nightmare();
  })
  
  it('should have the correct page title', () =>
    nightmare
      .goto(url)
      .evaluate(function () {
        return document.querySelector('body').innerText
      })
      .end()
      .then(function (text) {
        expect(text).to.equal('Hello World');
      })
  );
  
  it('returns the correct status code', () => axios.get('http://localhost:8080')
    .then((response) => {
        return expect(response.status === 200)
    })
  )
});

Tool	                        What it is	            Why it's used
axios	                        HTTP client	            Simulates API calls (like a browser making requests)
nightmare	                    Headless browser	    Simulates real browser behavior to test page content
main.spec.js or index.test.js	Test file	            Defines tests using Mocha/Chai to verify your app
mocha	                        Test runner	            Runs your test files
chai	                        Assertion library	    Provides readable test assertions like expect(...)

FAIL NOTES:  20250815
TEST1:  header currently set as "text/plain" & nightmare is expecting HTML text, possible error cause
TEST2:  axios.get() for http://localhost:8080 and 200, tbd error cause
SOLUTION:  ensure running in other terminal with "npm start" & then "npm test" for other terminal


*/