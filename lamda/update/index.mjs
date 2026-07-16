import {
  docClient,
  UpdateCommand,
  createResponse
} from "/opt/nodejs/utils.mjs";

const tableName = process.env.tableName || "CoffeeShop";

export const updateCoffee = async (event) => {
  const { pathParameters, body } = event;

  const coffeeId = pathParameters?.id;
  if (!coffeeId) {
    return createResponse(400, { error: "Missing coffeeId" });
  }

  const { name, price, available } = JSON.parse(body || "{}");

  if (!name && !price && available === undefined) {
    return createResponse(400, { error: "Nothing to update!" });
  }

  let updateExpression =
    `SET ${name ? "#name = :name, " : ""} ${price ? "price = :price, " : ""} ${available ? "available = :available, " : ""}`.slice(
      0,
      -2,
    );

  try {
    const command = new UpdateCommand({
      TableName: tableName,
      Key: {
        coffeeId,
      },
      UpdateExpression: updateExpression,
      ...(name && { ExpressionAttributeNames: { "#name": "name" } }),
      ExpressionAttributeValues: {
        ...(name && { ":name": name }),
        ...(price && { ":price": price }),
        ...(available && { ":available": available }),
      },
      ReturnValues: "ALL_NEW", // return updated values as response
      ConditionExpression: "attribute_exists(coffeeId)",
    });

    const response = await docClient.send(command);
    return response;
  } catch (error) {
    if (error.message === "The conditional request failed")
      return createResponse(404, { error: "Item does not exists!" });
    return createResponse(500, {
      error: "Internal Server Error!",
      message: error.message,
    });
  }
};
