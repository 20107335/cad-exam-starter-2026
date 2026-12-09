import { SNSHandler } from "aws-lambda";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { createDDbDocClient } from "../shared/db";

const ddbDocClient = createDDbDocClient();

export const handler: SNSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));
  const sns = event.Records[0].Sns;
  const message = JSON.parse(sns.Message);
  const venueType = sns.MessageAttributes.venue_type.Value;
  const eventType = sns.MessageAttributes.event_type.Value;

  if (eventType === "Sport" && venueType === "Theatre") {
    throw new Error(`Invalid event ${message.id}: Sport cannot be held in a Theatre`);
  }

  await ddbDocClient.send(
    new PutCommand({
      TableName: process.env.TABLE_NAME,
      Item: { ...message, venueType, eventType },
    })
  );
};