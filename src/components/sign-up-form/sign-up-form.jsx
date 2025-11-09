
import {useState} from 'react';
import {createAuthUserWithEmailAndPassword ,createDocFromUserAuth}  from '../../utils/firebase/firebase';
import FormInput from '../../components/form-input/form-input';



import './sign-up-form.scss';

import Button from '../button/button';

 const defaultUserFields = {
    displayName : '',
    email : '',
    password : '',
    confirmPassword : ''
 }
const SignUpForm = ()=>{
   const [FormFields,setFormFields] = useState(defaultUserFields);
   const {displayName,email,password,confirmPassword}= FormFields;


   const handleChange = (event)=>{
       const {name,value} = event.target;
       setFormFields({...FormFields,[name]:value});
   }

   const resetFormFields = ()=>{
      setFormFields(defaultUserFields);
   }
   const handleSubmit = async(event)=>{
       event.preventDefault();
       if(password !==  confirmPassword){
         alert('the passwords does not match');
         return;
       }

       try {
        const {user} = await createAuthUserWithEmailAndPassword(email,password);
        await createDocFromUserAuth(user,{displayName});
        resetFormFields();
       
        
       } catch (error) {
          if(error.code==='auth/email-already-in-use'){
            alert('cannot create user , email already in use');
          }else{
             console.log('something went wrong ',error);
          }
           
       }
    }
    

   

    
   
    return (
        <div className="sign-up-container">
            <h2>Don't Have An Account ??</h2>
            <span>Sign Up With Email And Password</span>
            <form onSubmit={handleSubmit}>
                <FormInput label="Display Name" type="text" onChange={handleChange} value={displayName} name="displayName" required/>
                <FormInput label="Email" type="email" onChange={handleChange}  value={email} name="email" required />
                <FormInput label="Password" type="password" onChange={handleChange} name="password" value={password} required/>
                <FormInput  label="Confirm password" type ="password" onChange={handleChange} name="confirmPassword" required value={confirmPassword} />
                <Button type='submit'>Sign Up</Button>
            </form>
        </div>
    )
}

export default SignUpForm;