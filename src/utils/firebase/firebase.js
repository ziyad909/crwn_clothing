import {initializeApp} from 'firebase/app';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider, signOut,
   onAuthStateChanged,
  signInWithEmailAndPassword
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

const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
prompt:'select_account',
});

export const auth = getAuth();
export const signInWithGooglePopup = ()=> signInWithPopup(auth,googleProvider);


export const db = getFirestore();

export const createDocFromUserAuth = async(userAuth,additionalInfos={})=>{
  if(!userAuth)return;
   const userDoc = doc(db,'users',userAuth.uid);// userDoc reference 
   const userSnapshot = await getDoc(userDoc);
   if(!userSnapshot.exists()){
      const {displayName,email} = userAuth;
      const createdAt = new Date();

      try{
         await setDoc(userDoc,{
            displayName,
            email,
            createdAt,
            ...additionalInfos
          })
      }catch(err){
        console.log('something went wrong',err.message);
      }
   }

   return userDoc;
}

export const createAuthUserWithEmailAndPassword = async(email,password)=>{
    if(!email || !password)return;
    return await createUserWithEmailAndPassword(auth,email,password);
}
export const signInAuthUserWithEmailAndPassword = async(email,password)=>{
    if(!email || !password)return;
    return await signInWithEmailAndPassword(auth,email,password);
}

export const  signOutUser = async()=> await signOut(auth);

export const onAuthStateChangedListener = (callback)=> onAuthStateChanged(auth,callback);