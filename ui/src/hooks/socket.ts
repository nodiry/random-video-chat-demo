import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { pageFor, showStatus } from "../lib/status";

const SOCKET_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8888";

interface User {
  nick: string;
  did: string;
}

export function useSocket(user: User | null) {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [nickTaken, setNickTaken] = useState(false);

  useEffect(() => {
    if (!user) return;

    const s = io(SOCKET_URL, {
      auth: { nick: user.nick, did: user.did },
    });

    let everConnected = false;
    s.on("connect", () => {
      everConnected = true;
    });
    s.on("connect_error", (err) => {
      const status = Number((err as { description?: unknown }).description);
      const code = status ? pageFor(status) : null;
      if (code && !everConnected) showStatus(code);
    });
    s.on("connect", () => console.log("[socket] connected:", s.id));
    s.on("nick_taken", () => setNickTaken(true));
    s.on("disconnect", () => console.log("[socket] disconnected"));

    setSocket(s);

    return () => {
      s.disconnect();
      setNickTaken(false);
    };
  }, [user]);

  return { socket, nickTaken };
}
