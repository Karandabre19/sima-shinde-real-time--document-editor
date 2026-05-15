"use client";

import { io, type Socket } from "socket.io-client";

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL ?? "http://localhost:3001";

export const socket: Socket = io(SOCKET_URL, {
  autoConnect: true,
  transports: ["websocket"],
});

socket.on("connect", () => {
  console.info("Socket connected", {
    socketId: socket.id,
  });
});

socket.on("disconnect", (reason) => {
  console.info("Socket disconnected", {
    reason,
  });
});

socket.io.on("reconnect", (attempt) => {
  console.info("Socket reconnected", {
    attempt,
    socketId: socket.id,
  });
});

export default socket;
