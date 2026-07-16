import {
  docClient,
  PutCommand,
  createResponse
} from "/opt/nodejs/utils.mjs";

const tableName = process.env.tableName || "CoffeeShop";

export const createCoffee = async (event) => {
  const { body } = event;
  const { coffeeId, name, price, available } = JSON.parse(body || "{}");

  if (!coffeeId || !name || !price || available === undefined) {
    return createResponse(409, {
      error:
        "Missing requires attributes for the item: coffeeId, name, price, available",
    });
  }

  const command = new PutCommand({
    TableName: tableName,
    Item: {
      coffeeId,
      name,
      price,
      available,
    },
    ConditionExpression: "attribute_not_exists(coffeeId)",
  });

  try {
    const response = await docClient.send(command);
    return createResponse(201, {
      message: "Item Created Successfully",
      response,
    });
  } catch (error) {
    if (error.message === "The conditional request failed") {
      return createResponse(409, { error: "Item already exists!" });
    } else {
      return createResponse(500, {
        error: "Internal Server Error",
        message: error.message,
      });
    }
  }
};
