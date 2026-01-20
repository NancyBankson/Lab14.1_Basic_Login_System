# Lab 14.1 Securing API Endpoints

## Overview

In this lab, we created a created a simple database for user information and built endpoints for authenticating users.  The registration endpoint created a hashed password for storage and the login endpoint checked user credentials and issued a JWT response.

## Features

Activity Tasks

Task 1: Project Setup

    1. Create a new project directory and initialize it with npm.
    2. Install the necessary packages: express, mongoose, bcrypt, jsonwebtoken, and dotenv.
    3. Set up your server.js file, an Express router for your user-related endpoints, and a User model based on the schema from Lesson 1.
    4. Establish a connection to your MongoDB database. Use a .env file to store your MONGO_URI, a JWT_SECRET, and a PORT.

Task 2: Build the Registration Endpoint

    1. Create a POST route (e.g., /api/users/register).
    2. In this route, take the username, email, and password from the req.body.
    3. Check if a user with the given email already exists. If so, return a 400 status with an appropriate message.
    4. If the user does not exist, create a new User document with the provided data. The pre-save hook you wrote in Lesson 1 should automatically hash the password.
    5. Save the new user to the database.
    6. Respond with a 201 status and the newly created user object (excluding the password).

Task 3: Build the Login Endpoint

    1. Create a POST route (e.g., /api/users/login).
    2. In this route, take the email and password from the req.body.
    3. Find a user in the database with the matching email. If no user is found, return a 400 status with a generic error message (e.g., “Incorrect email or password.”).
    4. If a user is found, use the isCorrectPassword instance method (or bcrypt.compare) to compare the incoming password with the user’s stored hashed password.
    5. If the passwords do not match, return a 400 status with the same generic error message.
    6. If the passwords match, create a JWT for the user using the jsonwebtoken library. The payload should contain non-sensitive user data like their _id and username.
    7. Respond with a JSON object containing the signed token and the user’s data.

## Tools

- JavaScript
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcrypt
- jsonwebtoken

## Reflection

In this lab we practived setting up authentication using bcrypt and sent tokens to users using jsonwebtoken.  The lab was simple and I encountered no problems.