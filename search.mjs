import "dotenv/config";
import { MongoClient } from "mongodb";
import { embed} from "./embed.mjs"

const client = new MongoClient(process.env.MONGODB_URI);

try{
    await client.connect();
    const runbooks = client.db("Incident_sim").collection("runbooks");

    const question = "what should I check before retarting the database?";
    const queryVector = await embed(question);

    const results = await runbooks.aggregate([

        {
            $vectorSearch: {
                index: "vector_index",
                path: "embedding",
                queryVector: queryVector,
                numCandidates: 20,
                limit: 3,
                filter: { scenario: "Database outage" }
            }
        },
        {
            $project: {
                _id: 0,
                scenario: 1,
                step: 1,
                title: 1,
                score: { $meta: "vectorSearchScore" }
            }
        }
    ]).toArray();
    console.log(results);

} catch(err) {
    console.log(err.name, err. message);
} finally{
    await client.close();
}