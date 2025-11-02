import {initializeApp} from 'firebase/app';
import {
  getAuth,
  signInWithRedirect,
  signInWithPopup,
  GoogleAuthProvider
} from 'firebase/auth';
import {
 getDoc,
 doc,
 setDoc,
 getFirestore
}from 'firebase/firestore';
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD7SyevzE9PqbhJO2MMaQqMesqsQ4DoIcA",
  authDomain: "crwn-clothing-db-2b893.firebaseapp.com",
  projectId: "crwn-clothing-db-2b893",
  storageBucket: "crwn-clothing-db-2b893.firebasestorage.app",
  messagingSenderId: "391891092604",
  appId: "1:391891092604:web:141f3926db63bbfc6b35f9"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

const provider = new GoogleAuthProvider();

provider.setCustomParameters({
prompt:'select_account',
});

export const auth = getAuth();
export const signInWithGooglePopup = ()=> signInWithPopup(auth,provider);

export const db = getFirestore();

export const createDocFromUserAuth = async(userAuth)=>{
   const userDoc = doc(db,'users',userAuth.uid);// userDoc reference 
   const userSnapshot = await getDoc(userDoc);
   if(!userSnapshot.exists()){
      const {displayName,email} = userAuth;
      const createdAt = new Date();

      try{
         await setDoc(userDoc,{
            displayName,
            email,
            createdAt
          })
      }catch(err){
        console.log('something went wrong',err.message);
      }
   }

   return userDoc;
}