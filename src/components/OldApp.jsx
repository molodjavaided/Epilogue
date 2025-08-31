import { Component } from "react";
import styles from "../App.module.css";

export class OldApp extends Component {
  //   state = 0; как вариант, можно объявить состояние здесь

  constructor(props) {
    super(props);

    // console.log(props.message); аналог useLayoutEffect()

    this.state = {
      screenWith: window.innerWidth,
    }; // но обычно объявляет здесь

    // this.updateScreenWith = this.updateScreenWith.bind(this);
  }

  updateScreenWith = () => {
    this.setState({ screenWith: window.innerWidth });
  };

  componentDidMount() {
    this.props;
    console.log(this.props.message);
    window.addEventListener("resize", this.updateScreenWith);
  }

  componentWillUnmount() {
    window.addEventListener("resize", this.updateScreenWith);
  }

  render() {
    this.props;
    return (
      <div className={styles.app}>
        {this.props.message} :{this.state.screenWith}
      </div>
    );
  }
}

export default OldApp;
