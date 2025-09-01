import React from "react";

const withLogging = (Component) => {
  const NewComponent = (props) => {
    console.log(props.user);

    return <Component {...props} />;
  };
  return NewComponent;
};

export default withLogging;
