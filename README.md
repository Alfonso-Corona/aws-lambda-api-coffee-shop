# LambdaLayer

This repository contains a simple AWS Lambda-based CRUD API for a coffee shop application. It is organized as a Lambda layer structure with separate handlers for create, read, update, and delete operations, all using Amazon DynamoDB.

## Overview

The project includes:

- Lambda handlers for CRUD operations:
  - `lamda/post/index.mjs` for creating coffee items
  - `lamda/get/index.mjs` for retrieving one or all coffee items
  - `lamda/update/index.mjs` for updating an existing item
  - `lamda/delete/index.mjs` for removing an item
- A shared Node.js utility layer in `nodejs/utils.mjs` that is intended to be used as an AWS Lambda layer
- A small Node.js package configuration in `nodejs/package.json`

## Project Structure

```text
lamda/
  delete/
  get/
  post/
  update/
nodejs/
  package.json
  utils.mjs
```

## Technologies Used

- Node.js
- AWS Lambda
- AWS SDK for JavaScript v3
- Amazon DynamoDB

## Prerequisites

Before using this project, make sure you have:

- Node.js installed
- Access to an AWS account
- A DynamoDB table configured for the application

## Installation

From the repository root, install the dependencies:

```bash
cd nodejs
npm install
```

## Configuration

The Lambda handlers use the environment variable `tableName` if it is available. If not, the default table name is set to `CoffeeShop`.

## API Behavior

The handlers support the following operations:

- `GET /{id}`: retrieve a specific coffee item
- `GET /`: retrieve all coffee items
- `POST /`: create a new coffee item
- `PUT /{id}`: update an existing coffee item
- `DELETE /{id}`: delete a coffee item

## Notes

The shared utilities file provides the DynamoDB client, response helper, and DynamoDB command classes used by each Lambda handler.
