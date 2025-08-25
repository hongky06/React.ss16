import { Component } from "react";
import "../../App.css";
export default class EXERCISE3 extends Component {
  render() {
    return (
      <div className="container">
        <button className="Primary">Primary</button>
        <button className="Secondary">Secondary</button>
        <button className="Success">Success</button>
        <button className="Warning">Warning</button>
        <button className="Danger">Danger</button>
        <button className="Info">Info</button>
        <button className="ligh">ligh</button>
        <button className="Dark">Dark</button>
        <button className="link">
          <a href="#">link</a>
        </button>
      </div>
    );
  }
}