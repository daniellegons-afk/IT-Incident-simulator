import "dotenv/config";
import { MongoClient } from "mongodb";
import { embed} from "./embed.mjs"

const client = new MongoClient(process.env.MONGODB_URI);
const runbooks = client.db("Incident_sim").collection("runbooks");

export async function findSteps(scenarioName, text){
    try{

    const queryVector = await embed(text);

    const results = await runbooks.aggregate([

        {
            $vectorSearch: {
                index: "vector_index",
                path: "embedding",
                queryVector: queryVector,
                numCandidates: 20,
                limit: 3,
                filter: { scenario: scenarioName }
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
    return results ;

} catch(err) {
    console.log(err.name, err. message);
    return[];
}
}
export async function closeDb(){
    await client.close();
}
