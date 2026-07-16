import {
  docClient,
  GetCommand,
  ScanCommand,
  createResponse
} from "/opt/nodejs/utils.mjs";

const tableName = process.env.tableName || "CoffeeShop";

export const getCoffee = async (event) => {
  const { pathParameters } = event;
  const { id } = pathParameters || {};

  try {
    let command;
    if (id) {
      command = new GetCommand({
        TableName: "CoffeeShop",
        Key: {
          coffeeId: id,
        },
      });
    } else {
      command = new ScanCommand({
        TableName: tableName,
      });
    }
    const response = await docClient.send(command);
    return createResponse(200, response);
  } catch (error) {
    console.error("Error fetching from DynamoDB: ", error);
    return createResponse(500, { error: error.message });
  }
};
