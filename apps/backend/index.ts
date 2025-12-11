import express from 'express';
import { TrainModel, GenerateImage, GenerateImagesFromPack } from 'common/types';
const app = express();

app.post('/ai/training', () => {

})

app.post('/ai/generate', () => {

})

app.post('/pack/generate', () => {

})

app.get('/pack/bulk', () => {

})
app.get('/images', () => {

})

app.listen(3000, () => {
    console.log("listening on port 3000")
})