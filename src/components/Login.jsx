import React from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const nav = useNavigate()
  const schema = yup
  .object()
  .shape({
    email: yup.string().trim().required().email().min(2).max(30),
    password: yup.string().required().min(2).max(16).matches(/[a-z]/).matches(/[0-9]/),
  })
  const { register, handleSubmit, formState:{errors} } = useForm({
    resolver: yupResolver(schema),
  });

  const handleRegister = (data)=>{
    nav('/dashboard')
    console.log(data);
    
  }

  return (
    <>
    <div className="row">
        <div className="col-sm-12 mx-auto">
            <div className="login-page">
      <div className="login-card">
        <h2 className="login-title">LOGIN</h2>
        <form className="login-form" onClick={handleSubmit(handleRegister)}>

          <input {...register('email')} type="text" placeholder="Enter Email" className="input-field form-control" />
          {errors?.email?.message && <p className='text-danger ps-1'>{errors?.email?.message}</p>}
          
          <input {...register('password')} type="password" placeholder="Enter Password" className="input-field" />
          {errors?.password?.message && <p className='text-danger ps-1'>{errors?.password?.message}</p>}
          
          <input type="submit" className="login-btn" value={"LOGIN"}/>
        </form>
      </div>
    </div>
        </div>
    </div>
    </>
  )
}

export default Login