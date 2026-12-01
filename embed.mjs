import {pipeline} from "@huggingface/transformers";
const extractor = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-V2");

export async function embed(text){
    const output = await extractor(text, { pooling: "mean", normalize: true});
    return Array.from(output.data);
}