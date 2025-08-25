import { Component, type FormEvent } from "react";

type TrangThai = {
  trangthai: boolean;
};

export default class LoginStatus extends Component<Record<string, never>, TrangThai> {
  constructor(props: Record<string, never>) {
    super(props);

    this.state = {
      trangthai: false, 
    };
  }

  dabamthaydoi = (e: FormEvent) => {
    e.preventDefault();
  };

 trangthaicuadangnhap = () => {
  this.setState({
    trangthai: !this.state.trangthai,
  });
};


  render() {
    return (
      <div>
        <form onSubmit={this.dabamthaydoi}>
          <h2>
            {this.state.trangthai
              ? "Xin chào, User!"
              : "Vui lòng đăng nhập để tiếp tục."}
          </h2>
          <button type="submit" onClick={this.trangthaicuadangnhap}>
            {this.state.trangthai ? "Đăng xuất" : "Đăng nhập"}
          </button>
        </form>
      </div>
    );
  }
}
