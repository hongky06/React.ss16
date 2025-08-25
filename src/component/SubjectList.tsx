import { Component } from "react";

const subjects: string[] = ["Toán", "Văn", "Anh", "Hóa", "Sinh"];

type State =[];

export default class SubjectList extends Component<Record<string, never>, State> {
  render() {
    return (
      <div>
        <h2>Danh sách môn học</h2>
        <ul>
          {subjects.map((subject, index) => (
            <li key={index}>{subject}</li>
          ))}
        </ul>
      </div>
    );
  }
}
