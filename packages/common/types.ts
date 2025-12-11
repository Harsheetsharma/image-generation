import { z } from "zod";

export const TrainModel = z.object({
    name: z.string(),
    type: z.enum(["Man", "Woman", "Other"]),
    age: z.number(),
    ethnicity: z.enum([
        "White",
        "Black",
        "Asian American",
        "East Asian",
        "South East Asian",
        "South Asian",
        "Middle Eastern",
        "Pacific",
        "Hismanic",
    ]),
    eyeColor: z.enum(["Brown", "Blue", "Hazel", "Grey"]),
    bald: z.boolean(),
    images: z.array(z.string())
});


export const GenerateImage = z.object({
    prompt: z.string(),
    modelId: z.string(),
    num: z.number()
})

export const GenerateImagesFromPack = z.object({
    makeId: z.string(),
    packId: z.string()
})