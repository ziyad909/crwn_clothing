
import {useState} from 'react';
import {signInWithGooglePopup ,createDocFromUserAuth,signInAuthUserWithEmailAndPassword}  from '../../utils/firebase/firebase';
import FormInput from '../form-input/form-input'
import './sign-in-form.scss';

import Button from '../button/button';

 const defaultUserFields = {
    email : '',
    password : '',
 }
const SignInForm = ()=>{
   const [FormFields,setFormFields] = useState(defaultUserFields);
   const {email,password}= FormFields;

     const SignInWithGooglePopup = async()=>{
        const {user} = await signInWithGooglePopup();
         await createDocFromUserAuth(user);
    }

   const handleChange = (event)=>{
       const {name,value} = event.target;
       setFormFields({...FormFields,[name]:value});
   }

   const resetFormFields = ()=>{
      setFormFields(defaultUserFields);
   }
   const handleSubmit = async(event)=>{
       event.preventDefault();
      

       try {
       const response = await signInAuthUserWithEmailAndPassword(email,password);
        resetFormFields();
       } catch (error) {
        
            switch(error.code){
                case 'auth/wrong-password': 
                    alert('Wrong Password ');
                    break;

                case 'auth/user-not-found':
                    alert('User Has Not Found ');
                    break;

                default:
                    console.log(error);
            }
       }
    }
    

   

    
   
    return (
        <div className="sign-up-container">
            <h2>Already Have An Account ??</h2>
            <span>Sign In With Email And Password</span>
            <form onSubmit={handleSubmit}>
                <FormInput label="Email" type="email" onChange={handleChange}  value={email} name="email" required />
                <FormInput label="Password" type="password" onChange={handleChange} name="password" value={password} required/>
                <div className="buttons-container">
                     <Button type='submit'>Sign In</Button>
                     <Button buttonType="google" onClick={SignInWithGooglePopup}> Google Sign In </Button>
                </div>
            </form>
        </div>
    )
}

export default SignInForm;