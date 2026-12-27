import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const app = initializeApp({
  apiKey: "AIzaSyCT2zqOzRVG4GWB6cs9eVEASHlj-O3nPHQ",
  authDomain: "disney-plus-clone-bd0d2.firebaseapp.com",
  projectId: "disney-plus-clone-bd0d2",
  appId: "1:1027895174717:web:eb3fbf5fe7fad234d3ac54",
});

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
