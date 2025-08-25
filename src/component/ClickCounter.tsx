import  { Component } from 'react'
type count = {
    count : number
}
export default class ClickCounter extends Component<Record<string , never> , count> {
constructor(props : Record<string , never>) {
    super(props)
    this.state = {
        count : 0
    }
}
onclick = () => {
    this.setState({count : this.state.count + 1} )
}
  render() {
    return (
      <div>
        <h3>{this.state.count}</h3>
        <button onClick={this.onclick} >CLICKMY</button>
      </div>
    )
  }
}
