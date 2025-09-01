import React from "react";
import GoodByMessage from "./GoodByMessage";
import { HelloMessageWithLoggin } from "./HelloMessageWithLoggin";
import { RedHelloMessageWithLoggin } from "./RedHelloMessageWithLoggin";
import MessageWithLogginAndColor from "./MessageWithLogginAndColor";
import { HelloMessage } from "./HelloMessage";
import ComponentWithLogginAndColor from "./ComponentWithLogginAndColor";

export const UserWidget = ({ Message }) => {
  const user = "Василий";
  return (
    <div>
      <div>Текущий пользователь: {user}</div>
      <div>Сообщение:</div>
      <HelloMessageWithLoggin user={user} />
      <br />
      <RedHelloMessageWithLoggin user={user} />
      <br />
      <MessageWithLogginAndColor
        Message={HelloMessage}
        user={user}
        color={"blue"}
      />
      <br />
      <ComponentWithLogginAndColor color={"purple"} user={user}>
        <HelloMessage user={user} />
      </ComponentWithLogginAndColor>
      {/* <Message user={user} /> */}
      {/* {render(user)} */}
      {/* <HelloMessage user={user} /> */}
      {/* <GoodByMessage user={user} /> */}
    </div>
  );
};
