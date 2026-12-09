import { SQSHandler } from "aws-lambda";

export const handler: SQSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));
  for (const record of event.Records) {
    const failure = JSON.parse(record.body);
    console.log("Failed event message: ", JSON.stringify(failure.requestPayload));
    console.log("Error: ", JSON.stringify(failure.responsePayload));
  }
};