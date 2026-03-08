
const {Groq} = require("groq-sdk");

const client = new Groq({
    apiKey : process.env.GROQ_API_KEY
})
// we are creating an opeanAI connection from our openai api key and storing that into varaible called client
// understand client as a phone whenever we have to talk to the ai we use phone a client to make this call happen

module.exports = client