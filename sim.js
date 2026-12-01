import {scenarios} from "./scenarios.mjs";
import { checkstep, countSteps } from "./grader.mjs";
import readline from 'readline/promises';
import {stdin as input, stdout as output} from 'process';
import { buildPrompt } from "./persona.mjs";
import {askModel} from "./bedrock.mjs";

const db = scenarios[Math.floor(Math.random() * scenarios.length)];

function scriptedReply(message, scenario) {
    if (scenario.checkpoints.some(step => checkstep(message, step))) {
        return "Okay, whats the next step?";
    }
    return "That didnt work, what do I do now";
}

async function engineerReply(message,scenario){
    try{
        return await askModel(buildPrompt(scenario,messages));

    }catch (err){
        console.log("model unavailable, using scripted reply");
        console.log(err.name,"_",err.message);
        return scriptedReply(message, scenario);
    }
}

console.log(`Engineer: ${db.opening}`);

const rl = readline.createInterface({ input, output });
const messages = [];

for (let i = 0; i < 3; i++) {
    const text = await rl.question("Trainee: ");
    messages.push(text);
    console.log(`Engineer: ${await engineerReply(text,db)}`);;
}


rl.close();

console.log(buildPrompt(db, messages));

const positions = db.checkpoints.map(step => messages.findIndex(m => checkstep(m, step)));

let last = -1
let inOrder = true
for(let i = 0; i < positions.length; i++){
    const p = positions[i];
    if(p  === -1){
        continue;
    }
    if(p < last){
        inOrder = false;
    } 
    last = p;
}

const total = countSteps(messages.join(" "), db.checkpoints);
console.log(`Score: ${total}/ ${db.checkpoints.length}`);
console.log(positions);
console.log(`In order: ${inOrder}`);