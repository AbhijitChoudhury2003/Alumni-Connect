const { Server } = require("socket.io");
const http = require("http");

// We create a standalone Node HTTP server running on port 3001
const server = http.createServer();

const io = new Server(server, {
  cors: {
    origin: "*", // In production, restrict this to your Next.js domain
    methods: ["GET", "POST"]
  }
});

// A basic in-memory store for connected users (for MVP)
const users = new Map();

io.on("connection", (socket) => {
  console.log(`[Socket.io] User connected: ${socket.id}`);

  // When a user logs in / connects, they emit "register" with their user ID
  socket.on("register", (userId) => {
    users.set(userId, socket.id);
    console.log(`[Socket.io] Registered user ${userId} to socket ${socket.id}`);
  });

  // Handle incoming private messages
  socket.on("send_message", (data) => {
    // data should contain { senderId, receiverId, content, timestamp }
    const receiverSocketId = users.get(data.receiverId);
    
    // If the receiver is online, emit the message to them
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("receive_message", data);
    }
    
    // Note: In a real app, you would ALSO save this message to MongoDB here!
  });

  socket.on("disconnect", () => {
    console.log(`[Socket.io] User disconnected: ${socket.id}`);
    // Remove the socket from our active users map
    for (let [userId, socketId] of users.entries()) {
      if (socketId === socket.id) {
        users.delete(userId);
        break;
      }
    }
  });
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`✅ Socket.io messaging server running on http://localhost:${PORT}`);
});
