import "dotenv/config";
import {MongoClient} from "mongodb";
import {embed} from "./embed.mjs";

const client = new MongoClient(process.env.MONGODB_URI);

try{
    await client.connect();
    const runbooks = client.db("Incident_sim").collection("runbooks");
    
    const docs = await runbooks.find({}).toArray();
    for(const doc of docs) {
        const vector = await embed(`${doc.title}. ${doc.text}`);
        await runbooks.updateOne(
            {_id: doc._id},
            {$set: { embedding:vector}}
        );
        console.log("embedded:", doc.scenario, "-", doc.title)
    }
} catch (err){
    console.log(err.name, err.message);

} finally{
    await client.close();
}
