import { useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function Login({ setIsAuth, checkLogin }) {

const navigate = useNavigate();


  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      username: "",
      password: ""
    }
  })



  const onSubmit = async (formData) => {
    try {
      //e.preventDefault();
      const response = await axios.post(`${API_BASE}/admin/signin`, formData);
      //console.log(response.data);
      const { token, expired } = response.data;
      document.cookie = `hexToken=${token};expires=${new Date(expired * 1000)}; path=/`;
      axios.defaults.headers.common["Authorization"] = token;

      navigate("/admin/products");

      alert("登入成功！");
      setIsAuth(true);
      if (checkLogin) checkLogin();
    } catch (error) {
    }
  };

  return (
    <div className="login-page-wrapper"> {/* 用這個包裹層來做定位 */}
      <div className="login">
        <h1>請先登入</h1>
        <form className="form-floating" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-floating mb-3">
            <input
              type="email" name="username"
              className="form-control"
              placeholder="name@example.com"
              {...register("username", {
                required: "請輸入 Email",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Email 格式不正確",
                },
              })}
            //value={formData.username}
            //onChange={handleInputChange} 
            />
            <label>Email address</label>
            {
              errors.username && (
                <p className="text-danger">{errors.username.message}</p>
              )
            }
          </div>
          <div className="form-floating mb-3">
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Password"
              {...register("password", {
                required: "請輸入密碼",
                minLength: {
                  value: 6,
                  message: "密碼至少要6碼",
                },
              })}
            //value={formData.password}
            //onChange={handleInputChange} 
            />
            <label htmlFor="Password">Password</label>
            {
              errors.password && (
                <p className="text-danger">{errors.password.message}</p>
              )
            }
          </div>
          <button type="submit" className="btn btn-success w-100"
            disabled={!isValid}
          >
            登入</button>
        </form>
      </div>
    </div>
  );
}

export default Login;