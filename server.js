require('dotenv').config();
const app = require('./src/app');
const { createServer } = require("http");
const { Server } = require("socket.io");

const generateResponse = require("./src/services/ai.service");
const { text } = require('stream/consumers');

const httpServer = createServer(app);

const io = new Server(httpServer);

const chatHistory = [
  // Here we store our history (STM)
]


io.on("connection", (socket) => {
  console.log("A user connected")

  socket.on("disconnect", () =>{
    console.log("User is disconnected.")
  })

//   custom event
//   socket.on("event-name", (data)=> {
//     console.log("message received")
//   })

    // socket.on("message", ()=>{
    //     console.log("Message received")
    // })
    // socket.on("test", (data)=>{
    //     console.log("Test check..", data)
    // })

    // for write normal TEXT format not JSON
    // socket.on("ai-message", async (data)=>{
    //     const response = await generateResponse(data);
    //     console.log("AI Response ->", response);

    //     socket.emit("ai-message-response", response)
    // })

    // for JSON format
    // socket.on("ai-message", async(data)=>{
    //     console.log(data.prompt)
    //     const response = await generateResponse(data.prompt);
    //     console.log("AI response --> ", response)

    //     // Send to fronted / add listener event 
    //     socket.emit("ai-message-response", response)
    // })



    /* With Chat history */

    socket.on("ai-message", async(data) => {
      console.log(data);
      chatHistory.push({
        role : "user",
        parts: [{
          text : data
        }]
      })
      console.log(chatHistory);
      const response = await generateResponse(chatHistory)
      console.log(response);
        chatHistory.push({
          role : "model",
          parts : [{
            text : response
          }]
        })

        socket.emit("ai-message-response", response)
    })
    
});


httpServer.listen(3000, ()=>{
    console.log('Server is running at port 3000.')
});

// app.listen(3000, ()=>{
//     console.log("Sever is live port 3000.")
// })