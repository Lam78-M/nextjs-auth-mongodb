"use client"
import React, { useState } from 'react';

import { authClient } from '@/lib/auth-client';
import {Check, Eye, EyeSlash} from "@gravity-ui/icons";
import {Button, Description, FieldError, Form, Input, InputGroup, Label, TextField} from "@heroui/react";
const SignInPage = () => {
 const [isVisible, setIsVisible] = useState(false);
    const onSubmit = async(e) =>{
        e.preventDefault();
        const formData = new FormData(e.currentTarget)
        const userData = Object.fromEntries(formData.entries())
        console.log("hello you are successfully",userData);

        const{ data, error} = await authClient.signIn.email({
            email: userData.email,
            password: userData.password,
            rememberMe: true,
            callbackURL: '/',
          
        })
        console.log("sign in response", {data, error})
    }
    return (
        <div className='contianer mx-auto text-center text-3xl text-pink-400 '>
            <h2>Please Sign In To Your Account <br></br>    
               & 
               <br>
               </br>
               Service.JS
            </h2>
<div>

                <Form className="flex w-96 flex-col gap-4 container mx-auto space-y-2" onSubmit={onSubmit}>
         <TextField
           isRequired
           name="email"
           type="email"
           validate={(value) => {
             if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
               return "Please enter a valid email address";
             }
             return null;
           }}
         > 
           <Label>Email</Label>
           <br></br>
           <Input name='email' placeholder="Your Email" />
           <FieldError />
         </TextField>
         <TextField className="w-full max-w-[280px]" name="password">
      <Label>Password</Label>
      <InputGroup>
        <InputGroup.Input
          className="w-full max-w-[280px]"
          type={isVisible ? "text" : "password"}
        name="password"
        placeholder='your password'
        />
        <InputGroup.Suffix className="pr-0">
          <Button
            isIconOnly
            aria-label={isVisible ? "Hide password" : "Show password"}
            size="sm"
            variant="ghost"
            onPress={() => setIsVisible(!isVisible)}
          >
            {isVisible ? <Eye className="size-4" /> : <EyeSlash className="size-4" />}
          </Button>
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>


         <div className="flex gap-2">
           <Button type="submit">
             <Check />
             Submit
           </Button>
           <Button type="reset" variant="secondary">
             Reset
           </Button>
         </div>
       </Form>



</div>


        </div>
    );
};

export default SignInPage;