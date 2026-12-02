import { NativeConnection, Worker } from "@temporalio/worker";
import * as activities from "./activities/supplier.activities";
import { env } from "./config/env";

// Temporal Task Queue name.
const TASK_QUEUE = "hotel-search";

async function runWorker() {
  // Connect to the Temporal Server.
  const connection = await NativeConnection.connect({
    address: env.TEMPORAL_ADDRESS
  }); 

  // Create the Temporal Worker.
  const worker = await Worker.create({
    connection,
    taskQueue: TASK_QUEUE,
    workflowsPath: require.resolve("./workflows/hotel.workflow"),
    activities
  });

  console.log("Temporal Worker is running...");
  console.log(`Listening on task queue: ${TASK_QUEUE}`);

  // Start processing workflow and activity tasks.
  await worker.run();
}

runWorker().catch((error) => {
  console.error("Temporal Worker failed:", error);
  process.exit(1);
});