import React from "react";

const MessageWithLogginAndColor = ({ Message, color, ...props }) => {
  console.log(props.user);

  return (
    <span style={{ color }}>
      <Message {...props} />
    </span>
  );
};

export default MessageWithLogginAndColor;
