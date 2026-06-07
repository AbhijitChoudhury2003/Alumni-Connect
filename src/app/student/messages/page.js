"use client";

import { Search, Edit, ArrowLeft, Phone, Video, PlusCircle, Image as ImageIcon, Smile, Send, FileText, Download, CheckCircle2, MessageSquare, MoreVertical, Paperclip, MoreHorizontal, Info, Lock } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { io } from "socket.io-client";
import { useSession } from "next-auth/react";

export default function MessagesPage() {
  const { data: session } = useSession();
  const [showContacts, setShowContacts] = useState(true);
  const [socket, setSocket] = useState(null);
  
  const [contacts, setContacts] = useState([]);
  const [activeContact, setActiveContact] = useState(null);
  
  // Messages state: { [contactId]: [ { senderId, content, timestamp } ] }
  const [messages, setMessages] = useState({});

  useEffect(() => {
    async function fetchContacts() {
      try {
        const res = await fetch("/api/users");
        if (res.ok) {
          const data = await res.json();
          const loadedContacts = data.filter(u => u._id !== session?.user?.id).map(user => {
            const name = user.name || "Unknown User";
            const initials = name.split(" ").map(n => n[0]).join("").substring(0, 2);
            return {
              id: user._id,
              name,
              initials,
              online: Math.random() > 0.5 // Random online status for MVP UI
            };
          });
          
          setContacts(loadedContacts);
        }
      } catch (err) {
        console.error("Failed to load contacts:", err);
      }
    }
    if (session?.user?.id) fetchContacts();
  }, [session]);

  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  // Fetch message history when active contact changes
  useEffect(() => {
    async function fetchHistory() {
      if (!session?.user?.id || !activeContact?.id) return;
      try {
        const res = await fetch(`/api/messages?userId1=${session.user.id}&userId2=${activeContact.id}`);
        if (res.ok) {
          const data = await res.json();
          setMessages(prev => ({
            ...prev,
            [activeContact.id]: data
          }));
        }
      } catch (err) {
        console.error("Failed to fetch message history", err);
      }
    }
    fetchHistory();
  }, [session, activeContact]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, activeContact]);

  // Socket.io initialization
  useEffect(() => {
    if (session?.user?.id) {
      // Connect to standalone Socket.io server running on port 3001
      const newSocket = io("http://localhost:3001");
      
      newSocket.on("connect", () => {
        console.log("Connected to chat server");
        newSocket.emit("register", session.user.id);
      });

      newSocket.on("receive_message", (data) => {
        setMessages(prev => {
          const thread = prev[data.senderId] || [];
          return {
            ...prev,
            [data.senderId]: [...thread, data]
          };
        });
      });

      setSocket(newSocket);

      return () => {
        newSocket.disconnect();
      };
    }
  }, [session]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || !socket || !session?.user?.id) return;

    const newMsg = {
      senderId: session.user.id,
      receiverId: activeContact.id,
      content: input,
      timestamp: new Date().toISOString()
    };

    // Update local UI immediately
    setMessages(prev => {
      const thread = prev[activeContact.id] || [];
      return {
        ...prev,
        [activeContact.id]: [...thread, newMsg]
      };
    });

    // Send to server socket
    socket.emit("send_message", newMsg);
    setInput("");

    // Persist to DB
    try {
      await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMsg)
      });
    } catch (err) {
      console.error("Failed to save message to DB", err);
    }
  };

  const activeThread = messages[activeContact?.id] || [];

  return (
    <div className="flex flex-row flex-1 w-full h-full bg-background overflow-hidden relative">
      
      {/* Conversations List (Left / Center) */}
      <div className={`w-full md:w-[320px] lg:w-[360px] flex-shrink-0 border-r border-outline-variant/30 bg-surface flex flex-col h-full z-20 md:relative absolute transition-transform duration-300 transform ${showContacts || !activeContact ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
        
        {/* Contacts Header */}
        <div className="h-[72px] px-4 border-b border-outline-variant/30 flex items-center justify-between bg-surface shrink-0">
          <h2 className="text-display-xs font-display-xs font-bold text-on-surface">Messages</h2>
          <div className="flex gap-2 text-on-surface-variant">
            <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors" title="New Message">
              <Edit size={20} />
            </button>
            <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors md:hidden" title="Options">
              <MoreVertical size={20} />
            </button>
          </div>
        </div>
        
        {/* Search & Filters */}
        <div className="p-3 border-b border-outline-variant/20 bg-surface shrink-0">
          <div className="relative mb-3">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <input 
              type="text" 
              placeholder="Search messages..." 
              className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl py-2 pl-10 pr-4 text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto custom-scrollbar pb-1">
            <button className="px-3 py-1 bg-primary/10 text-primary rounded-full text-label-md font-bold whitespace-nowrap border border-primary/20">All</button>
            <button className="px-3 py-1 bg-surface-container hover:bg-surface-container-high text-on-surface-variant rounded-full text-label-md whitespace-nowrap transition-colors">Unread</button>
            <button className="px-3 py-1 bg-surface-container hover:bg-surface-container-high text-on-surface-variant rounded-full text-label-md whitespace-nowrap transition-colors">Mentors</button>
          </div>
        </div>
        
        {/* Contact List */}
        <div className="flex-1 overflow-y-auto bg-surface custom-scrollbar">
          {contacts.length === 0 ? (
            <div className="p-6 text-center text-on-surface-variant">
              <p className="text-body-md">No contacts found.</p>
            </div>
          ) : (
            contacts.map((contact, idx) => {
              const isActive = activeContact?.id === contact.id;
              // Mock last message for UI
              const lastMsg = "Click to open conversation...";
              
              return (
                <div 
                  key={contact.id}
                  className={`p-3 mx-2 my-1 rounded-xl cursor-pointer flex items-start gap-3 transition-colors ${isActive ? 'bg-primary/10' : 'hover:bg-surface-container-low'}`}
                  onClick={() => {
                    setActiveContact(contact);
                    setShowContacts(false);
                  }}
                >
                  <div className="relative flex-shrink-0 mt-0.5">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg
                      ${isActive ? 'bg-primary text-on-primary' : 'bg-surface-container-highest text-on-surface'}`}
                    >
                      {contact.initials}
                    </div>
                    {contact.online && <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-[#22c55e] border-2 border-surface rounded-full"></div>}
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-center py-0.5">
                    <div className="flex justify-between items-center mb-1">
                      <h3 className={`text-label-lg truncate ${isActive ? 'text-primary font-bold' : 'text-on-surface font-semibold'}`}>{contact.name}</h3>
                      <span className="text-[11px] text-on-surface-variant shrink-0">{idx % 2 === 0 ? '10:42 AM' : 'Yesterday'}</span>
                    </div>
                    <p className={`text-body-md truncate ${isActive ? 'text-primary/80 font-medium' : 'text-on-surface-variant'}`}>{lastMsg}</p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Active Chat Window (Right) */}
      <div className={`flex-1 flex flex-col h-full bg-[#f0f2f5] dark:bg-[#0a0a0a] min-w-0 relative ${!showContacts || activeContact ? "flex" : "hidden md:flex"}`}>
        
        {activeContact ? (
          <>
            {/* Chat Header */}
            <div className="h-[72px] px-4 md:px-6 flex items-center justify-between bg-surface border-b border-outline-variant/30 shrink-0 z-10 shadow-sm">
              <div className="flex items-center gap-3">
                <button className="md:hidden text-on-surface-variant p-2 -ml-2 hover:bg-surface-container rounded-full" onClick={() => setShowContacts(true)}>
                  <ArrowLeft size={20} />
                </button>
                <div className="relative">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container-highest text-on-surface font-bold text-sm">
                    {activeContact.initials}
                  </div>
                  {activeContact.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#22c55e] border-2 border-surface rounded-full"></div>}
                </div>
                <div>
                  <h2 className="text-title-md font-bold text-on-surface leading-tight cursor-pointer hover:underline">{activeContact.name}</h2>
                  <p className="text-[12px] text-on-surface-variant">{activeContact.online ? "Online" : "Offline"}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-1 sm:gap-2 text-on-surface-variant">
                <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors hidden sm:block" title="Search in chat"><Search size={20} /></button>
                <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors" title="Voice call"><Phone size={20} /></button>
                <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors text-primary bg-primary/5" title="Video call"><Video size={20} /></button>
                <div className="w-px h-6 bg-outline-variant/30 mx-1 hidden sm:block"></div>
                <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors hidden sm:block" title="Contact info"><Info size={20} /></button>
              </div>
            </div>

            {/* Chat Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-4" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')", backgroundBlendMode: "overlay" }}>
              
              <div className="flex justify-center my-6">
                <span className="text-[11px] font-medium text-on-surface-variant bg-surface-container px-4 py-1.5 rounded-lg shadow-sm border border-outline-variant/20 uppercase tracking-wide">
                  End-to-End Encrypted
                </span>
              </div>
              
              {activeThread.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-40 text-on-surface-variant space-y-3">
                  <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center">
                    <MessageSquare size={32} className="text-primary/50" />
                  </div>
                  <p className="text-body-md text-center">No messages yet.<br/>Send a message to start the conversation.</p>
                </div>
              ) : (
                activeThread.map((msg, idx) => {
                  const isMe = msg.senderId === session?.user?.id;
                  
                  // Simple check if previous message was from same sender to group bubbles
                  const prevMsg = idx > 0 ? activeThread[idx-1] : null;
                  const isGrouped = prevMsg && prevMsg.senderId === msg.senderId;
                  
                  return (
                    <div key={idx} className={`flex items-end gap-2 max-w-[85%] lg:max-w-[70%] xl:max-w-[60%] ${isMe ? 'ml-auto flex-col items-end' : ''} ${isGrouped ? 'mt-1' : 'mt-4'}`}>
                      
                      {!isMe && (
                        <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center bg-surface-container-highest text-[10px] font-bold text-on-surface ${isGrouped ? 'opacity-0' : 'opacity-100'}`}>
                          {activeContact.initials}
                        </div>
                      )}
                      
                      <div className={isMe ? 'flex flex-col items-end' : 'flex flex-col items-start'}>
                        <div className={`relative px-4 py-2.5 shadow-sm text-body-lg break-words leading-relaxed
                          ${isMe 
                            ? 'bg-primary text-on-primary rounded-2xl rounded-tr-sm' 
                            : 'bg-surface text-on-surface rounded-2xl rounded-tl-sm border border-outline-variant/20'
                          }`}
                        >
                          <p>{msg.content}</p>
                        </div>
                        <div className={`flex items-center gap-1 mt-1 px-1 ${isMe ? 'justify-end' : 'justify-start'}`}>
                          <span className="text-[10px] text-on-surface-variant font-medium">
                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                          {isMe && <CheckCircle2 size={12} className="text-primary" />}
                        </div>
                      </div>
                      
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} className="h-2" />
            </div>

            {/* Input Area */}
            <div className="bg-surface px-4 py-3 border-t border-outline-variant/30 shrink-0 w-full">
              <form onSubmit={handleSendMessage} className="flex items-end gap-2 md:gap-3 w-full">
                <div className="flex gap-1 pb-2">
                  <button type="button" className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/5 rounded-full transition-colors flex-shrink-0" title="Attach file">
                    <Paperclip size={22} />
                  </button>
                </div>
                
                <div className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-2xl flex items-end p-1 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary shadow-sm transition-all">
                  <button type="button" className="p-2 text-on-surface-variant hover:text-primary rounded-full transition-colors hidden sm:block shrink-0" title="Insert emoji">
                    <Smile size={22} />
                  </button>
                  <textarea 
                    className="flex-1 bg-transparent border-none outline-none resize-none max-h-32 min-h-[44px] py-2.5 px-3 text-body-lg text-on-surface placeholder:text-on-surface-variant custom-scrollbar" 
                    placeholder="Type a message..." 
                    rows="1"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if(e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage(e);
                      }
                    }}
                  />
                </div>
                
                <div className="pb-1 shrink-0">
                  {input.trim() ? (
                    <button type="submit" className="w-12 h-12 bg-primary text-on-primary rounded-full hover:bg-primary/90 flex items-center justify-center transition-all shadow-md active:scale-95">
                      <Send size={20} className="translate-x-0.5" />
                    </button>
                  ) : (
                    <button type="button" className="w-12 h-12 bg-surface-container-highest text-on-surface rounded-full flex items-center justify-center transition-all">
                      <Phone size={20} />
                    </button>
                  )}
                </div>
              </form>
            </div>
          </>
        ) : (
          /* Empty State */
          <div className="flex-1 flex flex-col items-center justify-center bg-surface-container-lowest text-on-surface-variant p-8">
            <div className="w-48 h-48 mb-8 relative opacity-80">
              {/* Decorative Empty State Graphic */}
              <div className="absolute inset-0 bg-primary/5 rounded-full animate-pulse"></div>
              <div className="absolute inset-4 bg-primary/10 rounded-full"></div>
              <div className="absolute inset-0 flex items-center justify-center text-primary">
                <MessageSquare size={64} strokeWidth={1.5} />
              </div>
            </div>
            <h2 className="text-display-sm font-bold text-on-surface mb-3">Alumni Connect Messages</h2>
            <p className="text-body-lg text-center max-w-md mb-8">
              Send and receive messages with mentors, alumni, and peers. Select a conversation from the sidebar to get started.
            </p>
            <button className="px-6 py-3 bg-primary text-on-primary rounded-xl font-label-lg font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2">
              <Edit size={18} /> Start a New Conversation
            </button>
            
            <div className="mt-auto pt-12 flex items-center gap-2 text-[12px] opacity-70">
              <Lock size={14} /> End-to-end encrypted messaging
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
