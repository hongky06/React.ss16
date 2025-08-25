import { Component, type FormEvent } from "react";

type TrangThai = {
  trangthai: boolean;
};

export default class ThemeSwitcher extends Component<Record<string, never>, TrangThai> {
  constructor(props: Record<string, never>) {
    super(props);
    this.state = {
      trangthai: false,
    };
  }

  thaydoi = (e: FormEvent) => {
    e.preventDefault();
    this.setState({
      trangthai: !this.state.trangthai,
    });
  };

  render() {
    const formStyle = this.state.trangthai
      ? { backgroundColor: "#ffffff", color: "black" }
      : { backgroundColor: "#000000", color: "white" }; 

    return (
      <div>
        <form style={formStyle} onSubmit={this.thaydoi}>
          <label>
            {this.state.trangthai ? "Chế độ sáng bật" : "Chế độ tối bật"}
          </label>
          <br />
          <button type="submit">Đổi giao diện</button>
        </form>
      </div>
    );
  }
}
