import React from "react";

const ComponentWithLogginAndColor = ({ children, color, ...props }) => {
  console.log(props.user);

  return <span style={{ color }}>{children}</span>;
};

export default ComponentWithLogginAndColor;
