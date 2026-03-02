import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA9IgqYmE10d7jDUaQeb84pHQmCD9uRwbk",
  authDomain: "chat-app-97e7f.firebaseapp.com",
  projectId: "chat-app-97e7f",
  storageBucket: "chat-app-97e7f.firebasestorage.app",
  messagingSenderId: "746873646523",
  appId: "1:746873646523:web:16d8b1bf1684beec28e89e",
};

export const sendMessage = async (messageText, chatId, user1, user2) => {
  const chatRef = doc(db, "chats", chatId);

  const user1Doc = await getDoc(doc(db, "users", user1));
  const user2Doc = await getDoc(doc(db, "users", user2));

  console.log(user1Doc);
  console.log(user2Doc);

  const user1Data = user1Doc.data();
  const user2Data = user2Doc.data();

  const chatDoc = await getDoc(chatRef);
  if (!chatDoc.exists()) {
    await setDoc(chatRef, {
      users: [user1Data, user2Data],
      lastMessage: messageText,
      lastMessageTimestamp: serverTimestamp(),
    });
  } else {
    await updateDoc(chatRef, {
      lastMessage: messageText,
      lastMessageTimestamp: serverTimestamp(),
    });
  }

  const messageRef = collection(db, "chats", chatId, "messages");

  await addDoc(messageRef, {
    text: messageText,
    sender: auth.currentUser.email,
    timestamp: serverTimestamp(),
  });
};

export const listenForChats = (setChats) => {
  const chatsRef = collection(db, "chats");
  const unsubscribe = onSnapshot(chatsRef, (snapshot) => {
    const chatList = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    const filteredChats = chatList.filter((chat) =>
      chat?.users?.some((user) => user.email === auth.currentUser.email),
    );

    setChats(filteredChats);
  });

  return unsubscribe;
};

export const listenForMessages = (chatId, setMessages) => {
  const chatsRef = collection(db, "chats");
  const unsubscribe = onSnapshot(chatsRef, (snapshot) => {
    const chatList = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    // Filter to include only chats where YOU are one of the participants
    const filteredChats = chatList.filter((chat) =>
      chat?.users?.some((user) => user?.email === auth?.currentUser?.email),
    );

    setChats(filteredChats);
  });

  return unsubscribe;
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app); // intialise the firebase auth
const db = getFirestore(app);

export { auth, db };
