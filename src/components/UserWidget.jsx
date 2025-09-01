import React from "react";
import GoodByMessage from "./GoodByMessage";

export const UserWidget = ({ Message }) => {
  const user = "Василий";
  return (
    <div>
      <div>Текущий пользователь: {user}</div>
      <div>Сообщение:</div>
      <Message user={user} />
      {/* {render(user)} */}
      {/* <HelloMessage user={user} /> */}
      {/* <GoodByMessage user={user} /> */}
    </div>
  );
};
