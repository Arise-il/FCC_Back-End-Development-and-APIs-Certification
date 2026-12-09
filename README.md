# freeCodeCamp Back-End Development and APIs Certification

**[View my certificate on freeCodeCamp](https://www.freecodecamp.org/certification/ilyas-elghoulti/back-end-development-and-apis-v9)**

This repository brings together the five projects I built for freeCodeCamp’s Back-End Development and APIs Certification. I used Node.js and Express to write a reusable module, answer HTTP requests, exchange messages over WebSockets, and manage access to a family watchlist.

## Certification projects

### Prime Number Checker Module

I wrote a function that checks whether an integer is prime and exported it as a Node.js module. Other scripts can import the function to check values such as 13, which is prime, or 15, which is divisible by 3 and 5.

### Personal Profile App

I built an Express app that serves a profile page and exposes profile details through a JSON API. A visitor can read the page in a browser, while another application can request the profile data directly.

### Timestamp Microservice

I built an API that accepts a date and returns the same instant as a Unix timestamp and a readable UTC date. The service also handles invalid input so the client can tell when a date could not be parsed.

### Chat App

I built a chat server that uses WebSockets to keep a connection open with each client. When someone sends a message, the server can deliver it to other connected users without waiting for them to refresh the page.

### Family Movie Watchlist API

I built an API for a shared family movie list. Authentication identifies the family member making a request, and authorization determines whether that member can make the requested change to the list.
