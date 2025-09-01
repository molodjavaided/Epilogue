import React from "react";

const withLoggingAndColor = (Component, color) => {
  const NewComponent = (props) => {
    console.log(props.user);

    return (
      <span style={{ color }}>
        <Component {...props} />
      </span>
    );
  };
  return NewComponent;
};

export default withLoggingAndColor;
