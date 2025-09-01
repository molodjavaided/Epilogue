import { HelloMessage } from "./HelloMessage";
import withLoggingAndColor from "./withLoggingAndColor";

export const RedHelloMessageWithLoggin = withLoggingAndColor(
  HelloMessage,
  "red"
);
