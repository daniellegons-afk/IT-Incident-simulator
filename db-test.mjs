import "dotenv/config";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI);

try{
    await client.connect();
    const runbooks = client.db("Incident_sim").collection("runbooks");
    const steps = await runbooks.find({scenario: "Database outage"}).sort({ step:1}).toArray();
    for (const s of steps){
        console.log(`${s.step}. ${s.title}`);
    }
}catch (err) {
    console.log(err.name, err.message);

}finally{
    await client.close()
}