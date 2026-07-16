import {
  docClient,
  DeleteCommand,
  createResponse
} from "/opt/nodejs/utils.mjs";

const tableName = process.env.tableName || "CoffeeShop";

export const deleteCoffee = async (event) => {
  const { pathParameters } = event;
  const coffeeId = pathParameters?.id;

  if (!coffeeId) {
    return createResponse(400, {
      error: "Missing id",
    });
  }

  try {
    const command = new DeleteCommand({
      TableName: tableName,
      Key: {
        coffeeId,
      },
      ReturnValues: "ALL_OLD", // returns delete values as response
      ConditionExpression: "attribute_exists(coffeeId)",
    });
    const response = await docClient.send(command);
    return createResponse(200, {
      message: "Item Deleted Successfully",
      response,
    });
  } catch (error) {
    if (error.message === "The conditional request failed") {
      return createResponse(404, { error: "Item does not exists!" });
    }
    return createResponse(500, {
      error: "Internal Server Error",
      message: error.message,
    });
  }
};

