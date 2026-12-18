import React from "react";
import Button from "./css/Button.css";

const Button = (props) => {
  return <button className={`Btn ${props.className}`}>{props.text}</button>;
};

export default Button;
