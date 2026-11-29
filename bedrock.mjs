import {BedrockRuntimeClient, ConverseCommand} from "@aws-sdk/client-bedrock-runtime";

const client = new BedrockRuntimeClient({ region: "us-east-2", maxAttempts: 1});

const modelId = "amazon.nova-lite-v1:0"
export async function askModel(prompt){
    const reponse = await client.send(new ConverseCommand({
        modelId,
        messages: [{role: "user", content: [{text: "prompt"}]}],
        inferenceConfing: { maxToken: 150}

    }));
    return repsonse.output.message.content[0].text;
}