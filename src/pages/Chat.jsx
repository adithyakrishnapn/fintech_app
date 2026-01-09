import React, { useState, useEffect, useRef } from 'react';
import ChatWindow from '../components/ChatWindow';
import { useAuth } from '../context/AuthContext';
import { io } from 'socket.io-client';

export default function Chat() {
  const { user: currentUser } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [socket, setSocket] = useState(null);
  const [loadingContacts, setLoadingContacts] = useState(true);

  const apiUrl = import.meta.env.VITE_API_URL;

  // Initialize Socket
  useEffect(() => {
    if (currentUser) {
      const newSocket = io(apiUrl.replace('/api', '') || 'https://fintechserver-production.up.railway.app'); // Basic assumption if apiUrl is base
      setSocket(newSocket);

      newSocket.emit('join_room', currentUser._id);

      return () => newSocket.close();
    }
  }, [currentUser, apiUrl]);

  // Listen for incoming messages
  useEffect(() => {
    if (socket) {
      socket.on('receive_message', (message) => {
        // If the message is related to the currently selected user, add it to the view
        if (selectedUser) {
          if (message.senderId === selectedUser._id || (message.senderId === currentUser._id && message.receiverId === selectedUser._id)) {
            setMessages((prev) => [...prev, message]);
          }
        }
      });
    }
  }, [socket, selectedUser, currentUser]);

  // Fetch Contacts
  useEffect(() => {
    const fetchContacts = async () => {
      try {
        if (!currentUser) return;
        const res = await fetch(`${apiUrl}/chat/contacts/${currentUser._id}`);
        if (res.ok) {
          const data = await res.json();
          setContacts(data);
        }
      } catch (error) {
        console.error("Error fetching contacts:", error);
      } finally {
        setLoadingContacts(false);
      }
    };
    fetchContacts();
  }, [currentUser, apiUrl]);

  // Fetch Messages when user is selected
  useEffect(() => {
    const fetchMessages = async () => {
      if (!selectedUser || !currentUser) return;
      try {
        const res = await fetch(`${apiUrl}/chat/messages/${currentUser._id}/${selectedUser._id}`);
        if (res.ok) {
          const data = await res.json();
          setMessages(data);
        }
      } catch (error) {
        console.error("Error fetching messages", error);
      }
    };
    fetchMessages();
  }, [selectedUser, currentUser, apiUrl]);

  const handleSendMessage = (content) => {
    if (socket && selectedUser) {
      const messageData = {
        senderId: currentUser._id,
        receiverId: selectedUser._id,
        content
      };
      socket.emit('send_message', messageData);

      // Optimistically add?? 
      // The server emits back to sender too. 
      // My listener handles: (message.senderId === currentUser._id && message.receiverId === selectedUser._id)
      // So I don't need to add it here manually to avoid dupes.
    }
  };

  return (
    <div className="p-4 w-full h-[calc(100vh-6rem)] flex flex-col md:flex-row gap-4 animate-fade-in pb-20">

      {/* Contacts List - Hidden on mobile if chat is selected */}
      <div className={`${selectedUser ? 'hidden md:block' : 'block'} w-full md:w-1/3 bg-surface-glass rounded-[2rem] p-4 border border-white/5 h-full overflow-y-auto`}>
        <h2 className="text-xl font-bold text-white mb-4 pl-2">Messages</h2>

        {loadingContacts ? (
          <div className="text-center text-gray-400 mt-10">Loading contacts...</div>
        ) : contacts.length === 0 ? (
          <div className="text-center text-gray-400 mt-10 p-4">
            <p>No contacts found.</p>
            <p className="text-sm mt-2">Make a transaction to start chatting!</p>
          </div>
        ) : (
          <div className="space-y-2">
            {contacts.map(contact => (
              <div
                key={contact._id}
                onClick={() => setSelectedUser(contact)}
                className={`p-4 rounded-2xl cursor-pointer transition flex items-center gap-3 ${selectedUser?._id === contact._id ? 'bg-white/10 border-l-4 border-primary' : 'hover:bg-white/5'}`}
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-600 flex items-center justify-center text-white font-bold">
                  {contact.name.charAt(0)}
                </div>
                <div className="overflow-hidden">
                  <p className="font-bold text-gray-200">{contact.name}</p>
                  <p className="text-xs text-gray-400 truncate">{contact.email || contact.phone}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Chat Window - Full screen on mobile if selected */}
      <div className={`${!selectedUser ? 'hidden md:flex' : 'flex'} flex-1 bg-surface-glass rounded-[2rem] border border-white/5 overflow-hidden flex flex-col h-full relative shadow-2xl shadow-black/20`}>
        {selectedUser ? (
          <ChatWindow
            currentUser={currentUser}
            selectedUser={selectedUser}
            messages={messages}
            onSendMessage={handleSendMessage}
            onBack={() => setSelectedUser(null)}
          />
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-gray-400 p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 opacity-50">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.159 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
              </svg>
            </div>
            <p>Select a contact to start messaging</p>
          </div>
        )}
      </div>
    </div>
  )
}
