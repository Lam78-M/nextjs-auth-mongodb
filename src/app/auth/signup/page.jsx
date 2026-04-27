"use client"

import React from 'react';
import {Check} from "@gravity-ui/icons";
import {Button, Description, FieldError, Form, Input, Label, TextField} from "@heroui/react";
import { object } from 'better-auth';
import { authClient } from '@/lib/auth-client';
import { error } from 'better-auth/api';
const SignupPage = () => {

 const onSubmit = async(e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget)
    const  userdata = Object.fromEntries(formData.entries());
    console.log("Form submitted with:", userdata)
    const { data, error} = await authClient.signUp.email({
      name: userdata.name,
      email: userdata.email,
      password: userdata.password,
      callbackURL: '/'
    }) 
    console.log("sign up response", {data, error})
    if(error){
      alert('error signing up: ' + error.message)
    }
    if(data){
      alert("sign up successfull ! please check your email variy your account")
    }
    // const formData = new FormData(e.currentTarget);
    // const data = {};
    // // Convert FormData to plain object
    // formData.forEach((value, key) => {
    //   data[key] = value.toString();
    // });
    // alert(`Form submitted with: ${JSON.stringify(data, null, 2)}`);
  };

    return (
        <div className='container mx-auto text-center text-2xl text-cyan-100'>
                <h2 className='pb-5 underline'>Please sign up</h2>


                {/* ooooooooooooooooooooooooo */}

  <div className='w-96 container mx-auto'>
   <Form>
     <TextField
            isRequired
            name="name"
       
            validate={(value) => {
              if (value.length < 3) {
                return "Name must be at least 3 characters";
              }
              return null;
            }}
          >
            <Label>Name</Label>
            <br></br>
            <Input name='name' placeholder="Your Name" />
            <br></br>
            <FieldError />
          </TextField>
   </Form>

  </div>
                
                {/* 9999999999999999999999900 */}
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
      <TextField
        isRequired
        minLength={8}
        name="password"
        type="password"
        validate={(value) => {
          if (value.length < 8) {
            return "Password must be at least 8 characters";
          }
          if (!/[A-Z]/.test(value)) {
            return "Password must contain at least one uppercase letter";
          }
          if (!/[0-9]/.test(value)) {
            return "Password must contain at least one number";
          }
          return null;
        }}
      >
        <Label>Password</Label>
        <br></br>
        <Input name='password' placeholder="Enter your password" />
        <Description>Must be at least 8 characters with 1 uppercase and 1 number</Description>
        <FieldError />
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
    );
};

export default SignupPage;