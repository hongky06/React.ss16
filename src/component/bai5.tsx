import { Component, type FormEvent, type ChangeEvent } from "react";

type NguoiDung = {
  name: string;
  gmail: string;
  tuoi: string;
};

export default class Bai5 extends Component<Record<string, never>, NguoiDung> {
  constructor(props: Record<string, never>) {
    super(props);
    this.state = {
      name: "",
      gmail: "",
      tuoi: "0",
    };
  }

  gui = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { name, gmail, tuoi } = this.state;

    if (name.trim() === "") {
      alert("Tên không được để trống!");
      return;
    }

    if (gmail.trim() === "") {
      alert("Gmail không được để trống!");
      return;
    }

    if (tuoi.trim() === "" || Number(tuoi) <= 0) {
      alert("Tuổi phải lớn hơn 0!");
      return;
    }

    console.log("Thông tin người dùng:", this.state);
    alert("Gửi thông tin thành công!");
  };

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState({ [name]: value } as Pick<NguoiDung, keyof NguoiDung>);
  };

  xoaTatCa = () => {
    this.setState({
      name: "",
      gmail: "",
      tuoi: "0",
    });
  };

  render() {
    return (
      <div>
        <h3>Nhập thông tin người dùng</h3>
        <form onSubmit={this.gui}>
          <input
            type="text"
            name="name"
            placeholder="Họ tên"
            value={this.state.name}
            onChange={this.handleChange}
          />
          <br />
          <input
            type="email"
            name="gmail"
            placeholder="Gmail"
            value={this.state.gmail}
            onChange={this.handleChange}
          />
          <br />
          <input
            type="number"
            name="tuoi"
            placeholder="Tuổi"
            value={this.state.tuoi}
            onChange={this.handleChange}
          />
          <br />
          <button type="submit">Gửi</button>
          <button type="button" onClick={this.xoaTatCa}>
            Xóa tất cả
          </button>
        </form>
      </div>
    );
  }
}
